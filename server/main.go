package main

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"os"
	"path/filepath"
	"sync"

	"github.com/gorilla/websocket"
	"golang.org/x/crypto/ssh"
)

var upgrader = websocket.Upgrader{
	CheckOrigin: func(r *http.Request) bool { return true },
}

type authMsg struct {
	Host       string `json:"host"`
	Port       int    `json:"port"`
	Username   string `json:"username"`
	AuthType   string `json:"authType"` // "key" or "password"
	Password   string `json:"password"`
	KeyPath    string `json:"keyPath"`
	Passphrase string `json:"passphrase"`
}

type controlMsg struct {
	Type string `json:"type"`
	Cols int    `json:"cols"`
	Rows int    `json:"rows"`
}

var defaultKeyNames = []string{
	"id_ed25519",
	"id_ecdsa",
	"id_rsa",
}

func findDefaultKey() (string, error) {
	home, err := os.UserHomeDir()
	if err != nil {
		return "", err
	}
	sshDir := filepath.Join(home, ".ssh")
	for _, name := range defaultKeyNames {
		path := filepath.Join(sshDir, name)
		if _, err := os.Stat(path); err == nil {
			return path, nil
		}
	}
	return "", fmt.Errorf("no SSH key found in ~/.ssh (tried id_ed25519, id_ecdsa, id_rsa)")
}

func parseKey(path string, passphrase string) (ssh.Signer, error) {
	data, err := os.ReadFile(path)
	if err != nil {
		return nil, fmt.Errorf("cannot read key %s: %v", path, err)
	}

	if passphrase != "" {
		signer, err := ssh.ParsePrivateKeyWithPassphrase(data, []byte(passphrase))
		if err != nil {
			return nil, fmt.Errorf("cannot parse key (wrong passphrase?): %v", err)
		}
		return signer, nil
	}

	signer, err := ssh.ParsePrivateKey(data)
	if err != nil {
		// Check if it's a passphrase error
		if _, ok := err.(*ssh.PassphraseMissingError); ok {
			return nil, fmt.Errorf("PASSPHRASE_NEEDED")
		}
		return nil, fmt.Errorf("cannot parse key: %v", err)
	}
	return signer, nil
}

func buildAuthMethods(auth authMsg) ([]ssh.AuthMethod, string, error) {
	if auth.AuthType == "password" {
		return []ssh.AuthMethod{ssh.Password(auth.Password)}, "", nil
	}

	// Key auth
	keyPath := auth.KeyPath
	if keyPath == "" {
		found, err := findDefaultKey()
		if err != nil {
			return nil, "", err
		}
		keyPath = found
	}

	signer, err := parseKey(keyPath, auth.Passphrase)
	if err != nil {
		return nil, keyPath, err
	}

	return []ssh.AuthMethod{ssh.PublicKeys(signer)}, keyPath, nil
}

