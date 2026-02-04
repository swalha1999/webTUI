import { useState, useEffect } from 'react'

const ASCII_NAME = [
  '               _ _           ',
  '  _____      _| | |__   __ _ ',
  " / __\\ \\ /\\ / / | '_ \\ / _` |",
  ' \\__ \\\\ V  V /| | | | | (_| |',
  ' |___/ \\_/\\_/ |_|_| |_|\\__,_|',
]

export default function AsciiHeader() {
  const [visibleLines, setVisibleLines] = useState(0)

  useEffect(() => {
    let i = 0
    const timer = setInterval(() => {
      i++
      setVisibleLines(i)
      if (i >= ASCII_NAME.length) clearInterval(timer)
    }, 60)
    return () => clearInterval(timer)
  }, [])

  return (
    <pre
      style={{
        color: 'var(--green)',
        fontSize: 9,
        lineHeight: 1.15,
        margin: '12px 12px 4px',
        overflow: 'hidden',
        userSelect: 'none',
        minHeight: 62,
      }}
    >
      {ASCII_NAME.slice(0, visibleLines).join('\n')}
      {visibleLines < ASCII_NAME.length && (
        <span className="cursor-blink">_</span>
      )}
    </pre>
  )
}
