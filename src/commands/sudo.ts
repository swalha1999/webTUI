import type { CommandResult } from '../hooks/useCommands'

export default function sudo(args: string[]): CommandResult {
  return {
    lines: [{ text: `Permission denied: unable to run '${args.join(' ')}' as root.`, color: 'var(--red)' }],
    run(_update, done) {
      setTimeout(() => window.open('https://www.youtube.com/watch?v=dQw4w9WgXcQ'), 1500)
      done()
    },
  }
}
