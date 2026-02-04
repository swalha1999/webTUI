import { useState, useRef, useCallback } from 'react'
import { processCommand, type OutputLine } from './useCommands'

export default function useTerminalSession() {
  const [scrollback, setScrollback] = useState<OutputLine[]>([])
  const [currentInput, setCurrentInput] = useState('')
  const [busy, setBusy] = useState(false)
  const commandHistoryRef = useRef<string[]>([])
  const historyIndexRef = useRef(-1)
  const cleanupRef = useRef<(() => void) | null>(null)

  const executeInTerminal = useCallback((cmd: string) => {
    if (busy) return

    commandHistoryRef.current.push(cmd)
    historyIndexRef.current = commandHistoryRef.current.length

    if (cleanupRef.current) {
      cleanupRef.current()
      cleanupRef.current = null
    }

    const result = processCommand(cmd)
    const promptLine: OutputLine = { text: `swalha@web:~$ ${cmd}`, color: 'var(--green)' }

    if (result.run) {
      setBusy(true)
      setScrollback(prev => [...prev, promptLine, ...result.lines])
      const cleanup = result.run(setScrollback, () => setBusy(false))
      if (cleanup) cleanupRef.current = cleanup
    } else {
      setScrollback(prev => [...prev, promptLine, ...result.lines, { text: '' }])
    }
  }, [busy])

  const historyUp = useCallback(() => {
    if (historyIndexRef.current > 0) {
      historyIndexRef.current--
      setCurrentInput(commandHistoryRef.current[historyIndexRef.current])
    }
  }, [])

  const historyDown = useCallback(() => {
    if (historyIndexRef.current < commandHistoryRef.current.length - 1) {
      historyIndexRef.current++
      setCurrentInput(commandHistoryRef.current[historyIndexRef.current])
    } else {
      historyIndexRef.current = commandHistoryRef.current.length
      setCurrentInput('')
    }
  }, [])

  const cancel = useCallback(() => {
    if (!busy) return
    if (cleanupRef.current) {
      cleanupRef.current()
      cleanupRef.current = null
    }
    setBusy(false)
    setScrollback(prev => [...prev, { text: '^C', color: 'var(--text-dim)' }, { text: '' }])
  }, [busy])

  return {
    scrollback,
    currentInput,
    setCurrentInput,
    executeInTerminal,
    historyUp,
    historyDown,
    busy,
    cancel,
  }
}
