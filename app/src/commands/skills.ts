import type { CommandResult } from '../hooks/useCommands'
import profile from '../data/profile'

export default function skills(): CommandResult {
  return {
    lines: [
      { text: 'Skills', color: 'var(--green)' },
      { text: '' },
      { text: `Languages:  ${profile.skills.languages.map(s => s.name).join(', ')}`, color: 'var(--green)' },
      { text: `Frameworks: ${profile.skills.frameworks.map(s => s.name).join(', ')}`, color: 'var(--blue)' },
      { text: `Tools:      ${profile.skills.tools.map(s => s.name).join(', ')}`, color: 'var(--yellow)' },
      { text: `Platforms:  ${profile.skills.platforms.map(s => s.name).join(', ')}`, color: 'var(--cyan)' },
    ],
  }
}
