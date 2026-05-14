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
    links: [{ label: 'Open DigiSteel-YOLO', href: 'https://github.com/hazemelerefey/DigiSteel-YOLO' }],
  },
  {
    id: 'a2',
    title: 'A2 GhostConv Forge',
    tagline: 'Cheaper features + weight sharing across P3/P4/P5.',
    what: ['GhostModule primary + cheap ops', 'Weight sharing as one die reused', 'Param reduction story'],
    links: [
      {
        label: 'Open A2 code',
        href: 'https://github.com/hazemelerefey/DigiSteel-YOLO/blob/main/digisteel/modules/ghost_conv.py',
      },
      {
        label: 'Open Code Wiki',
        href: 'https://github.com/hazemelerefey/DigiSteel-YOLO/blob/main/CODE_WIKI.md',
      },
    ],
  },
  {
    id: 'a3',
    title: 'A3 Inner‑WIoU Calibration Chamber',
    tagline: 'Inner-IoU clamp + WIoU v3 focusing.',
    what: ['Composite regression loss', 'λ blend knob', 'Hard samples get more focus'],
    links: [
      {
        label: 'Open A3 code',
        href: 'https://github.com/hazemelerefey/DigiSteel-YOLO/blob/main/digisteel/modules/inner_wiou.py',
      },
      {
        label: 'Open Code Wiki',
        href: 'https://github.com/hazemelerefey/DigiSteel-YOLO/blob/main/CODE_WIKI.md',
      },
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
      { label: 'Open Spec (GitHub)', href: 'https://github.com/hazemelerefey/DigiSteel-World' },
      { label: 'Open DigiSteel-YOLO Wiki', href: 'https://github.com/hazemelerefey/DigiSteel-YOLO/tree/main/wiki' },
    ],
  },
]

