import { useState, useRef, useEffect, useCallback } from 'react'
import styles from './styles/layout.module.css'
import TopBar from './components/TopBar'
import CommandInput from './components/CommandInput'
import StartupScreen from './components/StartupScreen'
import AsciiHeader from './components/panels/AsciiHeader'
import AboutPanel from './components/panels/AboutPanel'
import LinksPanel from './components/panels/LinksPanel'
import SkillsPanel from './components/panels/SkillsPanel'
import ExperiencePanel from './components/panels/ExperiencePanel'
import ProjectsPanel from './components/panels/ProjectsPanel'
import TechStackPanel from './components/panels/TechStackPanel'
import useKeyboardNav from './hooks/useKeyboardNav'
import useCommands from './hooks/useCommands'

export default function App() {
  const [booted, setBooted] = useState(false)
  const { focusedPanel, setFocusedPanel } = useKeyboardNav()
  const { output, showOutput, executeCommand, clearOutput } = useCommands()
  const inputRef = useRef<HTMLInputElement>(null)

  const handleBootComplete = useCallback(() => {
    setBooted(true)
  }, [])

  const handleEscape = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape' && showOutput) {
      clearOutput()
    }
  }, [showOutput, clearOutput])

  useEffect(() => {
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [handleEscape])

  return (
    <>
      {!booted && <StartupScreen onComplete={handleBootComplete} />}

      <div className={styles.container} style={{ opacity: booted ? 1 : 0, transition: 'opacity 0.3s ease' }}>
        <TopBar />

        {showOutput && (
          <div className={styles.outputOverlay} onClick={clearOutput}>
            {output.map((line, i) => (
              <div key={i} className={styles.outputLine} style={{ color: line.color }}>
                {line.text || '\u00A0'}
              </div>
            ))}
            <div style={{ color: 'var(--text-dim)', marginTop: 16, fontSize: 11 }}>
              Press Esc or click to close
            </div>
          </div>
        )}

        <div className={styles.dashboard}>
          <div className={styles.sidebar}>
            <AsciiHeader />
            <AboutPanel focused={focusedPanel === 'about'} onFocus={setFocusedPanel} />
            <LinksPanel focused={focusedPanel === 'links'} onFocus={setFocusedPanel} />
            <SkillsPanel focused={focusedPanel === 'skills'} onFocus={setFocusedPanel} />
          </div>
          <div className={styles.main}>
            <ExperiencePanel focused={focusedPanel === 'experience'} onFocus={setFocusedPanel} />
            <ProjectsPanel focused={focusedPanel === 'projects'} onFocus={setFocusedPanel} />
            <TechStackPanel focused={focusedPanel === 'techstack'} onFocus={setFocusedPanel} />
          </div>
        </div>

        <CommandInput onCommand={executeCommand} inputRef={inputRef} />
      </div>

      <div className="crt-overlay" />
    </>
  )
}
