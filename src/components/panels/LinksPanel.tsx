import TUIPanel from '../TUIPanel'
import profile from '../../data/profile'

interface Props {
  focused: boolean
  onFocus: (id: string) => void
}

export default function LinksPanel({ focused, onFocus }: Props) {
  return (
    <TUIPanel title="Links" badge={`${profile.links.length}`} panelId="links" focused={focused} onFocus={onFocus}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {profile.links.map(link => (
          <a
            key={link.label}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              color: 'var(--blue)',
              fontSize: 12,
              textDecoration: 'none',
              padding: '2px 0',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--cyan)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--blue)')}
          >
            <span style={{ color: 'var(--text-dim)' }}>{link.icon}</span>
            {link.label}
            <span style={{ color: 'var(--text-dim)', marginLeft: 'auto', fontSize: 11 }}>↗</span>
          </a>
        ))}
      </div>
    </TUIPanel>
  )
}
