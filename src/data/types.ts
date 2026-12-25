export type EditionId = 'base'
export type ExpansionId = string
export type SourceId = EditionId | ExpansionId

export type ConsultModuleId =
  | 'inicio'
  | 'cartas'
  | 'tabuleiro'
  | 'fases'
  | 'intriga-lideres'
  | 'glossario'

export type AgentIconId =
  | 'imperador'
  | 'guilda'
  | 'bene-gesserit'
  | 'fremen'
  | 'landsraad'
  | 'cidade'
  | 'especiaria'

export type BoardRegionId =
  | 'imperador'
  | 'guilda'
  | 'bene-gesserit'
  | 'fremen'
  | 'landsraad'
  | 'choam'
  | 'cidades'
  | 'deserto'

export interface StartingCardEntry {
  id: string
  namePt: string
  nameEn: string
  quantity: number
  agentIcons: readonly AgentIconId[]
  agentEffect: string
  revealEffect: string
  tip: string
}

export interface OverviewData {
  quote: string
  heroTitle: string
  heroSubtitle: string
  heroImage: string
  startingDeckImage: string
  resourcesImage: string
  digitalSummary: readonly {
    title: string
    detail: string
  }[]
  victoryPaths: readonly {
    title: string
    points: string
    detail: string
  }[]
  startingState: readonly {
    label: string
    value: string
    note: string
  }[]
  startingDeck: readonly StartingCardEntry[]
}

export interface CardHotspot {
  letter: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G'
  titlePt: string
  titleEn: string
  description: string
  /** Normalized percentage position on the Lady Jessica card image */
  xPct: number
  yPct: number
  phaseRelevance: 'both' | 'agent' | 'reveal' | 'acquire'
}

export interface CardAnatomyData {
  cardImage: string
  cardName: string
  cardSummary: string
  hotspots: readonly CardHotspot[]
  agentModeSummary: {
    title: string
    activeBox: string
    ignoredBox: string
    bulletPoints: readonly string[]
  }
  revealModeSummary: {
    title: string
    activeBox: string
    ignoredBox: string
    bulletPoints: readonly string[]
  }
  deckBuildingRules: readonly {
    title: string
    body: string
  }[]
}

export interface BoardRegion {
  id: BoardRegionId
  namePt: string
  nameEn: string
  agentIcon: AgentIconId
  iconImage: string
  tagline: string
  accentToken: string
  /** Normalized overlay rectangle on board-full.webp (0–100%) */
  bounds: {
    left: number
    top: number
    width: number
    height: number
  }
  clipPath?: string
  labelAlign?: 'top-left' | 'bottom-left'
}

export interface BoardSpace {
  id: string
  regionId: BoardRegionId
  agentIcon: AgentIconId
  namePt: string
  nameEn: string
  cost: string
  requirement?: string
  rewards: string
  isCombatSpace: boolean
  controlBonus?: string
  isMakerSpace?: boolean
  oncePerGame?: boolean
  note?: string
  sourceId: SourceId
}

export interface BoardSpacePatch {
  replacesSpaceId: string
  space: BoardSpace
}

export interface FactionData {
  id: 'imperador' | 'guilda' | 'bene-gesserit' | 'fremen'
  namePt: string
  nameEn: string
  iconImage: string
  loreShort: string
  influence4Bonus: string
  playstyleHint: string
}

export interface PhaseSummary {
  number: 1 | 2 | 3 | 4 | 5
  namePt: string
  nameEn: string
  shortRule: string
  details: readonly string[]
  watchOut: string
}

export interface CombatUnitType {
  id: string
  labelPt: string
  labelEn: string
  strength: number
  countsAsTroopForPresence: boolean
  sourceId: SourceId
}

export interface CombatPresetPlayer {
  id: string
  name: string
  units: Record<string, number>
  swords: number
  intrigueBonus: number
}

export interface CombatPreset {
  id: string
  label: string
  description: string
  playerCount: 3 | 4
  players: readonly CombatPresetPlayer[]
}

export interface IntrigueTypeInfo {
  id: 'trama' | 'combate' | 'fim-de-jogo'
  namePt: string
  nameEn: string
  whenToPlay: string
  exampleCard: string
  exampleSummary: string
}

export interface LeaderNote {
  id: string
  namePt: string
  nameEn: string
  complexityIcons: 1 | 2 | 3
  recommendedForFirstGame: boolean
  note: string
  sourceId: SourceId
}

export interface StrategyTip {
  id: string
  title: string
  body: string
  sourceId: SourceId
}

export type GlossaryCategory = 'icon' | 'term' | 'faq'

export interface GlossaryFaqItem {
  id: string
  category: GlossaryCategory
  titlePt: string
  titleEn?: string
  aliasesPt?: readonly string[]
  aliasesEn?: readonly string[]
  iconImage?: string
  summary: string
  sourceId: SourceId
}

export interface SimulatedTablePlayer {
  name: string
  garrison: number
  conflictTroops: number
  combatStrength: number
  vp: number
  solari: number
  spice: number
  water: number
  highlight?: string
}

export interface SimulatedChallenge {
  question: string
  options: readonly {
    id: string
    label: string
    isCorrect: boolean
    feedback: string
  }[]
}

export interface SimulatedRoundStep {
  id: string
  stepNumber: number
  phaseNumber: 1 | 2 | 3 | 4 | 5
  phaseLabel: string
  title: string
  actor: string
  narrative: string
  ruleSpotlight: string
  image?: string
  imageAlt?: string
  tableSnapshot: {
    conflictTitle: string
    firstPlayer: string
    makerBonus: {
      grandeCha: number
      baciaHagga: number
      baciaImperial: number
    }
    players: readonly SimulatedTablePlayer[]
  }
  challenge?: SimulatedChallenge
  consultLink: {
    module: ConsultModuleId
    label: string
  }
}

export interface BaseEditionData {
  id: 'base'
  labelPt: string
  boardImage: string
  allianceTokensImage: string
  mentatImage: string
  overview: OverviewData
  cardAnatomy: CardAnatomyData
  boardRegions: readonly BoardRegion[]
  boardSpaces: readonly BoardSpace[]
  factions: readonly FactionData[]
  phases: readonly PhaseSummary[]
  tiebreakers: readonly string[]
  combatUnitTypes: readonly CombatUnitType[]
  combatPresets: readonly CombatPreset[]
  intrigueImage: string
  intrigueTypes: readonly IntrigueTypeInfo[]
  leaders: {
    anatomyImage: string
    anatomyExplanation: string
    recommendedBeginners: readonly LeaderNote[]
    officialNotes: readonly LeaderNote[]
  }
  strategyTips: readonly StrategyTip[]
  glossaryFaq: readonly GlossaryFaqItem[]
  simulatedRound: readonly SimulatedRoundStep[]
}

export interface ExpansionLayer {
  id: ExpansionId
  labelPt: string
  labelEn: string
  spacePatches?: readonly BoardSpacePatch[]
  removeSpaceIds?: readonly string[]
  addsRegions?: readonly BoardRegion[]
  addsSpaces?: readonly BoardSpace[]
  addsCombatUnitTypes?: readonly CombatUnitType[]
  addsLeaders?: readonly LeaderNote[]
  addsStrategyTips?: readonly StrategyTip[]
  addsGlossaryFaq?: readonly GlossaryFaqItem[]
}

export interface ResolvedGuideData extends Omit<BaseEditionData, 'id' | 'labelPt'> {
  activeExpansionIds: readonly ExpansionId[]
  activeLabels: readonly string[]
}
