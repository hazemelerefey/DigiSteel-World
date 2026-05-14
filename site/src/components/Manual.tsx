import { marked } from 'marked'
import { useEffect, useMemo, useState } from 'react'

const fallback = `# DigiSteel World Manual (MVP)

This is the presentation repo. Source-of-truth code lives in DigiSteel-YOLO.

- DigiSteel-YOLO: https://github.com/hazemelerefey/DigiSteel-YOLO
- Code Wiki: https://github.com/hazemelerefey/DigiSteel-YOLO/blob/main/CODE_WIKI.md
- Wiki folder: https://github.com/hazemelerefey/DigiSteel-YOLO/tree/main/wiki

The “Factory Floor” stations map to:

- A2 GhostConv Forge → GhostConv + weight sharing
- A3 Calibration Chamber → Inner‑WIoU
- Robustness QA Lab → 4×3 perturbation sweep
- Export Dock → ONNX export
`

export function Manual() {
  const [md, setMd] = useState<string>(fallback)
  const [loadError, setLoadError] = useState(false)

  useEffect(() => {
    const url = `${import.meta.env.BASE_URL}spec.md`
    fetch(url)
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status)))))
      .then((t) => {
        setMd(t)
        setLoadError(false)
      })
      .catch(() => {
        setLoadError(true)
      })
  }, [])

  const html = useMemo(() => marked.parse(md), [md])

  return (
    <div className="panel" style={{ padding: 18 }}>
      {loadError ? (
        <div style={{ color: 'var(--muted)', marginBottom: 10 }}>
          Using fallback manual because spec.md was not found.
        </div>
      ) : null}
      <div className="md" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  )
}

