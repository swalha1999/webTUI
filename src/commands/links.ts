import type { CommandResult } from '../hooks/useCommands'
import profile from '../data/profile'

export default function links(): CommandResult {
  const lines = [
    { text: 'Links', color: 'var(--green)' },
    { text: '' },
  ]
  for (const l of profile.links) {
    lines.push({ text: `  ${l.icon} ${l.label}: ${l.url}`, color: 'var(--blue)' })
  }
  return { lines }
}
