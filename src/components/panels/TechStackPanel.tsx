import TUIPanel from '../TUIPanel'
import profile from '../../data/profile'

interface Props {
  focused: boolean
  onFocus: (id: string) => void
}

function ProgressBar({ name, level }: { name: string; level: number }) {
  const barWidth = 20
  const filled = Math.round((level / 100) * barWidth)
  const empty = barWidth - filled
  const bar = '█'.repeat(filled) + '░'.repeat(empty)

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, marginBottom: 4 }}>
      <span style={{ width: 90, color: 'var(--text)', textAlign: 'right' }}>{name}</span>
      <span style={{ color: level >= 80 ? 'var(--green)' : level >= 60 ? 'var(--yellow)' : 'var(--text-dim)' }}>
        {bar}
      </span>
      <span style={{ color: 'var(--text-dim)', fontSize: 11, width: 30 }}>{level}%</span>
    </div>
  )
}

export default function TechStackPanel({ focused, onFocus }: Props) {
  return (
    <TUIPanel title="Tech Stack" panelId="techstack" focused={focused} onFocus={onFocus}>
      {profile.techStack.map(tech => (
        <ProgressBar key={tech.name} name={tech.name} level={tech.level} />
      ))}
    </TUIPanel>
  )
}
