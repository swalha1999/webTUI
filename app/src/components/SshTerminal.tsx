import { useRef, useEffect, useCallback } from 'react'
import { Terminal } from '@xterm/xterm'
import { FitAddon } from '@xterm/addon-fit'
import { WebLinksAddon } from '@xterm/addon-web-links'
import '@xterm/xterm/css/xterm.css'
import '../styles/ssh-terminal.css'

interface SshTerminalProps {
  host: string
  port: number
  username: string
  authType: 'key' | 'password'
  password?: string
  keyPath?: string
  passphrase?: string
  onDisconnect: () => void
  onPassphraseNeeded?: (keyPath: string) => void
  onAuthFailed?: (message: string) => void
}

export default function SshTerminal({
  host, port, username, authType, password, keyPath, passphrase,
  onDisconnect, onPassphraseNeeded, onAuthFailed,
}: SshTerminalProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  // Stabilize callbacks in refs so they don't trigger effect re-runs
  const onDisconnectRef = useRef(onDisconnect)
  const onPassphraseNeededRef = useRef(onPassphraseNeeded)
  const onAuthFailedRef = useRef(onAuthFailed)
  onDisconnectRef.current = onDisconnect
  onPassphraseNeededRef.current = onPassphraseNeeded
  onAuthFailedRef.current = onAuthFailed

  // Memoize connection params as a stable key to avoid effect re-runs
  const connKey = `${host}:${port}:${username}:${authType}:${password ?? ''}:${keyPath ?? ''}:${passphrase ?? ''}`

  useEffect(() => {
    if (!containerRef.current) return

    let cancelled = false
    let ws: WebSocket | null = null
    let term: Terminal | null = null
    let resizeObserver: ResizeObserver | null = null

    const cleanup = () => {
      window.removeEventListener('resize', handleResize)
      resizeObserver?.disconnect()
      if (ws) {
        ws.onclose = null
        ws.onerror = null
        ws.onmessage = null
        ws.close()
      }
      term?.dispose()
      term = null
      ws = null
    }

    term = new Terminal({
      cursorBlink: true,
      fontFamily: '"Fira Code", "Cascadia Code", "JetBrains Mono", monospace',
      fontSize: 14,
      theme: {
        background: '#0a0a0a',
        foreground: '#00ff41',
        cursor: '#00ff41',
        cursorAccent: '#0a0a0a',
        selectionBackground: '#00ff4133',
        black: '#0a0a0a',
        red: '#ff5555',
        green: '#00ff41',
        yellow: '#f1fa8c',
        blue: '#6272a4',
        magenta: '#ff79c6',
        cyan: '#8be9fd',
        white: '#f8f8f2',
        brightBlack: '#44475a',
        brightRed: '#ff6e6e',
        brightGreen: '#69ff94',
        brightYellow: '#ffffa5',
        brightBlue: '#d6acff',
        brightMagenta: '#ff92df',
        brightCyan: '#a4ffff',
        brightWhite: '#ffffff',
      },
    })

    const fitAddon = new FitAddon()
    term.loadAddon(fitAddon)
    term.loadAddon(new WebLinksAddon())
    term.open(containerRef.current!)
    fitAddon.fit()

    term.writeln('\x1b[36mConnecting to ' + host + '...\x1b[0m')

    // Connect WebSocket
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:'
    const wsUrl = `${protocol}//${window.location.host}/ws/ssh`
    ws = new WebSocket(wsUrl)
    ws.binaryType = 'arraybuffer'

    // Track whether we got a structured response (error/passphrase-needed)
    // so we don't also fire onDisconnect from onclose
    let handled = false

    ws.onopen = () => {
      if (cancelled) return
      const authPayload: Record<string, unknown> = { host, port, username, authType }
      if (authType === 'password') {
        authPayload.password = password
      } else {
        if (keyPath) authPayload.keyPath = keyPath
        if (passphrase) authPayload.passphrase = passphrase
      }
      ws!.send(JSON.stringify(authPayload))
    }

    ws.onmessage = (event) => {
      if (cancelled || !term) return

      if (typeof event.data === 'string') {
        try {
          const msg = JSON.parse(event.data)
          if (msg.type === 'connected') {
            term.clear()
            const dims = fitAddon.proposeDimensions()
            if (dims && ws) {
              const resizeMsg = JSON.stringify({ type: 'resize', cols: dims.cols, rows: dims.rows })
              ws.send(new Uint8Array([0, ...new TextEncoder().encode(resizeMsg)]))
            }
            return
          }
          if (msg.type === 'passphrase-needed') {
            handled = true
            cleanup()
            if (!cancelled) onPassphraseNeededRef.current?.(msg.keyPath)
            return
          }
          if (msg.type === 'error') {
            handled = true
            if (onAuthFailedRef.current) {
              cleanup()
              if (!cancelled) onAuthFailedRef.current(msg.message)
            } else {
              term.writeln('\x1b[31mError: ' + msg.message + '\x1b[0m')
              setTimeout(() => { if (!cancelled) onDisconnectRef.current() }, 2000)
            }
            return
          }
        } catch {
          term.write(event.data)
        }
      } else {
        term.write(new Uint8Array(event.data))
      }
    }

    ws.onclose = () => {
      if (cancelled || handled || !term) return
      term.writeln('')
      term.writeln('\x1b[33mConnection closed.\x1b[0m')
      setTimeout(() => { if (!cancelled) onDisconnectRef.current() }, 1000)
    }

    ws.onerror = () => {
      if (cancelled || handled || !term) return
      term.writeln('\x1b[31mWebSocket error. Is the SSH proxy running?\x1b[0m')
      setTimeout(() => { if (!cancelled) onDisconnectRef.current() }, 2000)
    }

    // Terminal input → WebSocket
    term.onData((data) => {
      if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(new TextEncoder().encode(data))
      }
    })

    const handleResize = () => {
      if (!term) return
      fitAddon.fit()
      const dims = fitAddon.proposeDimensions()
      if (dims && ws && ws.readyState === WebSocket.OPEN) {
        const resizeMsg = JSON.stringify({ type: 'resize', cols: dims.cols, rows: dims.rows })
        ws.send(new Uint8Array([0, ...new TextEncoder().encode(resizeMsg)]))
      }
    }

    window.addEventListener('resize', handleResize)
    resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(containerRef.current!)

    return () => {
      cancelled = true
      cleanup()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [connKey])

  const handleDisconnectClick = useCallback(() => {
    onDisconnectRef.current()
  }, [])

  return (
    <div className="ssh-terminal-overlay">
      <div className="ssh-terminal-header">
        <span>SSH: {username}@{host}:{port}</span>
        <button className="ssh-terminal-close" onClick={handleDisconnectClick}>✕ Disconnect</button>
      </div>
      <div className="ssh-terminal-container" ref={containerRef} />
    </div>
  )
}
