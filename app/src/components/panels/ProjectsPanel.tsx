import TUIPanel from '../TUIPanel'
import profile from '../../data/profile'

interface Props {
  focused: boolean
  onFocus: (id: string) => void
}

export default function ProjectsPanel({ focused, onFocus }: Props) {
  return (
    <TUIPanel title="Projects" badge={`${profile.projects.length}`} panelId="projects" focused={focused} onFocus={onFocus}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {profile.projects.map((proj, i) => (
          <div key={i}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ color: 'var(--yellow)' }}>{'>'}</span>
              <a
                href={proj.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--blue)', fontSize: 13, fontWeight: 500 }}
              >
                {proj.name}
              </a>
            </div>
            <div style={{ color: 'var(--text-dim)', fontSize: 12, marginLeft: 20, marginTop: 2 }}>
              {proj.description}
            </div>
            <div style={{ marginLeft: 20, marginTop: 4, display: 'flex', gap: 4, flexWrap: 'wrap' }}>
              {proj.tech.map(t => (
                <span
                  key={t}
                  style={{
                    fontSize: 10,
                    color: 'var(--text-dim)',
                    border: '1px solid var(--border)',
                    padding: '0px 6px',
                    borderRadius: 2,
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </TUIPanel>
  )
}
