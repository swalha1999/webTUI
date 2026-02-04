import type { CommandResult } from '../hooks/useCommands'
import profile from '../data/profile'

export default function experience(): CommandResult {
  const lines = [
    { text: 'Experience', color: 'var(--green)' },
    { text: '' },
  ]
  for (const e of profile.experience) {
    lines.push({ text: `${e.role} @ ${e.company}`, color: 'var(--green)' })
    lines.push({ text: `  ${e.period}`, color: 'var(--text-dim)' })
    lines.push({ text: `  ${e.description}` })
    lines.push({ text: '' })
  }
  return { lines }
}
