import type { CommandResult } from '../hooks/useCommands'
import profile from '../data/profile'

export default function email(): CommandResult {
  return {
    lines: [{ text: `Opening mailto:${profile.email}...`, color: 'var(--blue)' }],
    run() {
      window.open(`mailto:${profile.email}`)
    },
  }
}
