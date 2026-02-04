import type { CommandResult } from '../hooks/useCommands'

export default function help(): CommandResult {
  const lines = [
    { text: 'Available commands:', color: 'var(--green)' },
    { text: '' },
    { text: '  about       Show bio and info' },
    { text: '  skills      List skills' },
    { text: '  projects    List projects' },
    { text: '  experience  Show work experience' },
    { text: '  links       Show links' },
    { text: '  email       Open email client' },
    { text: '  cv          Open CV' },
    { text: '  repo        Open GitHub' },
    { text: '  theme       Toggle theme colors' },
    { text: '  countdown   Countdown timer (e.g. countdown 10)' },
    { text: '  figlet      ASCII art text (e.g. figlet hello)' },
    { text: '  ssh         SSH client (e.g. ssh user@host [-p port] [-i key])' },
    { text: '  clear       Clear terminal' },
    { text: '  help        Show this help' },
    { text: '' },
    { text: 'Press Esc to return to dashboard.', color: 'var(--text-dim)' },
  ]
  return { lines }
}
