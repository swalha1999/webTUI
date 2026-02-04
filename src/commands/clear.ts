import type { CommandResult } from '../hooks/useCommands'

export default function clear(): CommandResult {
  return {
    lines: [],
    run(update, done) {
      update(() => [])
      done()
    },
  }
}
