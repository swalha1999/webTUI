import { useState, useRef, useEffect, useCallback } from 'react'
import styles from './styles/layout.module.css'
import TopBar from './components/TopBar'
import CommandInput from './components/CommandInput'
import StartupScreen from './components/StartupScreen'
import TerminalView from './components/TerminalView'
import AsciiHeader from './components/panels/AsciiHeader'
import AboutPanel from './components/panels/AboutPanel'
import LinksPanel from './components/panels/LinksPanel'
import ExperiencePanel from './components/panels/ExperiencePanel'
import ProjectsPanel from './components/panels/ProjectsPanel'
import SkillsPanel from './components/panels/SkillsPanel'
import SshTerminal from './components/SshTerminal'
import SshPasswordPrompt from './components/SshPasswordPrompt'
import useKeyboardNav from './hooks/useKeyboardNav'
import useTerminalSession from './hooks/useTerminalSession'
import { registerSshCallback } from './commands/ssh'

interface SshState {
  phase: 'connecting' | 'passphrase-prompt' | 'password-prompt' | 'connected'
  host: string
  port: number
  username: string
  authType: 'key' | 'password'
  keyPath?: string
  passphrase?: string
  password?: string
}

function callSshDone() {
  const done = (window as any).__sshDone
  if (done) {
    done()
    delete (window as any).__sshDone
  }
}

export default function App() {
  const [booted, setBooted] = useState(false)
  const [viewMode, setViewMode] = useState<'dashboard' | 'terminal'>('dashboard')
  const { focusedPanel, setFocusedPanel } = useKeyboardNav()
  const terminal = useTerminalSession()
  const inputRef = useRef<HTMLInputElement>(null)
  const [sshState, setSshState] = useState<SshState | null>(null)

  // Register SSH callback so the ssh command can trigger connection
  useEffect(() => {
    registerSshCallback((host, port, username, keyPath) => {
      // Try key auth first (default), skip straight to connecting
      setSshState({
        phase: 'connecting',
        host, port, username,
        authType: 'key',
        keyPath,
      })
    })
  }, [])

  const handleBootComplete = useCallback(() => {
    setBooted(true)
  }, [])

  const handleCommand = useCallback((cmd: string) => {
    setViewMode('terminal')
    terminal.executeInTerminal(cmd)
  }, [terminal.executeInTerminal])

  const handleEscape = useCallback((e: KeyboardEvent) => {
    // Don't handle Escape when SSH overlay is active
    if (sshState) return
    if (e.key === 'Escape' && viewMode === 'terminal') {
      setViewMode('dashboard')
    }
  }, [viewMode, sshState])

  useEffect(() => {
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [handleEscape])

  const handleSshDisconnect = useCallback(() => {
    setSshState(null)
    callSshDone()
  }, [])

  const handleSshCancel = useCallback(() => {
    setSshState(null)
    callSshDone()
  }, [])

  // Key needs a passphrase — show passphrase prompt
  const handlePassphraseNeeded = useCallback((keyPath: string) => {
    setSshState(prev => prev ? { ...prev, phase: 'passphrase-prompt', keyPath } : null)
  }, [])

  // Key auth failed — fall back to password prompt
  const handleAuthFailed = useCallback((_message: string) => {
    setSshState(prev => prev ? { ...prev, phase: 'password-prompt', authType: 'password' } : null)
  }, [])

  // Passphrase submitted — reconnect with passphrase
  const handlePassphraseSubmit = useCallback((passphrase: string) => {
    setSshState(prev => prev ? { ...prev, phase: 'connecting', passphrase } : null)
  }, [])

  // Password submitted — connect with password auth
  const handlePasswordSubmit = useCallback((password: string) => {
    setSshState(prev => prev ? { ...prev, phase: 'connecting', authType: 'password', password } : null)
  }, [])

  return (
    <>
      {!booted && <StartupScreen onComplete={handleBootComplete} />}

      {viewMode === 'terminal' ? (
        <div className={styles.container} style={{ opacity: booted ? 1 : 0, transition: 'opacity 0.3s ease' }}>
          <TerminalView
            scrollback={terminal.scrollback}
            currentInput={terminal.currentInput}
            setCurrentInput={terminal.setCurrentInput}
            onSubmit={terminal.executeInTerminal}
            onHistoryUp={terminal.historyUp}
            onHistoryDown={terminal.historyDown}
            busy={terminal.busy}
            onCancel={terminal.cancel}
          />
        </div>
      ) : (
        <div className={styles.container} style={{ opacity: booted ? 1 : 0, transition: 'opacity 0.3s ease' }}>
          <TopBar />
          <div className={styles.dashboard}>
            <div className={styles.sidebar}>
              <AsciiHeader />
              <AboutPanel focused={focusedPanel === 'about'} onFocus={setFocusedPanel} />
              <LinksPanel focused={focusedPanel === 'links'} onFocus={setFocusedPanel} />
            </div>
            <div className={styles.main}>
              <ExperiencePanel focused={focusedPanel === 'experience'} onFocus={setFocusedPanel} />
              <ProjectsPanel focused={focusedPanel === 'projects'} onFocus={setFocusedPanel} />
              <SkillsPanel focused={focusedPanel === 'skills'} onFocus={setFocusedPanel} />
            </div>
          </div>
          <CommandInput onCommand={handleCommand} inputRef={inputRef} />
        </div>
      )}

      {sshState?.phase === 'passphrase-prompt' && (
        <SshPasswordPrompt
          host={sshState.host}
          port={sshState.port}
          username={sshState.username}
          mode="passphrase"
          keyPath={sshState.keyPath}
          onSubmit={handlePassphraseSubmit}
          onCancel={handleSshCancel}
        />
      )}

      {sshState?.phase === 'password-prompt' && (
        <SshPasswordPrompt
          host={sshState.host}
          port={sshState.port}
          username={sshState.username}
          mode="password"
          onSubmit={handlePasswordSubmit}
          onCancel={handleSshCancel}
        />
      )}

      {sshState?.phase === 'connecting' && (
        <SshTerminal
          host={sshState.host}
          port={sshState.port}
          username={sshState.username}
          authType={sshState.authType}
          password={sshState.password}
          keyPath={sshState.keyPath}
          passphrase={sshState.passphrase}
          onDisconnect={handleSshDisconnect}
          onPassphraseNeeded={handlePassphraseNeeded}
          onAuthFailed={handleAuthFailed}
        />
      )}

      <div className="crt-overlay" />
    </>
  )
}
