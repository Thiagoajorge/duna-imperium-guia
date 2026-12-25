import { describe, expect, it } from 'vitest'
import { BASE_COMBAT_UNIT_TYPES } from '../src/data/editions/base/phasesAndCombat'
import type { CombatUnitType } from '../src/data/types'
import { calculatePlayerStrength, resolveCombat } from '../src/engine/combatSimulator'

describe('combatSimulator', () => {
  it('forces strength to 0 and awards no reward when player has 0 troops even with swords and intrigue', () => {
    const strength = calculatePlayerStrength(
      { id: 'p1', name: 'Zero', units: { troop: 0 }, swords: 5, intrigueBonus: 4 },
      BASE_COMBAT_UNIT_TYPES,
    )
    expect(strength).toBe(0)

    const result = resolveCombat(
      [
        { id: 'p1', name: 'Zero', units: { troop: 0 }, swords: 5, intrigueBonus: 4 },
        { id: 'p2', name: 'A', units: { troop: 1 }, swords: 0, intrigueBonus: 0 },
        { id: 'p3', name: 'B', units: { troop: 2 }, swords: 0, intrigueBonus: 0 },
      ],
      3,
      BASE_COMBAT_UNIT_TYPES,
    )
    expect(result.entries.find((e) => e.id === 'p1')).toMatchObject({
      strength: 0,
      hasTroops: false,
      rewardTier: null,
    })
  })

  it('resolves the official 3-player manual example (Abgail 10 wins 1st, João 8 wins 2nd, Denis 0 gets none)', () => {
    const result = resolveCombat(
      [
        { id: 'joao', name: 'João', units: { troop: 2 }, swords: 4, intrigueBonus: 0 },
        { id: 'abgail', name: 'Abgail', units: { troop: 3 }, swords: 0, intrigueBonus: 4 },
        { id: 'denis', name: 'Denis', units: { troop: 0 }, swords: 0, intrigueBonus: 0 },
      ],
      3,
      BASE_COMBAT_UNIT_TYPES,
    )

    expect(result.winnerId).toBe('abgail')
    expect(result.entries.find((e) => e.id === 'abgail')).toMatchObject({
      strength: 10,
      rewardTier: 1,
    })
    expect(result.entries.find((e) => e.id === 'joao')).toMatchObject({
      strength: 8,
      rewardTier: 2,
    })
    expect(result.entries.find((e) => e.id === 'denis')).toMatchObject({
      strength: 0,
      rewardTier: null,
    })
  })

  it('handles 1st-place tie in 3 players: no winner, tied players get 2nd reward, 3rd player gets nothing', () => {
    const result = resolveCombat(
      [
        { id: 'p1', name: 'A', units: { troop: 3 }, swords: 2, intrigueBonus: 0 },
        { id: 'p2', name: 'B', units: { troop: 2 }, swords: 4, intrigueBonus: 0 },
        { id: 'p3', name: 'C', units: { troop: 2 }, swords: 0, intrigueBonus: 0 },
      ],
      3,
      BASE_COMBAT_UNIT_TYPES,
    )

    expect(result.winnerId).toBeNull()
    expect(result.entries.find((e) => e.id === 'p1')?.rewardTier).toBe(2)
    expect(result.entries.find((e) => e.id === 'p2')?.rewardTier).toBe(2)
    expect(result.entries.find((e) => e.id === 'p3')?.rewardTier).toBeNull()
  })

  it('handles 1st-place tie in 4 players: tied get 2nd reward, next highest (>0) still wins 3rd reward', () => {
    const result = resolveCombat(
      [
        { id: 'p1', name: 'A', units: { troop: 4 }, swords: 0, intrigueBonus: 0 },
        { id: 'p2', name: 'B', units: { troop: 2 }, swords: 4, intrigueBonus: 0 },
        { id: 'p3', name: 'C', units: { troop: 3 }, swords: 0, intrigueBonus: 0 },
        { id: 'p4', name: 'D', units: { troop: 1 }, swords: 0, intrigueBonus: 0 },
      ],
      4,
      BASE_COMBAT_UNIT_TYPES,
    )

    expect(result.winnerId).toBeNull()
    expect(result.entries.find((e) => e.id === 'p1')?.rewardTier).toBe(2)
    expect(result.entries.find((e) => e.id === 'p2')?.rewardTier).toBe(2)
    expect(result.entries.find((e) => e.id === 'p3')?.rewardTier).toBe(3)
    expect(result.entries.find((e) => e.id === 'p4')?.rewardTier).toBeNull()
  })

  it('handles 2nd-place tie differently in 3-player (none) vs 4-player (3rd reward)', () => {
    const threeP = resolveCombat(
      [
        { id: 'p1', name: 'A', units: { troop: 4 }, swords: 0, intrigueBonus: 0 },
        { id: 'p2', name: 'B', units: { troop: 2 }, swords: 0, intrigueBonus: 0 },
        { id: 'p3', name: 'C', units: { troop: 2 }, swords: 0, intrigueBonus: 0 },
      ],
      3,
      BASE_COMBAT_UNIT_TYPES,
    )
    expect(threeP.entries.find((e) => e.id === 'p1')?.rewardTier).toBe(1)
    expect(threeP.entries.find((e) => e.id === 'p2')?.rewardTier).toBeNull()
    expect(threeP.entries.find((e) => e.id === 'p3')?.rewardTier).toBeNull()

    const fourP = resolveCombat(
      [
        { id: 'p1', name: 'A', units: { troop: 4 }, swords: 0, intrigueBonus: 0 },
        { id: 'p2', name: 'B', units: { troop: 2 }, swords: 0, intrigueBonus: 0 },
        { id: 'p3', name: 'C', units: { troop: 2 }, swords: 0, intrigueBonus: 0 },
        { id: 'p4', name: 'D', units: { troop: 1 }, swords: 0, intrigueBonus: 0 },
      ],
      4,
      BASE_COMBAT_UNIT_TYPES,
    )
    expect(fourP.entries.find((e) => e.id === 'p1')?.rewardTier).toBe(1)
    expect(fourP.entries.find((e) => e.id === 'p2')?.rewardTier).toBe(3)
    expect(fourP.entries.find((e) => e.id === 'p3')?.rewardTier).toBe(3)
    expect(fourP.entries.find((e) => e.id === 'p4')?.rewardTier).toBeNull()
  })

  it('awards nothing on a 3rd-place tie in 4-player and clamps negative intrigue (Staged Incident) at 0', () => {
    const result = resolveCombat(
      [
        { id: 'p1', name: 'A', units: { troop: 4 }, swords: 0, intrigueBonus: 0 },
        { id: 'p2', name: 'B', units: { troop: 3 }, swords: 0, intrigueBonus: 0 },
        { id: 'p3', name: 'C', units: { troop: 1 }, swords: 0, intrigueBonus: 0 },
        { id: 'p4', name: 'D', units: { troop: 1 }, swords: 0, intrigueBonus: 0 },
      ],
      4,
      BASE_COMBAT_UNIT_TYPES,
    )
    expect(result.entries.find((e) => e.id === 'p3')?.rewardTier).toBeNull()
    expect(result.entries.find((e) => e.id === 'p4')?.rewardTier).toBeNull()

    expect(
      calculatePlayerStrength(
        { id: 'p5', name: 'Staged', units: { troop: 1 }, swords: 0, intrigueBonus: -5 },
        BASE_COMBAT_UNIT_TYPES,
      ),
    ).toBe(0)
  })

  it('supports future expansion combat unit types (e.g., 3-strength Dreadnought) seamlessly', () => {
    const extendedUnits: readonly CombatUnitType[] = [
      ...BASE_COMBAT_UNIT_TYPES,
      {
        id: 'dreadnought',
        labelPt: 'Encouraçado',
        labelEn: 'Dreadnought',
        strength: 3,
        countsAsTroopForPresence: true,
        sourceId: 'rise-of-ix',
      },
    ]
    const strength = calculatePlayerStrength(
      { id: 'p1', name: 'Ix', units: { troop: 0, dreadnought: 1 }, swords: 2, intrigueBonus: 0 },
      extendedUnits,
    )
    expect(strength).toBe(5)
  })
})
