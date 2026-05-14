# DigiSteel World (Factory Skin MVP) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publish an Android-accessible HTTPS “DigiSteel World” MVP (2.5D factory map + manual/docs panels) to GitHub Pages.

**Architecture:** A Vite+React static site in `/site` that renders a DigiSteel-specific “factory map” (stations for YOLO pipeline, A2, A3, robustness, ONNX) and a docs/manual viewer. Deployed via GitHub Actions to GitHub Pages.

**Tech Stack:** Vite, React, TypeScript, marked (markdown rendering), GitHub Pages (actions/deploy-pages).

---

## 0) Repository Layout (Target State)

```
DigiSteel-World/
├── README.md
├── LICENSE
├── factory skin plan/
│   └── DIGISTEEL_WORLD_FACTORY_SKIN_SPEC.md
├── site/                             # Factory World web app (static)
│   ├── package.json
│   ├── vite.config.ts
│   ├── index.html
│   ├── public/
│   └── src/
│       ├── app/
│       │   ├── App.tsx
│       │   ├── routes.ts
│       │   └── stationData.ts
│       ├── components/
│       │   ├── FactoryMap.tsx
│       │   ├── StationPanel.tsx
│       │   ├── Manual.tsx
│       │   └── Topbar.tsx
│       ├── styles/
│       │   └── theme.css
│       └── main.tsx
└── .github/workflows/pages.yml        # build + deploy to Pages
```

---

## 1) Decisions Locked In

- Deploy preview via **GitHub Pages** (Android-compatible).
- MVP is **2.5D factory map** (not full 3D yet), but uses DigiSteel-YOLO metaphors.
- DigiSteel-World is a **presentation repo** that links back to DigiSteel-YOLO code/wiki.

Assumed Pages URL format:

- `https://hazemelerefey.github.io/DigiSteel-World/`

---

## 2) External Links (Hard-coded in MVP)

These URLs are embedded into the site as “Open Code / Open Manual” links:

- DigiSteel-YOLO repo: `https://github.com/hazemelerefey/DigiSteel-YOLO`
- DigiSteel-YOLO Code Wiki entry: `https://github.com/hazemelerefey/DigiSteel-YOLO/blob/main/CODE_WIKI.md`
- DigiSteel-YOLO wiki folder: `https://github.com/hazemelerefey/DigiSteel-YOLO/tree/main/wiki`
- A2 code: `https://github.com/hazemelerefey/DigiSteel-YOLO/blob/main/digisteel/modules/ghost_conv.py`
- A3 code: `https://github.com/hazemelerefey/DigiSteel-YOLO/blob/main/digisteel/modules/inner_wiou.py`

---

## 3) MVP UX Spec (What To Implement)

### 3.1 Pages

- `/` (Factory World): a “factory floor map” with 6–7 stations.
- `/manual` (Manual): markdown viewer for the main spec + pointers to DigiSteel-YOLO wiki.
- `/about` (About): short credits + link to DigiSteel-YOLO.

### 3.2 Stations (MVP)

Each station has:

- `title`
- `tagline` (one line)
- `whatItRepresents` (3 bullets)
- `primaryCTA` (open panel)
- `links`:
  - “Open code” (DigiSteel-YOLO links)
  - “Open manual/wiki”

Stations:

1) Steel Coil & Imaging Line (Domain + datasets)
2) Detector Assembly Line (YOLO pipeline)
3) A2 GhostConv Forge
4) A3 Inner‑WIoU Calibration Chamber
5) Robustness QA Lab (4×3)
6) Export Dock (ONNX)
7) Factory Manual (Docs)

### 3.3 Visual Style (MVP)

- Background: graphite + subtle noise texture (CSS only, no external images required).
- Palette: cold cyan for scan/data glow, molten amber for CTAs/highlights.
- Motion: low-cost CSS motion:
  - conveyor stripes moving subtly
  - scan line sweep
  - hover highlights
- Mobile: “single column map” (stations stacked), same station panel UX.

---

## 4) Task Breakdown

### Task 1: Initialize `/site` Vite project

**Files:**
- Create: `site/` (scaffolded by Vite)

