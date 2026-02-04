import type { CommandResult } from '../hooks/useCommands'
import profile from '../data/profile'

export default function about(): CommandResult {
  return {
    lines: [
      { text: profile.name, color: 'var(--green)' },
      { text: profile.title, color: 'var(--yellow)' },
      { text: '' },
      { text: profile.bio },
      { text: '' },
      { text: `Location: ${profile.location}` },
      { text: `Education: ${profile.education}` },
    ],
  }
}
