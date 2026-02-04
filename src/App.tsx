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
import useKeyboardNav from './hooks/useKeyboardNav'
import useTerminalSession from './hooks/useTerminalSession'

export default function App() {
  const [booted, setBooted] = useState(false)
  const [viewMode, setViewMode] = useState<'dashboard' | 'terminal'>('dashboard')
  const { focusedPanel, setFocusedPanel } = useKeyboardNav()
  const terminal = useTerminalSession()
  const inputRef = useRef<HTMLInputElement>(null)

  const handleBootComplete = useCallback(() => {
    setBooted(true)
  }, [])

  const handleCommand = useCallback((cmd: string) => {
    setViewMode('terminal')
    terminal.executeInTerminal(cmd)
  }, [terminal.executeInTerminal])

  const handleEscape = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape' && viewMode === 'terminal') {
      setViewMode('dashboard')
    }
  }, [viewMode])

  useEffect(() => {
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [handleEscape])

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

      <div className="crt-overlay" />
    </>
  )
}
