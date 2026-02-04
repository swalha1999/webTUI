import { useState, useRef, useCallback, useEffect, type KeyboardEvent } from 'react'
import styles from '../styles/layout.module.css'

interface CommandInputProps {
  onCommand: (cmd: string) => void
  inputRef: React.RefObject<HTMLInputElement | null>
}

export default function CommandInput({ onCommand, inputRef }: CommandInputProps) {
  const [value, setValue] = useState('')
  const historyRef = useRef<string[]>([])
  const historyIndexRef = useRef(-1)

  const handleKeyDown = useCallback((e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && value.trim()) {
      historyRef.current.push(value.trim())
      historyIndexRef.current = historyRef.current.length
      onCommand(value.trim())
      setValue('')
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (historyIndexRef.current > 0) {
        historyIndexRef.current--
        setValue(historyRef.current[historyIndexRef.current])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndexRef.current < historyRef.current.length - 1) {
        historyIndexRef.current++
        setValue(historyRef.current[historyIndexRef.current])
      } else {
        historyIndexRef.current = historyRef.current.length
        setValue('')
      }
    }
  }, [value, onCommand])

  useEffect(() => {
    inputRef.current?.focus()
  }, [inputRef])

  const handleBlur = useCallback(() => {
    setTimeout(() => inputRef.current?.focus(), 0)
  }, [inputRef])

  return (
    <div className={styles.bottomBar}>
      <span className={styles.prompt}>{'>'}</span>
      <input
        ref={inputRef}
        className={styles.commandInput}
        value={value}
        onChange={e => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={handleBlur}
        placeholder="Type a command... (help for list)"
        spellCheck={false}
        autoComplete="off"
        autoFocus
      />
      <div className={styles.hints}>
        <span className={styles.hint}>
          <span className={styles.hintKey}>Tab</span>
          navigate
        </span>
        <span className={styles.hint}>
          <span className={styles.hintKey}>Esc</span>
          close
        </span>
      </div>
    </div>
  )
}
