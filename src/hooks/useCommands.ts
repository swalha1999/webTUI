import { useState, useCallback } from 'react'
import profile from '../data/profile'

export interface OutputLine {
  text: string
  color?: string
}

export interface CommandResult {
  lines: OutputLine[]
  action?: 'clear' | 'open'
  url?: string
}

export function processCommand(input: string): CommandResult {
  const [cmd, ...args] = input.toLowerCase().split(' ')
  const lines: OutputLine[] = []
  let action: CommandResult['action']
  let url: string | undefined

  switch (cmd) {
    case 'help':
    case 'h':
      lines.push({ text: 'Available commands:', color: 'var(--green)' })
      lines.push({ text: '' })
      lines.push({ text: '  about       Show bio and info' })
      lines.push({ text: '  skills      List skills' })
      lines.push({ text: '  projects    List projects' })
      lines.push({ text: '  experience  Show work experience' })
      lines.push({ text: '  links       Show links' })
      lines.push({ text: '  email       Open email client' })
      lines.push({ text: '  cv          Open CV' })
      lines.push({ text: '  repo        Open GitHub' })
      lines.push({ text: '  theme       Toggle theme colors' })
      lines.push({ text: '  clear       Clear terminal' })
      lines.push({ text: '  help        Show this help' })
      lines.push({ text: '' })
      lines.push({ text: 'Press Esc to return to dashboard.', color: 'var(--text-dim)' })
      break

    case 'about':
      lines.push({ text: profile.name, color: 'var(--green)' })
      lines.push({ text: profile.title, color: 'var(--yellow)' })
      lines.push({ text: '' })
      lines.push({ text: profile.bio })
      lines.push({ text: '' })
      lines.push({ text: `Location: ${profile.location}` })
      lines.push({ text: `Education: ${profile.education}` })
      break

    case 'skills':
      lines.push({ text: 'Skills', color: 'var(--green)' })
      lines.push({ text: '' })
      lines.push({ text: `Languages:  ${profile.skills.languages.map(s => s.name).join(', ')}`, color: 'var(--green)' })
      lines.push({ text: `Frameworks: ${profile.skills.frameworks.map(s => s.name).join(', ')}`, color: 'var(--blue)' })
      lines.push({ text: `Tools:      ${profile.skills.tools.map(s => s.name).join(', ')}`, color: 'var(--yellow)' })
      lines.push({ text: `Platforms:  ${profile.skills.platforms.map(s => s.name).join(', ')}`, color: 'var(--cyan)' })
      break

    case 'projects':
      lines.push({ text: 'Projects', color: 'var(--green)' })
      lines.push({ text: '' })
      for (const p of profile.projects) {
        lines.push({ text: `> ${p.name}`, color: 'var(--yellow)' })
        lines.push({ text: `  ${p.description}` })
        lines.push({ text: `  ${p.url}`, color: 'var(--blue)' })
        lines.push({ text: `  [${p.tech.join(', ')}]`, color: 'var(--text-dim)' })
        lines.push({ text: '' })
      }
      break

    case 'experience':
      lines.push({ text: 'Experience', color: 'var(--green)' })
      lines.push({ text: '' })
      for (const e of profile.experience) {
        lines.push({ text: `${e.role} @ ${e.company}`, color: 'var(--green)' })
        lines.push({ text: `  ${e.period}`, color: 'var(--text-dim)' })
        lines.push({ text: `  ${e.description}` })
        lines.push({ text: '' })
      }
      break

    case 'links':
      lines.push({ text: 'Links', color: 'var(--green)' })
      lines.push({ text: '' })
      for (const l of profile.links) {
        lines.push({ text: `  ${l.icon} ${l.label}: ${l.url}`, color: 'var(--blue)' })
      }
      break

    case 'email':
      action = 'open'
      url = `mailto:${profile.email}`
      lines.push({ text: `Opening mailto:${profile.email}...`, color: 'var(--blue)' })
      break

    case 'cv':
      action = 'open'
      url = profile.links.find(l => l.label === 'CV')?.url
      lines.push({ text: 'Opening CV...', color: 'var(--blue)' })
      break

    case 'repo':
      action = 'open'
      url = profile.links.find(l => l.label === 'GitHub')?.url
      lines.push({ text: 'Opening GitHub...', color: 'var(--blue)' })
      break

    case 'clear':
      action = 'clear'
      break

    case 'sudo': {
      const rest = args.join(' ')
      lines.push({ text: `Permission denied: unable to run '${rest}' as root.`, color: 'var(--red)' })
      action = 'open'
      url = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
      break
    }

    default:
      lines.push({ text: `bash: ${cmd}: command not found`, color: 'var(--red)' })
      lines.push({ text: 'Type "help" for available commands.', color: 'var(--text-dim)' })
  }

  return { lines, action, url }
}

export default function useCommands() {
  const [output, setOutput] = useState<OutputLine[]>([])
  const [showOutput, setShowOutput] = useState(false)

  const clearOutput = useCallback(() => {
    setOutput([])
    setShowOutput(false)
  }, [])

  const executeCommand = useCallback((input: string) => {
    const result = processCommand(input)

    if (result.action === 'clear') {
      clearOutput()
      return
    }

    if (result.action === 'open' && result.url) {
      if (input.toLowerCase().startsWith('sudo')) {
        setTimeout(() => window.open(result.url), 1500)
      } else {
        window.open(result.url)
      }
    }

    setOutput(result.lines)
    setShowOutput(true)
  }, [clearOutput])

  return { output, showOutput, executeCommand, clearOutput }
}
