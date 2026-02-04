import { useState, useEffect, useCallback } from 'react'

const PANEL_ORDER = ['about', 'links', 'skills', 'experience', 'projects', 'techstack']

export default function useKeyboardNav() {
  const [focusedPanel, setFocusedPanel] = useState<string>('about')

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    // Don't intercept if typing in input
    if ((e.target as HTMLElement).tagName === 'INPUT') {
      if (e.key === 'Escape') {
        (e.target as HTMLInputElement).blur()
        e.preventDefault()
      }
      return
    }

    if (e.key === 'Tab') {
      e.preventDefault()
      setFocusedPanel(prev => {
        const idx = PANEL_ORDER.indexOf(prev)
        const next = e.shiftKey
          ? (idx - 1 + PANEL_ORDER.length) % PANEL_ORDER.length
          : (idx + 1) % PANEL_ORDER.length
        return PANEL_ORDER[next]
      })
    }

    if (e.key === '/' || (e.key === 'k' && (e.metaKey || e.ctrlKey))) {
      e.preventDefault()
      const input = document.querySelector('input')
      input?.focus()
    }
  }, [])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  return { focusedPanel, setFocusedPanel }
}