- [ ] **Step 1: Scaffold**

Run:

```bash
cd /workspace/DigiSteel-World
npm create vite@latest site -- --template react-ts
cd site
npm install
```

Expected: `site/package.json` exists and `npm run dev` starts locally.

- [ ] **Step 2: Add markdown renderer dependency**

Run:

```bash
cd /workspace/DigiSteel-World/site
npm install marked
```

- [ ] **Step 3: Commit**

```bash
cd /workspace/DigiSteel-World
git add site
git commit -m "chore: scaffold DigiSteel World site"
```

### Task 2: Configure Vite base path for GitHub Pages

**Files:**
- Modify: `site/vite.config.ts`

- [ ] **Step 1: Update Vite config**

Set `base` to the repo name (required for Pages):

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/DigiSteel-World/',
  plugins: [react()],
})
```

- [ ] **Step 2: Commit**

```bash
cd /workspace/DigiSteel-World
git add site/vite.config.ts
git commit -m "chore: set Pages base path"
```

### Task 3: Implement MVP theme (factory skin, 2.5D)

**Files:**
- Create: `site/src/styles/theme.css`
- Modify: `site/src/main.tsx`

- [ ] **Step 1: Add theme CSS**

Create `site/src/styles/theme.css`:

```css
:root {
  --bg0: #070a0d;
  --bg1: #0b0f12;
  --panel: rgba(14, 18, 23, 0.86);
  --stroke: rgba(255, 255, 255, 0.08);
  --text: rgba(236, 241, 246, 0.88);
  --muted: rgba(236, 241, 246, 0.62);
  --title: rgba(248, 251, 255, 0.96);
  --amber: #ffb020;
  --cyan: #44f0ff;
  --danger: #ff4d4d;
  --mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New',
    monospace;

  color: var(--text);
  background:
    radial-gradient(1200px 700px at 20% 10%, rgba(68, 240, 255, 0.08), transparent 55%),
    radial-gradient(900px 520px at 70% 0%, rgba(255, 176, 32, 0.07), transparent 60%),
    linear-gradient(180deg, var(--bg0), var(--bg1));
  font-synthesis: none;
  text-rendering: geometricPrecision;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

html,
body {
  height: 100%;
}

body {
  margin: 0;
}

a {
  color: inherit;
  text-decoration: none;
}

.shell {
  min-height: 100svh;
  display: flex;
  flex-direction: column;
}

.topbar {
  position: sticky;
  top: 0;
  z-index: 5;
  backdrop-filter: blur(14px);
  background: linear-gradient(180deg, rgba(7, 10, 13, 0.9), rgba(7, 10, 13, 0.55));
  border-bottom: 1px solid var(--stroke);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 18px;
}

.brand {
  display: flex;
  gap: 12px;
  align-items: center;
}

.mark {
  width: 18px;
  height: 18px;
  border-radius: 4px;
  background:
    radial-gradient(12px 12px at 30% 30%, rgba(68, 240, 255, 0.7), transparent 55%),
    radial-gradient(14px 14px at 70% 70%, rgba(255, 176, 32, 0.7), transparent 55%),
    linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0));
  box-shadow:
    rgba(68, 240, 255, 0.15) 0 0 0 1px inset,
    rgba(255, 176, 32, 0.12) 0 0 0 1px,
    rgba(0, 0, 0, 0.5) 0 10px 20px;
}

.brandTitle {
  font-weight: 700;
  letter-spacing: 0.5px;
  color: var(--title);
}

.brandSub {
  font-size: 12px;
  letter-spacing: 0.3px;
  color: var(--muted);
}

.linkPill {
  font-size: 13px;
  letter-spacing: 0.3px;
  padding: 8px 10px;
  border: 1px solid var(--stroke);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.03);
}

.linkPill:hover {
  border-color: rgba(68, 240, 255, 0.28);
  box-shadow: rgba(68, 240, 255, 0.12) 0 0 0 1px inset;
}

.frame {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  padding: 14px;
  gap: 14px;
}

