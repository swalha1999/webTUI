import type { CommandResult } from '../hooks/useCommands'
import profile from '../data/profile'

export default function projects(): CommandResult {
  const lines = [
    { text: 'Projects', color: 'var(--green)' },
    { text: '' },
  ]
  for (const p of profile.projects) {
    lines.push({ text: `> ${p.name}`, color: 'var(--yellow)' })
    lines.push({ text: `  ${p.description}` })
    lines.push({ text: `  ${p.url}`, color: 'var(--blue)' })
    lines.push({ text: `  [${p.tech.join(', ')}]`, color: 'var(--text-dim)' })
    lines.push({ text: '' })
  }
  return { lines }
}
