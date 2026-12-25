import { describe, expect, it } from 'vitest'
import { BASE_EDITION } from '../src/data/registry'
import { filterGlossaryItems, normalizeSearchText } from '../src/engine/searchGlossary'

describe('searchGlossary bilingual accent-insensitive search', () => {
  it('normalizes PT-BR accents and casing', () => {
    expect(normalizeSearchText('Persuasão & Aliança')).toBe('persuasao & alianca')
  })

  it('finds Portuguese entries without accents and English Digital client terms', () => {
    const persuasao = filterGlossaryItems(BASE_EDITION.glossaryFaq, 'persuasao', 'all')
    expect(persuasao.some((i) => i.id === 'icon-persuasao')).toBe(true)

    const trash = filterGlossaryItems(BASE_EDITION.glossaryFaq, 'trash', 'all')
    expect(trash.some((i) => i.id === 'icon-excluir')).toBe(true)

    const foldspace = filterGlossaryItems(BASE_EDITION.glossaryFaq, 'foldspace', 'all')
    expect(foldspace.some((i) => i.id === 'icon-dobra-espacial')).toBe(true)

    const doubleCross = filterGlossaryItems(BASE_EDITION.glossaryFaq, 'double cross', 'faq')
    expect(doubleCross.some((i) => i.id === 'faq-cruz-dupla')).toBe(true)
  })

  it('respects category filter and returns zero results for expansion/solo terms', () => {
    const onlyIcons = filterGlossaryItems(BASE_EDITION.glossaryFaq, '', 'icon')
    expect(onlyIcons.length).toBeGreaterThan(0)
    expect(onlyIcons.every((i) => i.category === 'icon')).toBe(true)

    for (const excluded of ['dreadnought', 'armand', 'hagal', 'remessa']) {
      expect(filterGlossaryItems(BASE_EDITION.glossaryFaq, excluded, 'all')).toEqual([])
    }
  })
})
