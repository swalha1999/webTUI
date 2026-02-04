import figlet from 'figlet'
import standard from 'figlet/fonts/Standard'
import slant from 'figlet/fonts/Slant'
import banner from 'figlet/fonts/Banner'
import doom from 'figlet/fonts/Doom'
import big from 'figlet/fonts/Big'
import type { CommandResult, OutputLine } from '../hooks/useCommands'

const fonts: Record<string, string> = {
  standard,
  slant,
  banner,
  doom,
  big,
}

for (const [name, data] of Object.entries(fonts)) {
  figlet.parseFont(name, data)
}

export default function figletCmd(args: string[]): CommandResult {
  let font = 'standard'
  const remaining = [...args]

  if (remaining[0]?.toLowerCase() === '-f' && remaining[1]) {
    font = remaining[1].toLowerCase()
    remaining.splice(0, 2)
  }

  const text = remaining.join(' ')

  if (!text) {
    return {
      lines: [
        { text: 'Usage: figlet [-f <font>] <text>', color: 'var(--red)' },
        { text: 'Example: figlet hello', color: 'var(--text-dim)' },
        { text: 'Example: figlet -f slant hello', color: 'var(--text-dim)' },
        { text: '' },
        { text: `Available fonts: ${Object.keys(fonts).join(', ')}`, color: 'var(--text-dim)' },
      ],
    }
  }

  if (!fonts[font]) {
    return {
      lines: [
        { text: `Error: unknown font "${font}"`, color: 'var(--red)' },
        { text: `Available fonts: ${Object.keys(fonts).join(', ')}`, color: 'var(--text-dim)' },
      ],
    }
  }

  try {
    const result = figlet.textSync(text, { font })
    const lines: OutputLine[] = result.split('\n').map(line => ({
      text: line,
      color: 'var(--cyan)',
    }))
    return { lines }
  } catch {
    return {
      lines: [
        { text: `Error rendering text with font "${font}"`, color: 'var(--red)' },
      ],
    }
  }
}
