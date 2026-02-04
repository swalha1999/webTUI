import { useState, useCallback } from 'react'
import profile from '../data/profile'

export interface OutputLine {
  text: string
  color?: string
}

export default function useCommands() {
  const [output, setOutput] = useState<OutputLine[]>([])
  const [showOutput, setShowOutput] = useState(false)

  const clearOutput = useCallback(() => {
    setOutput([])
    setShowOutput(false)
  }, [])

  const executeCommand = useCallback((input: string) => {
    const [cmd, ...args] = input.toLowerCase().split(' ')
    const lines: OutputLine[] = []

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
        lines.push({ text: '  clear       Close this output' })
        lines.push({ text: '  help        Show this help' })
        lines.push({ text: '' })
        lines.push({ text: 'Press Esc to close output. Press / to focus input.', color: 'var(--text-dim)' })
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
        window.open(`mailto:${profile.email}`)
        lines.push({ text: `Opening mailto:${profile.email}...`, color: 'var(--blue)' })
        break

      case 'cv':
        window.open(profile.links.find(l => l.label === 'CV')?.url)
        lines.push({ text: 'Opening CV...', color: 'var(--blue)' })
        break

      case 'repo':
        window.open(profile.links.find(l => l.label === 'GitHub')?.url)
        lines.push({ text: 'Opening GitHub...', color: 'var(--blue)' })
        break

      case 'clear':
        clearOutput()
        return

      case 'sudo': {
        const _rest = args.join(' ')
        lines.push({ text: `Permission denied: unable to run '${_rest}' as root.`, color: 'var(--red)' })
        setTimeout(() => window.open('https://www.youtube.com/watch?v=dQw4w9WgXcQ'), 1500)
        break
      }

      default:
        lines.push({ text: `bash: ${cmd}: command not found`, color: 'var(--red)' })
        lines.push({ text: 'Type "help" for available commands.', color: 'var(--text-dim)' })
    }

    setOutput(lines)
    setShowOutput(true)
  }, [clearOutput])

  return { output, showOutput, executeCommand, clearOutput }
}
