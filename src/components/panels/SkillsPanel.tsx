import TUIPanel from '../TUIPanel'
import profile from '../../data/profile'

interface Props {
  focused: boolean
  onFocus: (id: string) => void
}

const tagStyle = (color: string): React.CSSProperties => ({
  display: 'inline-block',
  padding: '1px 8px',
  border: `1px solid ${color}`,
  borderRadius: 3,
  fontSize: 11,
  color,
  marginRight: 4,
  marginBottom: 4,
})

const sectionStyle: React.CSSProperties = {
  marginBottom: 10,
}

const labelStyle: React.CSSProperties = {
  fontSize: 11,
  color: 'var(--text-dim)',
  marginBottom: 4,
  textTransform: 'uppercase' as const,
  letterSpacing: '0.05em',
}

export default function SkillsPanel({ focused, onFocus }: Props) {
  const sections: { label: string; items: string[]; color: string }[] = [
    { label: 'Languages', items: profile.skills.languages, color: 'var(--green)' },
    { label: 'Frameworks', items: profile.skills.frameworks, color: 'var(--blue)' },
    { label: 'Tools', items: profile.skills.tools, color: 'var(--yellow)' },
    { label: 'Platforms', items: profile.skills.platforms, color: 'var(--cyan)' },
  ]

  return (
    <TUIPanel title="Skills" panelId="skills" focused={focused} onFocus={onFocus}>
      {sections.map(section => (
        <div key={section.label} style={sectionStyle}>
          <div style={labelStyle}>{section.label}</div>
          <div>
            {section.items.map(item => (
              <span key={item} style={tagStyle(section.color)}>{item}</span>
            ))}
          </div>
        </div>
      ))}
    </TUIPanel>
  )
}
