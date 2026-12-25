import { useCallback, useEffect, useMemo, useState } from 'react'
import { AppShell } from './components/AppShell'
import { BoardExplorerSection } from './components/BoardExplorerSection'
import { CardAnatomySection } from './components/CardAnatomySection'
import { GlossaryFaqSection } from './components/GlossaryFaqSection'
import { IntrigueAndLeadersSection } from './components/IntrigueAndLeadersSection'
import { OverviewSection } from './components/OverviewSection'
import { PhasesAndCombatSection } from './components/PhasesAndCombatSection'
import { SimulatedRoundView } from './components/SimulatedRoundView'
import { AVAILABLE_EXPANSIONS, BASE_EDITION } from './data/registry'
import { resolveGuideData } from './data/resolveGuideData'
import type { ConsultModuleId, ExpansionId } from './data/types'
import {
  clearRoundProgress,
  loadRoundProgress,
  saveRoundProgress,
} from './engine/roundProgress'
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

  const [roundProgress, setRoundProgress] = useState(() => loadRoundProgress(maxStepIndex))

  const [route, setRoute] = useState<AppRoute>(() =>
    parseHashRoute(typeof window !== 'undefined' ? window.location.hash : '', maxStepIndex),
  )

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute(window.location.hash, maxStepIndex)
      setRoute(next)
      if (next.mode === 'rodada') {
        setRoundProgress((prev) => {
          const updated = { ...prev, stepIndex: next.stepIndex }
          saveRoundProgress(updated)
          return updated
        })
      }
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [maxStepIndex])

  const navigate = useCallback(
    (nextRoute: AppRoute) => {
      const resolvedRoute: AppRoute =
        nextRoute.mode === 'rodada' && route.mode !== 'rodada' && nextRoute.stepIndex === 0
          ? { mode: 'rodada', stepIndex: roundProgress.stepIndex }
          : nextRoute

      setRoute(resolvedRoute)
      if (resolvedRoute.mode === 'rodada') {
        setRoundProgress((prev) => {
          const updated = { ...prev, stepIndex: resolvedRoute.stepIndex }
          saveRoundProgress(updated)
          return updated
        })
      }

      const nextHash = buildHashRoute(resolvedRoute)
      if (typeof window !== 'undefined' && window.location.hash !== nextHash) {
        window.location.hash = nextHash
      }
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'auto' })
      }
    },
    [route.mode, roundProgress.stepIndex],
  )

  const openConsultModule = useCallback(
    (module: ConsultModuleId) => {
      navigate({ mode: 'consulta', module })
    },
    [navigate],
  )

  const startSimulatedRound = useCallback(() => {
    navigate({ mode: 'rodada', stepIndex: roundProgress.stepIndex })
  }, [navigate, roundProgress.stepIndex])

  const handleRoundStepChange = useCallback((nextStepIndex: number) => {
    const clamped = Math.min(Math.max(0, nextStepIndex), maxStepIndex)
    const nextRoute: AppRoute = { mode: 'rodada', stepIndex: clamped }
    setRoute(nextRoute)
    setRoundProgress((prev) => {
      const updated = { ...prev, stepIndex: clamped }
      saveRoundProgress(updated)
      return updated
    })
    const nextHash = buildHashRoute(nextRoute)
    if (typeof window !== 'undefined' && window.location.hash !== nextHash) {
      window.location.hash = nextHash
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [maxStepIndex])

  const handleAnswerChallenge = useCallback((stepId: string, optionId: string) => {
    setRoundProgress((prev) => {
      const updated = {
        ...prev,
        answeredChallenges: {
          ...prev.answeredChallenges,
          [stepId]: optionId,
        },
      }
      saveRoundProgress(updated)
      return updated
    })
  }, [])

  const handleResetRound = useCallback(() => {
    clearRoundProgress()
    setRoundProgress({ stepIndex: 0, answeredChallenges: {} })
    const resetRoute: AppRoute = { mode: 'rodada', stepIndex: 0 }
    setRoute(resetRoute)
    const nextHash = buildHashRoute(resetRoute)
    if (typeof window !== 'undefined' && window.location.hash !== nextHash) {
      window.location.hash = nextHash
    }
  }, [])

  const toggleExpansion = useCallback((expansionId: ExpansionId) => {
    setActiveExpansionIds((prev) =>
      prev.includes(expansionId) ? prev.filter((id) => id !== expansionId) : [...prev, expansionId],
    )
  }, [])

  const renderContent = () => {
    if (route.mode === 'rodada') {
      return (
        <SimulatedRoundView
          steps={data.simulatedRound}
          stepIndex={route.stepIndex}
          answeredChallenges={roundProgress.answeredChallenges}
          onStepChange={handleRoundStepChange}
          onAnswerChallenge={handleAnswerChallenge}
          onOpenConsultModule={openConsultModule}
          onReset={handleResetRound}
        />
      )
    }

    switch (route.module) {
      case 'inicio':
        return (
          <OverviewSection
            data={data.overview}
            onStartSimulatedRound={startSimulatedRound}
            onOpenModule={openConsultModule}
          />
        )
      case 'cartas':
        return <CardAnatomySection data={data.cardAnatomy} />
      case 'tabuleiro':
        return (
          <BoardExplorerSection
            regions={data.boardRegions}
            spaces={data.boardSpaces}
            factions={data.factions}
            boardImage={data.boardImage}
            allianceTokensImage={data.allianceTokensImage}
          />
        )
      case 'fases':
        return (
          <PhasesAndCombatSection
            phases={data.phases}
            tiebreakers={data.tiebreakers}
            unitTypes={data.combatUnitTypes}
            presets={data.combatPresets}
            onStartSimulatedRound={startSimulatedRound}
          />
        )
      case 'intriga-lideres':
        return (
          <IntrigueAndLeadersSection
            intrigueImage={data.intrigueImage}
            intrigueTypes={data.intrigueTypes}
            leaders={data.leaders}
            strategyTips={data.strategyTips}
          />
        )
      case 'glossario':
        return <GlossaryFaqSection items={data.glossaryFaq} />
    }
  }

  return (
    <AppShell
      route={route}
      onNavigate={navigate}
      activeExpansionIds={activeExpansionIds}
      availableExpansions={AVAILABLE_EXPANSIONS}
      onToggleExpansion={toggleExpansion}
    >
      {renderContent()}
    </AppShell>
  )
}
