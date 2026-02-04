import { useState, useEffect } from 'react'

const BOOT_LINES = [
  { text: 'BIOS v2.4.1 — swalha1999.com', color: 'var(--text-dim)', delay: 0 },
  { text: 'Checking system memory... 1024 MB OK', color: 'var(--text-dim)', delay: 200 },
  { text: 'Loading kernel modules...', color: 'var(--text-dim)', delay: 400 },
  { text: '  [OK] network', color: 'var(--green)', delay: 500 },
  { text: '  [OK] display', color: 'var(--green)', delay: 600 },
  { text: '  [OK] portfolio-engine', color: 'var(--green)', delay: 700 },
  { text: 'Mounting filesystem... done', color: 'var(--text-dim)', delay: 900 },
  { text: '', color: '', delay: 1000 },
  { text: 'Welcome to swalha@web v2.0.0', color: 'var(--green)', delay: 1100 },
  { text: 'Type "help" for available commands.', color: 'var(--text-dim)', delay: 1300 },
]

interface Props {
  onComplete: () => void
}

export default function StartupScreen({ onComplete }: Props) {
  const [visibleLines, setVisibleLines] = useState(0)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = []

    for (let i = 0; i < BOOT_LINES.length; i++) {
      timers.push(setTimeout(() => setVisibleLines(i + 1), BOOT_LINES[i].delay))
    }

    timers.push(setTimeout(() => setFading(true), 1800))
    timers.push(setTimeout(() => onComplete(), 2300))

    return () => timers.forEach(clearTimeout)
  }, [onComplete])

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'var(--bg)',
        zIndex: 1000,
        padding: '40px 32px',
        fontFamily: 'inherit',
        opacity: fading ? 0 : 1,
        transition: 'opacity 0.5s ease',
      }}
    >
      {BOOT_LINES.slice(0, visibleLines).map((line, i) => (
        <div
          key={i}
          style={{
            color: line.color || 'var(--text)',
            fontSize: 13,
            lineHeight: 1.8,
          }}
        >
          {line.text || '\u00A0'}
        </div>
      ))}
      {visibleLines < BOOT_LINES.length && (
        <span className="cursor-blink" style={{ color: 'var(--green)' }}>_</span>
      )}
    </div>
  )
}
