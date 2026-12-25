import { describe, expect, it } from 'vitest'
import { BASE_EDITION } from '../src/data/registry'
import { resolveGuideData } from '../src/data/resolveGuideData'
import type { ExpansionLayer } from '../src/data/types'

describe('resolveGuideData composable expansion layers', () => {
  it('returns base edition data unchanged when no expansions are active', () => {
    const resolved = resolveGuideData(BASE_EDITION, [])
    expect(resolved.activeExpansionIds).toEqual([])
    expect(resolved.boardSpaces).toHaveLength(22)
    expect(resolved.combatUnitTypes).toHaveLength(1)
    expect(resolved.combatUnitTypes[0]).toMatchObject({
      id: 'troop',
      strength: 2,
      countsAsTroopForPresence: true,
    })
  })

  it('applies declarative expansion patches immutably without mutating BASE_EDITION', () => {
    const baseSnapshot = structuredClone(BASE_EDITION)

    const mockIxExpansion: ExpansionLayer = {
      id: 'rise-of-ix',
      labelPt: 'Ascensão de Ix',
      labelEn: 'Rise of Ix',
      spacePatches: [
        {
          replacesSpaceId: 'choam-vender-melange',
          space: {
            id: 'ix-contrabando',
            regionId: 'choam',
            agentIcon: 'especiaria',
            namePt: 'Contrabando',
            nameEn: 'Smuggling',
            cost: 'Sem custo',
            rewards: '1 Solari + avança 1 espaço na Trilha de Remessa.',
            isCombatSpace: false,
            sourceId: 'rise-of-ix',
          },
        },
      ],
      addsSpaces: [
        {
          id: 'ix-negociacao-tecnologica',
          regionId: 'choam',
          agentIcon: 'especiaria',
          namePt: 'Negociação Tecnológica',
          nameEn: 'Tech Negotiation',
          cost: 'Sem custo',
          rewards: '1 Persuasão + envia 1 Negociador ou compra Peça Tecnológica.',
          isCombatSpace: false,
          sourceId: 'rise-of-ix',
        },
      ],
      addsCombatUnitTypes: [
        {
          id: 'dreadnought',
          labelPt: 'Encouraçado',
          labelEn: 'Dreadnought',
          strength: 3,
          countsAsTroopForPresence: true,
          sourceId: 'rise-of-ix',
        },
      ],
      addsGlossaryFaq: [
        {
          id: 'ix-faq-tech',
          category: 'faq',
          titlePt: 'Peças Tecnológicas',
          titleEn: 'Tech Tiles',
          summary: 'Habilidades de virar podem ser usadas no Turno de Agente ou Revelar.',
          sourceId: 'rise-of-ix',
        },
      ],
    }

    const resolved = resolveGuideData(BASE_EDITION, [mockIxExpansion])

    expect(resolved.activeExpansionIds).toEqual(['rise-of-ix'])
    expect(resolved.boardSpaces.find((s) => s.id === 'choam-vender-melange')).toBeUndefined()
    expect(resolved.boardSpaces.find((s) => s.id === 'ix-contrabando')).toBeDefined()
    expect(resolved.boardSpaces.find((s) => s.id === 'ix-negociacao-tecnologica')).toBeDefined()
    expect(resolved.boardSpaces).toHaveLength(23)

    expect(resolved.combatUnitTypes.map((u) => [u.id, u.strength])).toEqual([
      ['troop', 2],
      ['dreadnought', 3],
    ])
    expect(resolved.glossaryFaq.some((item) => item.id === 'ix-faq-tech' && item.sourceId === 'rise-of-ix')).toBe(
      true,
    )

    // Immutability check: BASE_EDITION was never mutated
    expect(BASE_EDITION).toEqual(baseSnapshot)
  })
})
