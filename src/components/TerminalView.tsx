import { useRef, useEffect, type KeyboardEvent } from 'react'
import styles from '../styles/terminal.module.css'
import type { OutputLine } from '../hooks/useCommands'

interface TerminalViewProps {
  scrollback: OutputLine[]
  currentInput: string
  setCurrentInput: (val: string) => void
  onSubmit: (cmd: string) => void
  onHistoryUp: () => void
  onHistoryDown: () => void
  busy?: boolean
  onCancel?: () => void
}

export default function TerminalView({
  scrollback,
  currentInput,
  setCurrentInput,
  onSubmit,
  onHistoryUp,
  onHistoryDown,
  busy = false,
  onCancel,
}: TerminalViewProps) {
  const bodyRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight
    }
  }, [scrollback])

  useEffect(() => {
    if (!busy) inputRef.current?.focus()
  }, [busy])

  useEffect(() => {
    const handleCtrlC = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'c' && e.ctrlKey && busy && onCancel) {
        e.preventDefault()
        onCancel()
      }
    }
    window.addEventListener('keydown', handleCtrlC)
    return () => window.removeEventListener('keydown', handleCtrlC)
  }, [busy, onCancel])

  const handleBodyClick = () => {
    inputRef.current?.focus()
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && currentInput.trim()) {
      onSubmit(currentInput.trim())
      setCurrentInput('')
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      onHistoryUp()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      onHistoryDown()
    }
  }

  return (
    <div className={styles.terminalWindow}>
      <div className={styles.body} ref={bodyRef} onClick={handleBodyClick}>
        {scrollback.map((line, i) => (
          <div
            key={i}
            className={styles.scrollbackLine}
            style={{ color: line.color }}
          >
            {line.text || '\u00A0'}
          </div>
        ))}

        {!busy && (
          <>
            <div className={styles.promptLine}>
              <span className={styles.promptText}>swalha@web:~$ </span>
              <span className={styles.inputText}>{currentInput}</span>
              <span className={styles.cursor} />
            </div>

            <input
              ref={inputRef}
              className={styles.hiddenInput}
              value={currentInput}
              onChange={e => setCurrentInput(e.target.value)}
              onKeyDown={handleKeyDown}
              spellCheck={false}
              autoComplete="off"
            />
          </>
        )}
      </div>
    </div>
  )
}
