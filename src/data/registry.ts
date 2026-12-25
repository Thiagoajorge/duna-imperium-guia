import { BASE_EDITION } from './editions/base'
import type { ExpansionLayer } from './types'

export { BASE_EDITION }

/**
 * Composable expansion layers stacked on top of BASE_EDITION.
 * To add Rise of Ix or Immortality in the future, author an ExpansionLayer in
 * `src/data/expansions/<id>/` and register it in this array — the UI selector,
 * board patches, combat unit types, and bilingual search activate automatically.
 */
export const AVAILABLE_EXPANSIONS: readonly ExpansionLayer[] = []
