import TUIPanel from '../TUIPanel'
import profile from '../../data/profile'

interface Props {
  focused: boolean
  onFocus: (id: string) => void
}

function ProgressBar({ name, level, color }: { name: string; level: number; color: string }) {
  const barWidth = 20
  const filled = Math.round((level / 100) * barWidth)
  const empty = barWidth - filled
  const bar = '█'.repeat(filled) + '░'.repeat(empty)

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, marginBottom: 3 }}>
      <span style={{ width: 80, color: 'var(--text)', textAlign: 'right', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontSize: 11 }}>{name}</span>
      <span style={{ color, fontSize: 11 }}>{bar}</span>
      <span style={{ color: 'var(--text-dim)', fontSize: 10 }}>{level}%</span>
    </div>
  )
}

const sections: { label: string; items: { name: string; level: number }[]; color: string }[] = [
  { label: 'Languages', items: profile.skills.languages, color: 'var(--green)' },
  { label: 'Frameworks', items: profile.skills.frameworks, color: 'var(--blue)' },
  { label: 'Tools', items: profile.skills.tools, color: 'var(--yellow)' },
  { label: 'Platforms', items: profile.skills.platforms, color: 'var(--cyan)' },
]

export default function SkillsPanel({ focused, onFocus }: Props) {
  return (
    <TUIPanel title="Skills" panelId="skills" focused={focused} onFocus={onFocus}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px 32px' }}>
        {sections.map(section => (
          <div key={section.label} style={{ minWidth: 200, flex: '1 1 0' }}>
            <div style={{ fontSize: 11, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>
              {section.label}
            </div>
            {section.items.map(item => (
              <ProgressBar key={item.name} name={item.name} level={item.level} color={section.color} />
            ))}
          </div>
        ))}
      </div>
    </TUIPanel>
  )
}
