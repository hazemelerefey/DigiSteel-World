# DigiSteel World — Factory Skin Spec (AI-Executable)

This document is a practical, execution-ready spec for building **DigiSteel World**: a DigiSteel-specific, steel-factory themed experience that represents the **DigiSteel-YOLO** model as a living production line (not a generic factory skin).

## 0) North Star

Build a public, mobile-friendly **Factory World** (GitHub Pages) where a visitor immediately understands:

- This is about **steel surface defect detection**.
- The “product” is a **YOLO detector**.
- The key innovations are **A2 GhostConv weight-sharing** and **A3 Inner‑WIoU**.
- The project is serious because it proves itself with:
  - **multi-dataset validation** (NEU-DET + GC10-DET)
  - **quantitative robustness** (4×3 sweep)
  - **edge readiness** (ONNX export / CPU runtime)

## 1) The Meaning of “Factory Skin” (Clarified)

“Factory skin” here means the factory is not decorative. Every machine is a **true metaphor** for the model pipeline and project artifacts:

- **Steel strip / coil → imaging line → detection → QA gates → export dock**
- The world is effectively a **navigable diagram** of DigiSteel‑YOLO.

## 2) Key Constraints

- Must be viewable on Android via **public HTTPS** (GitHub Pages).
- Must not require private tokens or secrets to run.
- Must be fast enough on mid-range phones (60 fps target on desktop; graceful downgrade on mobile).
- Must link back to the main code repo: **DigiSteel-YOLO** (source of truth).

## 3) Experience Architecture (Visitor Journey)

### 3.1 First 10 seconds (Hook)

Visitor lands on a dark factory floor:

- A steel strip moves on a conveyor.
- A scan head passes over the strip.
- Defects “spark” or glow briefly.
- A HUD shows: “DigiSteel‑YOLO — Real‑Time Steel Defect Detection”.
- Primary CTA: **Enter Factory Tour**

### 3.2 Guided Tour (Default)

The tour is the core experience. It should stop at stations:

1) **Input & Datasets** (NEU-DET / GC10-DET)
2) **Backbone Innovation** (A2 GhostConv)
3) **Loss Innovation** (A3 Inner‑WIoU)
4) **Robustness Lab** (4×3 perturbations)
5) **Edge Export Dock** (ONNX)
6) **Docs / Manual** (Wiki pages + links)

Each station:

- Has a short cinematic explanation
- Has “Open the code” links (to DigiSteel-YOLO)
- Has “Open the manual” links (to wiki/docs)

## 4) Factory Map (DigiSteel-Specific Stations)

### Station A — Steel Coil & Imaging Line (Domain)

What it represents:

- Real steel surface images
- Line-scan inspection concept

UI panel content:

- Why steel defects matter (industrial QC)
- Datasets: NEU-DET & GC10-DET differences

### Station B — Detector Assembly Line (YOLO)

What it represents:

- The YOLO pipeline (backbone/neck/head)
- “Detection gate” with boxes appearing

Panel content:

- YOLO at a high level
- “Baseline vs DigiSteel” comparison (visual)

### Station C — A2 GhostConv Weight‑Sharing Forge

What it represents:

- A “forge press” that stamps feature maps
- One shared die = reused weights across P3/P4/P5

Panel content:

- What GhostConv is
- What weight-sharing changes
- Parameter reduction story (25–35%)

### Station D — A3 Inner‑WIoU Calibration Chamber

What it represents:

- A calibration rig adjusting bounding boxes
- Inner‑IoU as “inner clamp”, WIoU as “dynamic focusing”

Panel content:

- Loss formula
- λ slider (conceptual)
- “hard samples get more focus” concept

### Station E — Robustness QA Lab (4×3 Sweep)

What it represents:

- Quality inspection tests
- Perturbations as “industrial conditions”:
  - blur (vibration / focus)
  - noise (sensor noise)
  - brightness (lighting drift)
  - jpeg (compression / transmission)

Panel content:

- The 4×3 grid
- Metrics outcome (mock now, real later)

### Station F — Export Dock (Edge Deployment)

What it represents:

- Packing the model for shipment (ONNX)
- “Stamp: CPU verified”

Panel content:

- What ONNX is
- Why CPU verification matters

### Station G — Factory Manual (Docs)

What it represents:

- All documentation as a “manual”

Panel content:

- Links to DigiSteel-YOLO wiki and docs
- Search + navigation

## 5) Visual Language (Non-Generic)

### 5.1 Materials

- Graphite + steel plate + subtle grime
- Hazard strip accents only where meaningful (warnings / QC)
- “Cold cyan” = interaction focus, scanning light, data glow
- “Molten amber” = action/CTA, sparks, heat/forge moments

### 5.2 Typography

Use a “technical-industrial” display face and a highly readable body face.

Rules:

- No neon‑cyberpunk. This is steel industry, not sci-fi.
- No template hero gradients.

### 5.3 Motion Principles

Motion must convey state:

- scan head passes → detection appears
- forge press hits → Ghost features appear
- calibration clamps → box alignment improves
- QA lab toggles → robustness grid shifts

Respect `prefers-reduced-motion` by switching to:

- static scene + panel-based navigation

## 6) Information Architecture (Pages)

Minimum pages for v1:

- `/` Factory World
- `/manual` (markdown docs viewer)
- `/about` team, supervisor, citations