func handleSSH(w http.ResponseWriter, r *http.Request) {
	ws, err := upgrader.Upgrade(w, r, nil)
	if err != nil {
		log.Printf("upgrade error: %v", err)
		return
	}
	defer ws.Close()

	// Read auth message
	_, raw, err := ws.ReadMessage()
	if err != nil {
		log.Printf("read auth error: %v", err)
		return
	}

	var auth authMsg
	if err := json.Unmarshal(raw, &auth); err != nil {
		sendJSON(ws, map[string]string{"type": "error", "message": "invalid auth payload"})
		return
	}

	if auth.Port == 0 {
		auth.Port = 22
	}
	if auth.AuthType == "" {
		auth.AuthType = "key"
	}

	authMethods, keyPath, err := buildAuthMethods(auth)
	if err != nil {
		errMsg := err.Error()
		if errMsg == "PASSPHRASE_NEEDED" {
			sendJSON(ws, map[string]interface{}{
				"type":    "passphrase-needed",
				"keyPath": keyPath,
			})
			return
		}
		sendJSON(ws, map[string]string{"type": "error", "message": errMsg})
		return
	}

	// Connect to SSH server
	config := &ssh.ClientConfig{
		User:            auth.Username,
		Auth:            authMethods,
		HostKeyCallback: ssh.InsecureIgnoreHostKey(),
	}

	addr := fmt.Sprintf("%s:%d", auth.Host, auth.Port)
	client, err := ssh.Dial("tcp", addr, config)
	if err != nil {
		sendJSON(ws, map[string]string{"type": "error", "message": fmt.Sprintf("SSH connection failed: %v", err)})
		return
	}
	defer client.Close()

	session, err := client.NewSession()
	if err != nil {
		sendJSON(ws, map[string]string{"type": "error", "message": fmt.Sprintf("session error: %v", err)})
		return
	}
	defer session.Close()

	// Request PTY
	modes := ssh.TerminalModes{
		ssh.ECHO:          1,
		ssh.TTY_OP_ISPEED: 14400,
		ssh.TTY_OP_OSPEED: 14400,
	}
	if err := session.RequestPty("xterm-256color", 24, 80, modes); err != nil {
		sendJSON(ws, map[string]string{"type": "error", "message": fmt.Sprintf("PTY error: %v", err)})
		return
	}

	stdin, err := session.StdinPipe()
	if err != nil {
		sendJSON(ws, map[string]string{"type": "error", "message": fmt.Sprintf("stdin error: %v", err)})
		return
	}

	stdout, err := session.StdoutPipe()
	if err != nil {
		sendJSON(ws, map[string]string{"type": "error", "message": fmt.Sprintf("stdout error: %v", err)})
		return
	}

	stderr, err := session.StderrPipe()
	if err != nil {
		sendJSON(ws, map[string]string{"type": "error", "message": fmt.Sprintf("stderr error: %v", err)})
		return
	}

	if err := session.Shell(); err != nil {
		sendJSON(ws, map[string]string{"type": "error", "message": fmt.Sprintf("shell error: %v", err)})
		return
	}

	sendJSON(ws, map[string]string{"type": "connected"})

	var once sync.Once
	done := make(chan struct{})
	cleanup := func() { once.Do(func() { close(done) }) }

	// stdout/stderr → WebSocket
	go func() {
		defer cleanup()
		buf := make([]byte, 4096)
		for {
			n, err := stdout.Read(buf)
			if n > 0 {
				if werr := ws.WriteMessage(websocket.BinaryMessage, buf[:n]); werr != nil {
					return
				}
			}
			if err != nil {
				return
			}
		}
	}()

	go func() {
		buf := make([]byte, 4096)
		for {
			n, err := stderr.Read(buf)
			if n > 0 {
				ws.WriteMessage(websocket.BinaryMessage, buf[:n])
			}
			if err != nil {
				return
			}
		}
	}()

	// WebSocket → stdin (with resize handling)
	go func() {
		defer cleanup()
		for {
			_, msg, err := ws.ReadMessage()
			if err != nil {
				return
			}

			// Check for control message (prefixed with null byte)
			if len(msg) > 0 && msg[0] == 0 {
				var ctrl controlMsg
				if err := json.Unmarshal(msg[1:], &ctrl); err == nil {
					if ctrl.Type == "resize" {
						session.WindowChange(ctrl.Rows, ctrl.Cols)
					}
					continue
				}
			}

			if _, err := stdin.Write(msg); err != nil {
				return
			}
		}
	}()

	// Wait for session to end
	go func() {
		session.Wait()
		cleanup()
	}()

	<-done
}

func sendJSON(ws *websocket.Conn, v interface{}) {
	data, _ := json.Marshal(v)
	ws.WriteMessage(websocket.TextMessage, data)
}

func main() {
	http.HandleFunc("/ws/ssh", handleSSH)

	port := ":3001"
	log.Printf("SSH proxy listening on %s", port)
	if err := http.ListenAndServe(port, nil); err != nil {
		log.Fatal(err)
	}
}
