import type { ConsultModuleId } from '../data/types'

export type AppRoute =
  | { mode: 'consulta'; module: ConsultModuleId }
  | { mode: 'rodada'; stepIndex: number }

export const CONSULT_MODULES: readonly { id: ConsultModuleId; label: string; shortLabel: string }[] =
  [
    { id: 'inicio', label: 'Início & 10 PV', shortLabel: 'Início' },
    { id: 'cartas', label: 'Anatomia da Carta', shortLabel: 'Cartas' },
    { id: 'tabuleiro', label: 'Tabuleiro & Facções', shortLabel: 'Tabuleiro' },
    { id: 'fases', label: '5 Fases & Combate', shortLabel: 'Fases' },
    { id: 'intriga-lideres', label: 'Intriga & Líderes', shortLabel: 'Líderes' },
    { id: 'glossario', label: 'Ícones & FAQ', shortLabel: 'Ícones/FAQ' },
  ]

const VALID_MODULE_IDS = new Set<string>(CONSULT_MODULES.map((m) => m.id))

export function parseHashRoute(hash: string, maxStepIndex: number): AppRoute {
  const cleaned = hash.replace(/^#\/?/, '').trim()
  if (!cleaned) {
    return { mode: 'consulta', module: 'inicio' }
  }

  const [section, param] = cleaned.split('/')

  if (section === 'rodada') {
    const parsedStep = Number.parseInt(param ?? '1', 10)
    const zeroBased = Number.isNaN(parsedStep) ? 0 : parsedStep - 1
    const clamped = Math.min(Math.max(0, zeroBased), Math.max(0, maxStepIndex))
    return { mode: 'rodada', stepIndex: clamped }
  }

  if (section === 'consulta' && param && VALID_MODULE_IDS.has(param)) {
    return { mode: 'consulta', module: param as ConsultModuleId }
  }

  return { mode: 'consulta', module: 'inicio' }
}

export function buildHashRoute(route: AppRoute): string {
  if (route.mode === 'rodada') {
    return `#/rodada/${route.stepIndex + 1}`
  }
  return `#/consulta/${route.module}`
}
