export type RouteId = 'factory' | 'manual' | 'about'

export const routes: Array<{ id: RouteId; label: string; path: string }> = [
  { id: 'factory', label: 'Factory', path: '#/' },
  { id: 'manual', label: 'Manual', path: '#/manual' },
  { id: 'about', label: 'About', path: '#/about' },
]

