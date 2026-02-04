import TUIPanel from '../TUIPanel'
import profile from '../../data/profile'

interface Props {
  focused: boolean
  onFocus: (id: string) => void
}

export default function AboutPanel({ focused, onFocus }: Props) {
  return (
    <TUIPanel title="About" panelId="about" focused={focused} onFocus={onFocus}>
      <div style={{ marginBottom: 8 }}>
        <span style={{ color: 'var(--green)', fontWeight: 600, fontSize: 15 }}>
          {profile.name}
        </span>
      </div>
      <div style={{ color: 'var(--yellow)', fontSize: 12, marginBottom: 8 }}>
        {profile.title}
      </div>
      <div style={{ color: 'var(--text-dim)', fontSize: 12, lineHeight: 1.5, marginBottom: 10 }}>
        {profile.bio}
      </div>
      <div style={{ fontSize: 12 }}>
        <div style={{ color: 'var(--text-dim)' }}>
          <span style={{ color: 'var(--text-dim)' }}>  </span> {profile.location}
        </div>
        <div style={{ color: 'var(--text-dim)' }}>
          <span style={{ color: 'var(--text-dim)' }}>  </span> {profile.education}
        </div>
      </div>
    </TUIPanel>
  )
}