Everything else is accessible through stations in the 3D world (or 2.5D fallback).

## 7) Tech & Delivery (GitHub Pages)

### 7.1 Recommended Stack

- Vite + React + TypeScript
- three.js + react-three-fiber (3D)
- lightweight markdown rendering for docs/manual

### 7.2 GitHub Pages Publishing

Goal:

- Build to static assets and deploy to GitHub Pages automatically.

Required deliverables:

- GitHub Actions workflow: build + deploy
- Public URL shared in README

## 8) “AI-Executable” Task Breakdown

### Phase 0 — Repo Setup (DigiSteel-World)

- [ ] Add basic README: what DigiSteel World is + link to DigiSteel-YOLO
- [ ] Add `/factory skin plan/` (this spec + future updates)
- [ ] Add `/site/` (the Factory World web app)
- [ ] Add GitHub Pages deployment workflow

### Phase 1 — MVP Factory World (2.5D)

Goal: ship fast with a strong factory vibe even before heavy 3D work.

- [ ] Build “Factory Map” UI: clickable stations, animated panels
- [ ] Implement the 7 stations as sections/cards with motion
- [ ] Implement “Manual” page: render markdown docs
- [ ] Publish to GitHub Pages

Acceptance criteria:

- Android opens the site smoothly
- Stations clearly map to DigiSteel concepts
- Links to DigiSteel-YOLO work

### Phase 2 — True 3D Factory (Hero)

- [ ] Add 3D factory scene with simple procedural geometry (avoid heavy assets)
- [ ] Add scan head animation and conveyor motion
- [ ] Add hotspots for each station
- [ ] Add guided camera tour path

Acceptance criteria:

- The world feels like a steel inspection line
- Navigation is clear and reversible

### Phase 3 — Data Integration (Optional / Later)

- [ ] Pull real metrics from DigiSteel-YOLO releases or generated JSON artifacts
- [ ] Replace mock robustness grid with real results

## 9) 50 High-Impact Ideas (DigiSteel-Specific)

Use this as an idea bank; implement in priority order.

### Pipeline & Metaphors

1) Conveyor belt “steel strip” background that never stops
2) Scan-head spotlight sweeps across the strip as you scroll
3) Defect types appear as subtle etched icons on steel
4) “Detection gate” that shows bounding boxes locking in
5) NMS as a stamping press that removes duplicate boxes
6) Anchor-free head explained as a “gridless sensor array”
7) Confidence score shown as LED intensity

### A2 GhostConv Station

8) “Primary features” vs “ghost features” split visualization
9) Weight-sharing shown as one die used on three lines
10) Param counter that ticks down when A2 enabled
11) A2 toggle (baseline vs A2) changes the factory machine size
12) P3/P4/P5 pipeline tubes labeled and animated
13) “Shared weights” lock icon that remains lit across stages

### A3 Inner‑WIoU Station

14) Inner-box clamp overlay: inner rectangle appears inside the bbox
15) WIoU focusing as a “difficulty dial” that boosts hard samples
16) λ slider that changes blend visualization
17) “Hard sample” cases displayed as warning cards
18) Loss curve as an oscilloscope display
19) A3 enabled makes calibration chamber stabilize faster

### Robustness QA Lab

20) 4×3 grid as a control-room panel with toggles
21) Blur shown as vibration on the conveyor
22) Noise shown as sensor static overlay
23) Brightness drift as lighting flicker
24) JPEG as transmission glitches
25) “Robustness badge” earned if curves degrade slowly
26) Tooltips explain each perturbation as industrial condition

### Datasets & Steel Context

27) NEU-DET vs GC10-DET comparison cards with dimensions + classes
28) Dataset provenance “shipping labels”
29) Steel defect taxonomy wall poster (icons)
30) Sample gallery that looks like inspection snapshots
31) “Factory shift” mode: day/night lighting changes

### Edge Export Dock

32) ONNX export as packaging crate animation
33) CPU verification stamp (green) after export
34) Runtime diagram: PyTorch → ONNX → ONNXRuntime
35) “Edge-ready” checklist panel

### Documentation & Navigation

36) Manual page as “operator handbook” with tabs
37) Search that feels like terminal command palette
38) Deep links from stations to specific code files in DigiSteel-YOLO
39) “On this page” TOC as a side gauge panel
40) Breadcrumbs as factory floor signs

### Brand & Polish

41) Badge set styled like industrial certifications
42) Intro copy written as a product spec sheet
43) Sound toggle (default off) with subtle machine ambience
44) Micro-interactions: buttons feel like physical toggles
45) Loading state as “powering systems” sequence

### Story & Credibility

46) “Gap coverage” dashboard: 5 gaps → checkmarks (Gap 1–5)
47) Competitive comparison station (P03/P05/P09/P10) as scoreboard
48) “Audit trail” panel explaining no‑guessing protocol
49) “Release train” timeline showing milestones week 1/4/8/12
50) Credits station: team + supervisor with a factory plaque style

## 10) Definition of Done (DigiSteel World)

The DigiSteel World repo is “done” for v1 when:

- A public GitHub Pages URL exists and is linked in README
- The factory world clearly communicates DigiSteel‑YOLO domain + A2 + A3 + robustness + export
- Every station has:
  - explanation
  - docs link
  - code link back to DigiSteel‑YOLO

