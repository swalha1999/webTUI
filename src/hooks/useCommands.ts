import { useState, useCallback } from 'react'
import commands from '../commands'

export interface OutputLine {
  text: string
  color?: string
}

export type ScrollbackUpdater = (fn: (prev: OutputLine[]) => OutputLine[]) => void

export interface CommandResult {
  lines: OutputLine[]
  run?: (update: ScrollbackUpdater, done: () => void) => (() => void) | void
}

export function processCommand(input: string): CommandResult {
  const [rawCmd, ...args] = input.split(' ')
  const cmd = rawCmd.toLowerCase()
  const handler = commands[cmd]

  if (!handler) {
    return {
      lines: [
        { text: `bash: ${cmd}: command not found`, color: 'var(--red)' },
        { text: 'Type "help" for available commands.', color: 'var(--text-dim)' },
      ],
    }
  }

  return handler(args)
}

export default function useCommands() {
  const [output, setOutput] = useState<OutputLine[]>([])
  const [showOutput, setShowOutput] = useState(false)

  const clearOutput = useCallback(() => {
    setOutput([])
    setShowOutput(false)
  }, [])

  const executeCommand = useCallback((input: string) => {
    const result = processCommand(input)
    if (result.run) {
      result.run(setOutput, () => {})
    }
    setOutput(result.lines)
    setShowOutput(true)
  }, [])

  return { output, showOutput, executeCommand, clearOutput }
}