.panel {
  border: 1px solid var(--stroke);
  border-radius: 16px;
  background: var(--panel);
  box-shadow: rgba(0, 0, 0, 0.45) 0 18px 40px;
}
```

- [ ] **Step 2: Wire theme CSS**

Modify `site/src/main.tsx`:

```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/theme.css'
import App from './app/App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

- [ ] **Step 3: Commit**

```bash
cd /workspace/DigiSteel-World
git add site/src/main.tsx site/src/styles/theme.css
git commit -m "feat: add factory skin theme"
```

### Task 4: Add routes + station data (2.5D factory map)

**Files:**
- Create: `site/src/app/routes.ts`
- Create: `site/src/app/stationData.ts`
- Create: `site/src/components/Topbar.tsx`
- Create: `site/src/components/FactoryMap.tsx`
- Create: `site/src/components/StationPanel.tsx`
- Create: `site/src/app/App.tsx`

- [ ] **Step 1: Create routes**

`site/src/app/routes.ts`:

```ts
export type RouteId = 'factory' | 'manual' | 'about'

export const routes: Array<{ id: RouteId; label: string; path: string }> = [
  { id: 'factory', label: 'Factory', path: '#/' },
  { id: 'manual', label: 'Manual', path: '#/manual' },
  { id: 'about', label: 'About', path: '#/about' },
]
```

- [ ] **Step 2: Create station data**

`site/src/app/stationData.ts`:

```ts
export type StationId = 'domain' | 'yolo' | 'a2' | 'a3' | 'robustness' | 'export' | 'manual'

export type StationLink = { label: string; href: string }

export type Station = {
  id: StationId
  title: string
  tagline: string
  what: string[]
  links: StationLink[]
}

export const stations: Station[] = [
  {
    id: 'domain',
    title: 'Steel Coil & Imaging Line',
    tagline: 'Where surface defects become data.',
    what: ['NEU-DET + GC10-DET', 'Steel surface defect taxonomy', 'Inspection-line constraints'],
    links: [
      { label: 'Open DigiSteel-YOLO', href: 'https://github.com/hazemelerefey/DigiSteel-YOLO' },
      { label: 'Open Wiki', href: 'https://github.com/hazemelerefey/DigiSteel-YOLO/tree/main/wiki' },
    ],
  },
  {
    id: 'yolo',
    title: 'Detector Assembly Line (YOLO)',
    tagline: 'Backbone → Neck → Head → Boxes.',
    what: ['Real-time detection pipeline', 'Baseline vs DigiSteel variant', 'Confidence & NMS'],
    links: [{ label: 'Open README', href: 'https://github.com/hazemelerefey/DigiSteel-YOLO' }],
  },
  {
    id: 'a2',
    title: 'A2 GhostConv Forge',
    tagline: 'Cheaper features + weight sharing across P3/P4/P5.',
    what: ['GhostModule primary + cheap ops', 'Weight sharing as one die reused', 'Param reduction story'],
    links: [
      { label: 'Open A2 code', href: 'https://github.com/hazemelerefey/DigiSteel-YOLO/blob/main/digisteel/modules/ghost_conv.py' },
      { label: 'Open Code Wiki', href: 'https://github.com/hazemelerefey/DigiSteel-YOLO/blob/main/CODE_WIKI.md' },
    ],
  },
  {
    id: 'a3',
    title: 'A3 Inner‑WIoU Calibration Chamber',
    tagline: 'Inner-IoU clamp + WIoU v3 focusing.',
    what: ['Composite regression loss', 'λ blend knob', 'Hard samples get more focus'],
    links: [
      { label: 'Open A3 code', href: 'https://github.com/hazemelerefey/DigiSteel-YOLO/blob/main/digisteel/modules/inner_wiou.py' },
      { label: 'Open Code Wiki', href: 'https://github.com/hazemelerefey/DigiSteel-YOLO/blob/main/CODE_WIKI.md' },
    ],
  },
  {
    id: 'robustness',
    title: 'Robustness QA Lab',
    tagline: '4 perturbations × 3 levels = quantitative reliability.',
    what: ['Blur, Noise, Brightness, JPEG', 'Industrial condition simulation', 'Metrics grid (mock now, real later)'],
    links: [{ label: 'Open Wiki', href: 'https://github.com/hazemelerefey/DigiSteel-YOLO/tree/main/wiki' }],
  },
  {
    id: 'export',
    title: 'Export Dock (ONNX)',
    tagline: 'Pack the model for edge-ready shipment.',
    what: ['ONNX export', 'CPU verification', 'Deployment-ready artifacts'],
    links: [{ label: 'Open DigiSteel-YOLO', href: 'https://github.com/hazemelerefey/DigiSteel-YOLO' }],
  },
  {
    id: 'manual',
    title: 'Factory Manual',
    tagline: 'The operator handbook for DigiSteel World.',
    what: ['This spec', 'Links to code manual in DigiSteel-YOLO', 'Roadmap to 3D'],
    links: [
      { label: 'Open spec (GitHub)', href: 'https://github.com/hazemelerefey/DigiSteel-World' },
      { label: 'Open DigiSteel-YOLO Wiki', href: 'https://github.com/hazemelerefey/DigiSteel-YOLO/tree/main/wiki' },
    ],
  },
]
```

