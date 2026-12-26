import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { AVAILABLE_EXPANSIONS, BASE_EDITION } from '../src/data/registry'
import type { BoardRegionId, ConsultModuleId } from '../src/data/types'

const MANIFEST_PATH = path.resolve(
  import.meta.dirname,
  '..',
  'public',
  'assets',
  'base',
  'manifest.json',
)

const VALID_CONSULT_MODULES: readonly ConsultModuleId[] = [
  'inicio',
  'cartas',
  'tabuleiro',
  'fases',
  'intriga-lideres',
  'glossario',
]

const FORBIDDEN_BASE_STRINGS = [
  'rise of ix',
  'ascensão de ix',
  'armand ecaz',
  'ilesa ecaz',
  'yuna moritani',
  'dreadnought',
  'negociador do ix',
  'trilha de remessa',
  'casa hagal',
  'expert troop deployment',
  'sort through the chaos',
  'lixo em si',
  'descartar pilha',
]

function collectAssetRefs(value: unknown, refs: Set<string> = new Set()): Set<string> {
  if (typeof value === 'string') {
    if (value.startsWith('assets/base/')) {
      refs.add(value.replace('assets/base/', ''))
    }
    return refs
  }
  if (Array.isArray(value)) {
    for (const item of value) collectAssetRefs(item, refs)
    return refs
  }
  if (value && typeof value === 'object') {
    for (const v of Object.values(value)) collectAssetRefs(v, refs)
  }
  return refs
}

describe('Base edition data integrity', () => {
  it('registers zero active expansions by default while supporting future layers', () => {
    expect(AVAILABLE_EXPANSIONS).toEqual([])
  })

  it('contains exactly 22 base board spaces distributed accurately across 8 regions', () => {
    expect(BASE_EDITION.boardRegions).toHaveLength(8)
    expect(BASE_EDITION.boardSpaces).toHaveLength(22)

    const counts: Record<BoardRegionId, number> = {
      imperador: 0,
      guilda: 0,
      'bene-gesserit': 0,
      fremen: 0,
      landsraad: 0,
      choam: 0,
      cidades: 0,
      deserto: 0,
    }
    for (const space of BASE_EDITION.boardSpaces) {
      counts[space.regionId] += 1
      expect(space.namePt.trim().length).toBeGreaterThan(0)
      expect(space.nameEn.trim().length).toBeGreaterThan(0)
      expect(space.rewards.trim().length).toBeGreaterThan(0)
    }

    expect(counts).toEqual({
      imperador: 2,
      guilda: 2,
      'bene-gesserit': 2,
      fremen: 2,
      landsraad: 5,
      choam: 2,
      cidades: 4,
      deserto: 3,
    })

    const sietchTabr = BASE_EDITION.boardSpaces.find((s) => s.id === 'cidade-sietch-tabr')
    expect(sietchTabr?.requirement).toMatch(/2.*Fremen/i)
    expect(sietchTabr?.isCombatSpace).toBe(true)
  })

  it('includes complete official base rules structures (factions, card anatomy, phases, starting deck, leaders, intrigue, glossary/FAQ)', () => {
    expect(BASE_EDITION.factions).toHaveLength(4)
    expect(BASE_EDITION.cardAnatomy.hotspots.map((h) => h.letter)).toEqual([
      'A',
      'B',
      'C',
      'D',
      'E',
      'F',
      'G',
    ])
    expect(BASE_EDITION.phases).toHaveLength(5)
    expect(BASE_EDITION.tiebreakers).toEqual([
      'Especiaria',
      'Solari',
      'Água',
      'Tropas Guarnecidas',
    ])

    const totalStartingCards = BASE_EDITION.overview.startingDeck.reduce(
      (sum, c) => sum + c.quantity,
      0,
    )
    expect(totalStartingCards).toBe(10)

    expect(BASE_EDITION.leaders.recommendedBeginners).toHaveLength(4)
    expect(BASE_EDITION.intrigueTypes).toHaveLength(3)

    const faqCount = BASE_EDITION.glossaryFaq.filter((i) => i.category === 'faq').length
    const iconItems = BASE_EDITION.glossaryFaq.filter((i) => i.category === 'icon')
    const iconTermCount = BASE_EDITION.glossaryFaq.filter(
      (i) => i.category === 'icon' || i.category === 'term',
    ).length
    expect(faqCount).toBeGreaterThanOrEqual(25)
    expect(iconItems.length).toBeGreaterThanOrEqual(28)
    expect(iconTermCount).toBeGreaterThanOrEqual(30)

    // Every single iconography item MUST display an official symbol image
    for (const item of iconItems) {
      expect(item.iconImage, `Iconography item "${item.id}" is missing iconImage`).toBeTruthy()
    }

    // Key symbols previously missing or unillustrated must be present
    const iconIds = new Set(iconItems.map((i) => i.id))
    for (const requiredId of [
      'icon-adquirir',
      'icon-controle',
      'icon-combate-espadas',
      'icon-alto-conselho',
      'icon-baralho-inicial',
      'icon-influencia-escolha',
      'icon-agente-imperador',
      'icon-agente-fremen',
      'icon-agente-landsraad',
    ]) {
      expect(iconIds.has(requiredId), `Missing iconography entry: ${requiredId}`).toBe(true)
    }

    // All 4 beginner leaders include their verified Left + Signet Ring abilities
    for (const leader of BASE_EDITION.leaders.recommendedBeginners) {
      expect(leader.note, `Missing Signet Ring detail for ${leader.namePt}`).toMatch(
        /Anel do Sinete/i,
      )
    }
  })

  it('contains zero expansion, solo/Casa Hagal, or broken machine-translation leaks', () => {
    const serialized = JSON.stringify(BASE_EDITION).toLowerCase()
    for (const forbidden of FORBIDDEN_BASE_STRINGS) {
      expect(serialized, `Forbidden string leaked into BASE_EDITION: "${forbidden}"`).not.toContain(
        forbidden,
      )
    }
  })

  it('references only valid artwork files in manifest.json and valid consultation module links', () => {
    const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf-8')) as Record<string, unknown>
    const refs = collectAssetRefs(BASE_EDITION)
    expect(refs.size).toBeGreaterThan(10)
    for (const filename of refs) {
      expect(manifest[filename], `Unregistered asset referenced in BASE_EDITION: ${filename}`).toBeDefined()
    }

    expect(BASE_EDITION.simulatedRound.length).toBeGreaterThanOrEqual(8)
    const stepsWithChallenges = BASE_EDITION.simulatedRound.filter((s) => Boolean(s.challenge))
    expect(stepsWithChallenges.length).toBeGreaterThanOrEqual(5)
    for (const step of BASE_EDITION.simulatedRound) {
      expect(VALID_CONSULT_MODULES).toContain(step.consultLink.module)
    }
  })
})
