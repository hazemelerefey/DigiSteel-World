export function About() {
  return (
    <div className="panel" style={{ padding: 18 }}>
      <div style={{ color: 'var(--title)', fontWeight: 900, fontSize: 18 }}>About DigiSteel World</div>
      <p style={{ color: 'var(--muted)', marginTop: 10 }}>
        DigiSteel World is a factory-skin presentation layer for DigiSteel‑YOLO (steel surface defect detection).
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
        <a className="linkPill" href="https://github.com/hazemelerefey/DigiSteel-YOLO" target="_blank" rel="noreferrer">
          Open DigiSteel‑YOLO
        </a>
        <a
          className="linkPill"
          href="https://github.com/hazemelerefey/DigiSteel-YOLO/blob/main/CODE_WIKI.md"
          target="_blank"
          rel="noreferrer"
        >
          Open Code Wiki
        </a>
      </div>
    </div>
  )
}

