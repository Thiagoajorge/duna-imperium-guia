import { useCallback, useEffect, useMemo, useState } from 'react'
import { AppShell } from './components/AppShell'
import { AVAILABLE_EXPANSIONS, BASE_EDITION } from './data/registry'
import { resolveGuideData } from './data/resolveGuideData'
import type { ExpansionId } from './data/types'
import { buildHashRoute, parseHashRoute } from './engine/router'
import type { AppRoute } from './engine/router'

export default function App() {
  const [activeExpansionIds, setActiveExpansionIds] = useState<ExpansionId[]>([])

  const data = useMemo(() => {
    const selectedLayers = AVAILABLE_EXPANSIONS.filter((exp) =>
      activeExpansionIds.includes(exp.id),
    )
    return resolveGuideData(BASE_EDITION, selectedLayers)
  }, [activeExpansionIds])

  const maxStepIndex = Math.max(0, data.simulatedRound.length - 1)

  const [route, setRoute] = useState<AppRoute>(() =>
    parseHashRoute(typeof window !== 'undefined' ? window.location.hash : '', maxStepIndex),
  )

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute(window.location.hash, maxStepIndex))
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [maxStepIndex])

  const navigate = useCallback((nextRoute: AppRoute) => {
    setRoute(nextRoute)
    const nextHash = buildHashRoute(nextRoute)
    if (typeof window !== 'undefined' && window.location.hash !== nextHash) {
      window.location.hash = nextHash
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [])

  const toggleExpansion = useCallback((expansionId: ExpansionId) => {
    setActiveExpansionIds((prev) =>
      prev.includes(expansionId) ? prev.filter((id) => id !== expansionId) : [...prev, expansionId],
    )
  }, [])

  return (
    <AppShell
      route={route}
      onNavigate={navigate}
      activeExpansionIds={activeExpansionIds}
      availableExpansions={AVAILABLE_EXPANSIONS}
      onToggleExpansion={toggleExpansion}
    >
      <div className="surface-card">
        <h1>{data.overview.heroTitle}</h1>
        <p>{data.overview.heroSubtitle}</p>
      </div>
    </AppShell>
  )
}
