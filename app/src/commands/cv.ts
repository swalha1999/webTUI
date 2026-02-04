import type { CommandResult } from '../hooks/useCommands'
import profile from '../data/profile'

export default function cv(): CommandResult {
  return {
    lines: [{ text: 'Opening CV...', color: 'var(--blue)' }],
    run(_update, done) {
      window.open(profile.links.find(l => l.label === 'CV')?.url)
      done()
    },
  }
}
