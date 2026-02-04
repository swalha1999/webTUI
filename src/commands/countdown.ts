import type { CommandResult, OutputLine, ScrollbackUpdater } from '../hooks/useCommands'

function formatTime(s: number): string {
  const m = Math.floor(s / 60)
  const sec = s % 60
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
}

function buildBar(remaining: number, total: number): string {
  const width = 30
  const filled = Math.round(((total - remaining) / total) * width)
  return '\u2588'.repeat(filled) + '\u2591'.repeat(width - filled)
}

function timerLine(remaining: number, total: number): OutputLine {
  return {
    text: `  ${formatTime(remaining)}  ${buildBar(remaining, total)}`,
    color: remaining <= 5 ? 'var(--red)' : 'var(--cyan)',
  }
}

export default function countdown(args: string[]): CommandResult {
  const seconds = parseInt(args[0], 10)

  if (!args[0] || isNaN(seconds) || seconds <= 0) {
    return {
      lines: [
        { text: 'Usage: countdown <seconds>', color: 'var(--red)' },
        { text: 'Example: countdown 10', color: 'var(--text-dim)' },
      ],
    }
  }

  return {
    lines: [timerLine(seconds, seconds)],
    run(update: ScrollbackUpdater, done: () => void) {
      let remaining = seconds

      const interval = setInterval(() => {
        remaining--

        if (remaining <= 0) {
          clearInterval(interval)
          update(prev => {
            const updated = [...prev]
            updated[updated.length - 1] = {
              text: `  00:00  ${'\u2588'.repeat(30)}  Done!`,
              color: 'var(--green)',
            }
            return [...updated, { text: '' }]
          })
          done()
          return
        }

        update(prev => {
          const updated = [...prev]
          updated[updated.length - 1] = timerLine(remaining, seconds)
          return updated
        })
      }, 1000)

      return () => clearInterval(interval)
    },
  }
}
