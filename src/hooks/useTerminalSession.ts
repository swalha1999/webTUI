import { useState, useRef, useCallback } from 'react'
import { processCommand, type OutputLine } from './useCommands'

export default function useTerminalSession() {
  const [scrollback, setScrollback] = useState<OutputLine[]>([])
  const [currentInput, setCurrentInput] = useState('')
  const commandHistoryRef = useRef<string[]>([])
  const historyIndexRef = useRef(-1)
  const cleanupRef = useRef<(() => void) | null>(null)

  const executeInTerminal = useCallback((cmd: string) => {
    commandHistoryRef.current.push(cmd)
    historyIndexRef.current = commandHistoryRef.current.length

    if (cleanupRef.current) {
      cleanupRef.current()
      cleanupRef.current = null
    }

    const result = processCommand(cmd)
    const promptLine: OutputLine = { text: `swalha@web:~$ ${cmd}`, color: 'var(--green)' }

    if (result.run) {
      setScrollback(prev => [...prev, promptLine, ...result.lines])
      const cleanup = result.run(setScrollback)
      if (cleanup) cleanupRef.current = cleanup
    } else {
      setScrollback(prev => [...prev, promptLine, ...result.lines, { text: '' }])
    }
  }, [])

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

  return {
    scrollback,
    currentInput,
    setCurrentInput,
    executeInTerminal,
    historyUp,
    historyDown,
  }
}
