import { useEffect, useMemo, useState } from 'react'
import { stations, type StationId } from '../app/stationData'
import { StationPanel } from './StationPanel'

type Tile = { id: StationId; x: number; y: number; w: number; h: number; accent: 'cyan' | 'amber' }

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => (typeof window === 'undefined' ? false : window.matchMedia(query).matches))

  useEffect(() => {
    const mql = window.matchMedia(query)
    const onChange = () => setMatches(mql.matches)
    onChange()
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [query])

  return matches
}

export function FactoryMap() {
  const tiles = useMemo<Tile[]>(
    () => [
      { id: 'domain', x: 0, y: 0, w: 7, h: 2, accent: 'cyan' },
      { id: 'yolo', x: 7, y: 0, w: 5, h: 2, accent: 'amber' },
      { id: 'a2', x: 0, y: 2, w: 6, h: 2, accent: 'amber' },
      { id: 'a3', x: 6, y: 2, w: 6, h: 2, accent: 'cyan' },
      { id: 'robustness', x: 0, y: 4, w: 8, h: 2, accent: 'cyan' },
      { id: 'export', x: 8, y: 4, w: 4, h: 2, accent: 'amber' },
      { id: 'manual', x: 0, y: 6, w: 12, h: 2, accent: 'amber' },
    ],
    [],
  )

  const isNarrow = useMediaQuery('(max-width: 640px)')
  const [active, setActive] = useState<StationId | null>(null)
  const station = active ? stations.find((s) => s.id === active) ?? null : null

  return (
    <div className="panel" style={{ padding: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'flex-end' }}>
        <div>
          <div style={{ color: 'var(--title)', fontWeight: 900, letterSpacing: 0.2, fontSize: 18 }}>
            DigiSteel Factory Floor
          </div>
          <div style={{ color: 'var(--muted)', marginTop: 4 }}>
            A factory map where each station maps to a real DigiSteel‑YOLO artifact.
          </div>
        </div>
        <div style={{ color: 'var(--muted)', fontFamily: 'var(--mono)', fontSize: 12 }}>{isNarrow ? 'TAP' : 'TAP A STATION'}</div>
      </div>

      {isNarrow ? (
        <div style={{ marginTop: 14, display: 'grid', gap: 10 }}>
          {stations.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActive(s.id)}
              style={{
                borderRadius: 14,
                border: '1px solid var(--stroke)',
                background: 'rgba(0,0,0,0.25)',
                color: 'var(--title)',
                textAlign: 'left',
                padding: 14,
                cursor: 'pointer',
              }}
            >
              <div style={{ fontWeight: 900, letterSpacing: 0.2 }}>{s.title}</div>
              <div style={{ color: 'var(--muted)', marginTop: 6, fontSize: 13 }}>{s.tagline}</div>
            </button>
          ))}
        </div>
      ) : (
        <div
          style={{
            marginTop: 14,
            display: 'grid',
            gridTemplateColumns: 'repeat(12, minmax(0, 1fr))',
            gridAutoRows: 54,
            gap: 10,
            position: 'relative',
            padding: 10,
            borderRadius: 14,
            border: '1px solid var(--stroke)',
            background: 'linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02))',
            overflow: 'hidden',
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: -80,
              background:
                'repeating-linear-gradient(90deg, rgba(255,255,255,0.03) 0, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 40px)',
              transform: 'rotate(-6deg)',
              pointerEvents: 'none',
            }}
          />
          {tiles.map((t) => {
            const s = stations.find((x) => x.id === t.id)
            const glow = t.accent === 'cyan' ? 'rgba(68,240,255,0.12)' : 'rgba(255,176,32,0.12)'
            const stroke = t.accent === 'cyan' ? 'rgba(68,240,255,0.22)' : 'rgba(255,176,32,0.22)'
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActive(t.id)}
                style={{
                  gridColumn: `${t.x + 1} / span ${t.w}`,
                  gridRow: `${t.y + 1} / span ${t.h}`,
                  borderRadius: 14,
                  border: `1px solid ${stroke}`,
                  background: `radial-gradient(600px 180px at 20% 20%, ${glow}, transparent 55%), rgba(0,0,0,0.25)`,
                  color: 'var(--title)',
                  textAlign: 'left',
                  padding: 14,
                  cursor: 'pointer',
                  position: 'relative',
                  zIndex: 1,
                }}
              >
                <div style={{ fontWeight: 900, letterSpacing: 0.2 }}>{s?.title ?? t.id}</div>
                <div style={{ color: 'var(--muted)', marginTop: 6, fontSize: 13 }}>{s?.tagline ?? ''}</div>
                <div
                  style={{
                    position: 'absolute',
                    right: 12,
                    bottom: 12,
                    fontFamily: 'var(--mono)',
                    fontSize: 11,
                    color: 'var(--muted)',
                  }}
                >
                  OPEN
                </div>
              </button>
            )
          })}
        </div>
      )}

      {station ? (
        <div style={{ marginTop: 14 }}>
          <StationPanel station={station} onClose={() => setActive(null)} />
        </div>
      ) : null}
    </div>
  )
}

