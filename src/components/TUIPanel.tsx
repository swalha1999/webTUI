import type { ReactNode } from 'react'
import styles from '../styles/TUIPanel.module.css'

interface TUIPanelProps {
  title: string
  badge?: string
  focused?: boolean
  panelId: string
  onFocus?: (id: string) => void
  children: ReactNode
}

export default function TUIPanel({ title, badge, focused, panelId, onFocus, children }: TUIPanelProps) {
  return (
    <div
      className={`${styles.panel} ${focused ? styles.focused : ''} animate-in`}
      onClick={() => onFocus?.(panelId)}
      data-panel={panelId}
    >
      <div className={styles.header}>
        <span className={`${styles.title} ${focused ? 'glow-green' : ''}`}>
          {focused && <span style={{ color: 'var(--green)', marginRight: 4 }}>{'>'}</span>}
          {title}
        </span>
        {badge && <span className={styles.badge}>{badge}</span>}
      </div>
      <div className={styles.content}>
        {children}
      </div>
    </div>
  )
}
