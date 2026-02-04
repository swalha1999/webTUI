import TUIPanel from '../TUIPanel'
import profile from '../../data/profile'

interface Props {
  focused: boolean
  onFocus: (id: string) => void
}

export default function ExperiencePanel({ focused, onFocus }: Props) {
  return (
    <TUIPanel title="Experience" badge={`${profile.experience.length}`} panelId="experience" focused={focused} onFocus={onFocus}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {profile.experience.map((exp, i) => (
          <div key={i}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <div>
                <span style={{ color: 'var(--green)', fontWeight: 600, fontSize: 13 }}>
                  {exp.role}
                </span>
                <span style={{ color: 'var(--text-dim)', fontSize: 12 }}>
                  {' '}@ {exp.company}
                </span>
              </div>
              <span style={{ color: 'var(--text-dim)', fontSize: 11, whiteSpace: 'nowrap', marginLeft: 12 }}>
                {exp.period}
              </span>
            </div>
            <div style={{ color: 'var(--text-dim)', fontSize: 12, marginTop: 2 }}>
              {exp.description}
            </div>
            {i < profile.experience.length - 1 && (
              <div style={{ borderBottom: '1px solid var(--border)', marginTop: 12 }} />
            )}
          </div>
        ))}
      </div>
    </TUIPanel>
  )
}
