import type { CombatUnitType } from '../data/types'

export interface PlayerCombatInput {
  id: string
  name: string
  units: Record<string, number>
  swords: number
  intrigueBonus: number
}

export interface CombatPlayerResult {
  id: string
  name: string
  hasTroops: boolean
  strength: number
  rewardTier: 1 | 2 | 3 | null
  tied: boolean
}

export interface CombatResolutionResult {
  playerCount: 3 | 4
  winnerId: string | null
  entries: readonly CombatPlayerResult[]
  summaryPt: string
}

export function hasPresenceInConflict(
  input: PlayerCombatInput,
  unitTypes: readonly CombatUnitType[],
): boolean {
  return unitTypes.some(
    (unit) => unit.countsAsTroopForPresence && Math.max(0, input.units[unit.id] ?? 0) > 0,
  )
}

export function calculatePlayerStrength(
  input: PlayerCombatInput,
  unitTypes: readonly CombatUnitType[],
): number {
  if (!hasPresenceInConflict(input, unitTypes)) {
    return 0
  }

  const unitStrength = unitTypes.reduce((sum, unit) => {
    const count = Math.max(0, Math.floor(input.units[unit.id] ?? 0))
    return sum + count * unit.strength
  }, 0)

  const swordsStrength = Math.max(0, Math.floor(input.swords))
  const total = unitStrength + swordsStrength + Math.trunc(input.intrigueBonus)
  return Math.max(0, total)
}

export function resolveCombat(
  players: readonly PlayerCombatInput[],
  playerCount: 3 | 4,
  unitTypes: readonly CombatUnitType[],
): CombatResolutionResult {
  const activeSlice = players.slice(0, playerCount)
  const maxRewardTier: 2 | 3 = playerCount === 4 ? 3 : 2

  const computed = activeSlice.map((player) => {
    const hasTroops = hasPresenceInConflict(player, unitTypes)
    const strength = calculatePlayerStrength(player, unitTypes)
    return {
      id: player.id,
      name: player.name,
      hasTroops,
      strength,
    }
  })

  const contenders = computed
    .filter((p) => p.hasTroops && p.strength > 0)
    .sort((a, b) => b.strength - a.strength)

  const rewardById = new Map<string, { tier: 1 | 2 | 3 | null; tied: boolean }>()
  let winnerId: string | null = null

  let i = 0
  let rankCursor = 1

  while (i < contenders.length) {
    const currentStrength = contenders[i].strength
    const group: typeof contenders = []
    while (i < contenders.length && contenders[i].strength === currentStrength) {
      group.push(contenders[i])
      i += 1
    }

    if (rankCursor > maxRewardTier) {
      for (const p of group) rewardById.set(p.id, { tier: null, tied: group.length > 1 })
    } else if (group.length === 1) {
      const tier = rankCursor as 1 | 2 | 3
      if (tier === 1) winnerId = group[0].id
      rewardById.set(group[0].id, { tier, tied: false })
    } else {
      const downgradedTier = rankCursor + 1 <= maxRewardTier ? ((rankCursor + 1) as 2 | 3) : null
      for (const p of group) {
        rewardById.set(p.id, { tier: downgradedTier, tied: true })
      }
    }

    rankCursor += group.length
  }

  const entries: CombatPlayerResult[] = computed.map((p) => {
    const outcome = rewardById.get(p.id)
    return {
      ...p,
      rewardTier: outcome?.tier ?? null,
      tied: outcome?.tied ?? false,
    }
  })

  let summaryPt: string
  if (contenders.length === 0) {
    summaryPt = 'Nenhum jogador tem força maior que 0 — ninguém recebe recompensas neste Conflito.'
  } else if (winnerId) {
    const winner = entries.find((e) => e.id === winnerId)!
    summaryPt = `${winner.name} vence o Conflito com ${winner.strength} de força e leva a 1ª recompensa.`
  } else {
    summaryPt =
      'Empate pelo 1º lugar: ninguém vence o Conflito (cartas "quando você vence" não podem ser jogadas) e todos os empatados recebem a 2ª recompensa.'
  }

  return {
    playerCount,
    winnerId,
    entries,
    summaryPt,
  }
}