- [ ] **Step 3: Create topbar**

`site/src/components/Topbar.tsx`:

```tsx
import { routes } from '../app/routes'

export function Topbar({ active }: { active: string }) {
  return (
    <header className="topbar">
      <div className="brand">
        <div className="mark" aria-hidden="true" />
        <div>
          <div className="brandTitle">DigiSteel World</div>
          <div className="brandSub">Factory Skin (MVP)</div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        {routes.map((r) => (
          <a key={r.id} className="linkPill" href={r.path} aria-current={active === r.id ? 'page' : undefined}>
            {r.label}
          </a>
        ))}
        <a className="linkPill" href="https://github.com/hazemelerefey/DigiSteel-YOLO" target="_blank" rel="noreferrer">
          DigiSteel‑YOLO
        </a>
      </div>
    </header>
  )
}
```

- [ ] **Step 4: Create station panel**

`site/src/components/StationPanel.tsx`:

```tsx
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
        <div>
          <div style={{ color: 'var(--title)', fontWeight: 800, letterSpacing: 0.2 }}>{station.title}</div>
          <div style={{ color: 'var(--muted)', marginTop: 4 }}>{station.tagline}</div>
        </div>
        <button
          onClick={onClose}
          style={{
            background: 'rgba(255,255,255,0.04)',
            color: 'var(--text)',
            border: '1px solid var(--stroke)',
            borderRadius: 10,
            padding: '8px 10px',
            cursor: 'pointer',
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
          <a key={l.href} className="linkPill" href={l.href} target="_blank" rel="noreferrer">
            {l.label}
          </a>
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 5: Create factory map**

`site/src/components/FactoryMap.tsx`:

```tsx
import { useMemo, useState } from 'react'
import { stations, type StationId } from '../app/stationData'
import { StationPanel } from './StationPanel'

type Tile = { id: StationId; x: number; y: number; w: number; h: number; accent: 'cyan' | 'amber' }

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
            A DigiSteel‑YOLO factory where each station maps to the real model pipeline.
          </div>
        </div>
        <div style={{ color: 'var(--muted)', fontFamily: 'var(--mono)', fontSize: 12 }}>
          TAP A STATION
        </div>
      </div>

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
          background:
            'linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02))',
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
          const glow =
            t.accent === 'cyan'
              ? 'rgba(68,240,255,0.12)'
              : 'rgba(255,176,32,0.12)'
          const stroke =
            t.accent === 'cyan'
              ? 'rgba(68,240,255,0.22)'
              : 'rgba(255,176,32,0.22)'
          return (
            <button
              key={t.id}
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

      {station ? (
        <div style={{ marginTop: 14 }}>
          <StationPanel station={station} onClose={() => setActive(null)} />
        </div>
      ) : null}
    </div>
  )
}
```

- [ ] **Step 6: Create App**

`site/src/app/App.tsx`:

```tsx
import { Topbar } from '../components/Topbar'
import { FactoryMap } from '../components/FactoryMap'
import { Manual } from '../components/Manual'
import { About } from '../components/About'

