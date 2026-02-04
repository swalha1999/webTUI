import { useState, useEffect } from 'react'
import styles from '../styles/layout.module.css'
import profile from '../data/profile'

function Clock() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const h = String(time.getHours()).padStart(2, '0')
  const m = String(time.getMinutes()).padStart(2, '0')
  const s = String(time.getSeconds()).padStart(2, '0')

  return <span>{h}:{m}:{s}</span>
}

export default function TopBar() {
  return (
    <div className={styles.topBar}>
      <div className={styles.topBarLeft}>
        <span className={styles.topBarUser}>{profile.username}@web</span>
        <span className={styles.topBarSep}>:</span>
        <span className={styles.topBarPath}>~/portfolio</span>
      </div>
      <div className={styles.topBarRight}>
        <Clock />
        <span style={{ margin: '0 8px', color: 'var(--border)' }}>|</span>
        swalha1999.com
      </div>
    </div>
  )
}
