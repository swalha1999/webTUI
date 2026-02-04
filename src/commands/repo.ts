import type { CommandResult } from '../hooks/useCommands'
import profile from '../data/profile'

export default function repo(): CommandResult {
  return {
    lines: [{ text: 'Opening GitHub...', color: 'var(--blue)' }],
    run() {
      window.open(profile.links.find(l => l.label === 'GitHub')?.url)
    },
  }
}
