import type { BaseEditionData } from '../../types'
import { BOARD_REGIONS, BOARD_SPACES, FACTIONS_DATA } from './boardAndFactions'
import { CARD_ANATOMY_DATA } from './cardAnatomy'
import { GLOSSARY_FAQ_DATA } from './glossaryFaq'
import { INTRIGUE_TYPES, LEADERS_DATA, STRATEGY_TIPS } from './intrigueAndLeaders'
import { OVERVIEW_DATA } from './overview'
import {
  BASE_COMBAT_UNIT_TYPES,
  COMBAT_PRESETS,
  PHASES_DATA,
  TIEBREAKERS_DATA,
} from './phasesAndCombat'
import { SIMULATED_ROUND_STEPS } from './simulatedRound'

export const BASE_EDITION: BaseEditionData = {
  id: 'base',
  labelPt: 'Jogo Base',
  boardImage: 'assets/base/board-full.webp',
  allianceTokensImage: 'assets/base/alliance-tokens.webp',
  mentatImage: 'assets/base/mentat-piece.webp',
  overview: OVERVIEW_DATA,
  cardAnatomy: CARD_ANATOMY_DATA,
  boardRegions: BOARD_REGIONS,
  boardSpaces: BOARD_SPACES,
  factions: FACTIONS_DATA,
  phases: PHASES_DATA,
  tiebreakers: TIEBREAKERS_DATA,
  combatUnitTypes: BASE_COMBAT_UNIT_TYPES,
  combatPresets: COMBAT_PRESETS,
  intrigueImage: 'assets/base/intrigue-trio.webp',
  intrigueTypes: INTRIGUE_TYPES,
  leaders: LEADERS_DATA,
  strategyTips: STRATEGY_TIPS,
  glossaryFaq: GLOSSARY_FAQ_DATA,
  simulatedRound: SIMULATED_ROUND_STEPS,
}
