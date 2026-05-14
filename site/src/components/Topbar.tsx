import type { RouteId } from '../app/routes'
import { routes } from '../app/routes'

export function Topbar({ active }: { active: RouteId }) {
  return (
    <header className="topbar">
      <div className="brand">
        <div className="mark" aria-hidden="true" />
        <div style={{ minWidth: 0 }}>
          <div className="brandTitle">DigiSteel World</div>
          <div className="brandSub">Factory Skin (MVP)</div>
        </div>
      </div>
      <nav className="nav" aria-label="Primary navigation">
        {routes.map((r) => (
          <a key={r.id} className="linkPill" href={r.path} aria-current={active === r.id ? 'page' : undefined}>
            {r.label}
          </a>
        ))}
        <a className="linkPill" href="https://github.com/hazemelerefey/DigiSteel-YOLO" target="_blank" rel="noreferrer">
          DigiSteel‑YOLO
        </a>
      </nav>
    </header>
  )
}