const getRoute = () => {
  const h = window.location.hash || '#/'
  if (h.startsWith('#/manual')) return 'manual'
  if (h.startsWith('#/about')) return 'about'
  return 'factory'
}

export default function App() {
  const route = getRoute()
  return (
    <div className="shell">
      <Topbar active={route} />
      <main className="frame">
        {route === 'factory' ? <FactoryMap /> : null}
        {route === 'manual' ? <Manual /> : null}
        {route === 'about' ? <About /> : null}
      </main>
    </div>
  )
}
```

- [ ] **Step 7: Add Manual + About components**

Create `site/src/components/Manual.tsx`:

```tsx
import { marked } from 'marked'
import { useMemo } from 'react'

const specMd = `# DigiSteel World Manual (MVP)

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
  const html = useMemo(() => marked.parse(specMd), [])
  return (
    <div className="panel" style={{ padding: 18 }}>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  )
}
```

Create `site/src/components/About.tsx`:

```tsx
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
        <a className="linkPill" href="https://github.com/hazemelerefey/DigiSteel-YOLO/blob/main/CODE_WIKI.md" target="_blank" rel="noreferrer">
          Open Code Wiki
        </a>
      </div>
    </div>
  )
}
```

- [ ] **Step 8: Commit**

```bash
cd /workspace/DigiSteel-World
git add site/src/app site/src/components
git commit -m "feat: add 2.5D factory map MVP"
```

### Task 5: Update DigiSteel-World README with Pages link + project meaning

**Files:**
- Modify: `README.md`

- [ ] **Step 1: Replace README**

```md
# DigiSteel World

Factory-skin presentation repo for **DigiSteel‑YOLO** (steel surface defect detection with lightweight YOLO).

- DigiSteel‑YOLO (source of truth): https://github.com/hazemelerefey/DigiSteel-YOLO
- Factory Skin Spec: ./factory skin plan/DIGISTEEL_WORLD_FACTORY_SKIN_SPEC.md

## Live Factory (GitHub Pages)

https://hazemelerefey.github.io/DigiSteel-World/

## What You See Inside

- Steel Coil & Imaging Line (domain + datasets)
- Detector Assembly Line (YOLO)
- A2 GhostConv Forge (weight sharing)
- A3 Inner‑WIoU Calibration Chamber
- Robustness QA Lab (4×3)
- Export Dock (ONNX)
```

- [ ] **Step 2: Commit**

```bash
cd /workspace/DigiSteel-World
git add README.md
git commit -m "docs: update README for Factory World"
```

### Task 6: Add GitHub Pages workflow

**Files:**
- Create: `.github/workflows/pages.yml`

- [ ] **Step 1: Create workflow**

`.github/workflows/pages.yml`:

```yml
name: Deploy GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
          cache-dependency-path: site/package-lock.json
      - name: Install
        working-directory: site
        run: npm ci
      - name: Build
        working-directory: site
        run: npm run build
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: site/dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

- [ ] **Step 2: Commit**

```bash
cd /workspace/DigiSteel-World
git add .github/workflows/pages.yml
git commit -m "ci: deploy site to GitHub Pages"
```

### Task 7: Verify build locally + push

- [ ] **Step 1: Local build**

```bash
cd /workspace/DigiSteel-World/site
npm run build
```

Expected: `site/dist/` created successfully.

- [ ] **Step 2: Push all changes**

```bash
cd /workspace/DigiSteel-World
git push origin main
```

- [ ] **Step 3: Enable GitHub Pages in repo settings**

Repo Settings → Pages:

- Source: GitHub Actions

Expected: A Pages URL appears and the workflow run succeeds.

---

## 5) Self-Review Checklist (Plan Quality)

- Spec coverage: MVP ships Factory map + Manual + About + Pages deployment.
- Placeholder scan: no TODO/TBD required at execution time.
- Android-compatible: Pages URL is public HTTPS and uses correct Vite base.

---

## 6) Execution Choice

Plan complete and saved to `docs/superpowers/plans/2026-05-14-digisteel-world-factory-world.md`. Two execution options:

1) Subagent-Driven (recommended) — dispatch a fresh subagent per task, review between tasks
2) Inline Execution — execute tasks in this session with checkpoints

Which approach?

