import type { Station } from '../app/stationData'

export function StationPanel({
  station,
  onClose,
}: {
  station: Station
  onClose: () => void
}) {
  return (
    <div className="panel" style={{ padding: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'flex-start' }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ color: 'var(--title)', fontWeight: 800, letterSpacing: 0.2 }}>{station.title}</div>
          <div style={{ color: 'var(--muted)', marginTop: 4 }}>{station.tagline}</div>
        </div>
        <button
          type="button"
          onClick={onClose}
          style={{
            background: 'rgba(255,255,255,0.04)',
            color: 'var(--text)',
            border: '1px solid var(--stroke)',
            borderRadius: 10,
            padding: '8px 10px',
            cursor: 'pointer',
            flex: '0 0 auto',
          }}
        >
          Close
        </button>
      </div>

      <ul style={{ margin: '14px 0 0', paddingLeft: 18 }}>
        {station.what.map((x) => (
          <li key={x} style={{ color: 'var(--text)', margin: '6px 0' }}>
            {x}
          </li>
        ))}
      </ul>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
        {station.links.map((l) => (
          <a key={`${station.id}:${l.href}`} className="linkPill" href={l.href} target="_blank" rel="noreferrer">
            {l.label}
          </a>
        ))}
      </div>
    </div>
  )
}

