import { useEffect, useState } from 'react'
import type { RouteId } from './routes'
import { Topbar } from '../components/Topbar'
import { FactoryMap } from '../components/FactoryMap'
import { Manual } from '../components/Manual'
import { About } from '../components/About'

const getRouteFromHash = (hash: string): RouteId => {
  if (hash.startsWith('#/manual')) return 'manual'
  if (hash.startsWith('#/about')) return 'about'
  return 'factory'
}

export default function App() {
  const [route, setRoute] = useState<RouteId>(() => getRouteFromHash(window.location.hash || '#/'))

  useEffect(() => {
    const onChange = () => setRoute(getRouteFromHash(window.location.hash || '#/'))
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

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

