import { useMemo, useState } from 'react'
import type { BoardSpace, GlossaryCategory, GlossaryFaqItem } from '../data/types'
import { filterGlossaryItems, normalizeSearchText } from '../engine/searchGlossary'
import { assetUrl } from '../utils/assetUrl'

export interface GlossaryFaqSectionProps {
  items: readonly GlossaryFaqItem[]
  boardSpaces?: readonly BoardSpace[]
}

const CATEGORY_TABS: readonly { id: GlossaryCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'icon', label: 'Ícones' },
  { id: 'term', label: 'Termos' },
  { id: 'faq', label: 'FAQ & Pegadinhas' },
]

const CATEGORY_BADGE: Record<GlossaryCategory | 'space', string> = {
  icon: 'Ícone oficial',
  term: 'Termo de regra',
  faq: 'FAQ Oficial',
  space: 'Espaço do Tabuleiro',
}

export function GlossaryFaqSection({ items, boardSpaces = [] }: GlossaryFaqSectionProps) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<GlossaryCategory | 'all'>('all')

  const filtered = useMemo(() => {
    const baseMatches = filterGlossaryItems(items, query, category).map((item) => ({
      ...item,
      badge: CATEGORY_BADGE[item.category],
    }))

    const normQuery = normalizeSearchText(query)
    if (!normQuery || category !== 'all' || boardSpaces.length === 0) {
      return baseMatches
    }

    const tokens = normQuery.split(/\s+/)
    const spaceMatches = boardSpaces
      .filter((space) => {
        const hay = normalizeSearchText(
          `${space.namePt} ${space.nameEn} ${space.cost} ${space.requirement ?? ''} ${space.rewards}`,
        )
        return tokens.every((t) => hay.includes(t))
      })
      .map((space) => ({
        id: `space-${space.id}`,
        category: 'term' as const,
        titlePt: space.namePt,
        titleEn: space.nameEn,
        summary: `Custo: ${space.cost}. ${space.requirement ? `Requisito: ${space.requirement} ` : ''}Efeito: ${space.rewards}`,
        iconImage: undefined,
        sourceId: space.sourceId,
        badge: CATEGORY_BADGE.space,
      }))

    return [...baseMatches, ...spaceMatches]
  }, [items, boardSpaces, query, category])

  return (
    <div className="section-stack">
      <div className="section-header">
        <span className="section-kicker">Consulta Instantânea · PT-BR e Inglês (Digital)</span>
        <h1>Ícones, Termos &amp; FAQ do Jogo Base</h1>
        <p>
          Pesquise em <strong>português ou inglês</strong> (com ou sem acentos) — por exemplo:{' '}
          <em>persuasao</em>, <em>trash</em>, <em>foldspace</em>, <em>alliance</em> ou{' '}
          <em>emboscada</em>.
        </p>
      </div>

      <section className="surface-card search-panel" aria-label="Filtros de busca">
        <div className="search-input-wrap">
          <label htmlFor="glossary-search" className="sr-only">
            Buscar ícones, termos ou FAQ em português ou inglês
          </label>
          <input
            id="glossary-search"
            type="search"
            className="search-input"
            placeholder="Buscar em português ou inglês (ex.: foldspace, trash, persuasao, aliança)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => setQuery('')}
            >
              Limpar
            </button>
          )}
        </div>

        <div className="chip-row" aria-label="Filtrar por categoria">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className="chip"
              aria-pressed={category === tab.id}
              onClick={() => setCategory(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <p className="muted-note" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? 'entrada encontrada' : 'entradas encontradas'}
        </p>
      </section>

      {filtered.length === 0 ? (
        <div className="surface-card empty-state section-stack">
          <p>
            Nenhum resultado encontrado para <strong>“{query}”</strong> no jogo base.
          </p>
          <div>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setQuery('')
                setCategory('all')
              }}
            >
              Limpar busca
            </button>
          </div>
        </div>
      ) : (
        <div className="glossary-grid">
          {filtered.map((item) => (
            <article key={item.id} className="surface-card glossary-card">
              <div className="glossary-card-top">
                <div className="glossary-title-row">
                  <div>
                    <h2 className="glossary-title">{item.titlePt}</h2>
                    {item.titleEn && item.titleEn !== item.titlePt && (
                      <span className="en-subtitle">{item.titleEn}</span>
                    )}
                  </div>
                </div>
                <span className="tag">{item.badge}</span>
              </div>
              {item.iconImage && (
                <div className="glossary-icon-tray">
                  <img
                    src={assetUrl(item.iconImage)}
                    alt={`Símbolo oficial: ${item.titlePt}`}
                    loading="lazy"
                    className="glossary-icon-img"
                  />
                </div>
              )}
              <p className="space-meta-line">{item.summary}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
