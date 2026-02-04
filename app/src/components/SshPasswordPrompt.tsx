import { useState, useRef, useEffect, type KeyboardEvent } from 'react'
import styles from '../styles/terminal.module.css'

interface SshPasswordPromptProps {
  host: string
  port: number
  username: string
  mode: 'password' | 'passphrase'
  keyPath?: string
  onSubmit: (value: string) => void
  onCancel: () => void
}

export default function SshPasswordPrompt({ host, port, username, mode, keyPath, onSubmit, onCancel }: SshPasswordPromptProps) {
  const [value, setValue] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    const handleEsc = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCancel()
      }
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [onCancel])

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      onSubmit(value)
    }
    if (e.key === 'c' && e.ctrlKey) {
      e.preventDefault()
      onCancel()
    }
  }

  const promptLabel = mode === 'passphrase'
    ? `Enter passphrase for key '${keyPath}': `
    : `${username}@${host}'s password: `

  return (
    <div className={styles.terminalWindow} style={{ position: 'fixed', inset: 0, zIndex: 200 }}>
      <div className={styles.body} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '1rem' }}>
        <div className={styles.scrollbackLine} style={{ color: 'var(--cyan)' }}>
          Connecting to {username}@{host}:{port}
        </div>
        <div className={styles.scrollbackLine} style={{ marginTop: '0.5rem' }}>
          <span style={{ color: 'var(--yellow)' }}>{promptLabel}</span>
          <span style={{ color: 'var(--text-dim)' }}>{'*'.repeat(value.length)}</span>
          <span className={styles.cursor}>{' '}</span>
        </div>
        <div className={styles.scrollbackLine} style={{ color: 'var(--text-dim)', marginTop: '0.5rem', fontSize: '0.85em' }}>
          Press Enter to connect, Esc to cancel
        </div>
        <input
          ref={inputRef}
          type="password"
          value={value}
          onChange={e => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          style={{ position: 'absolute', opacity: 0, pointerEvents: 'none' }}
          autoComplete="off"
        />
      </div>
    </div>
  )
}
