import { useMemo, useState } from 'react'
import type { GlossaryCategory, GlossaryFaqItem } from '../data/types'
import { filterGlossaryItems } from '../engine/searchGlossary'
import { assetUrl } from '../utils/assetUrl'

export interface GlossaryFaqSectionProps {
  items: readonly GlossaryFaqItem[]
}

const CATEGORY_TABS: readonly { id: GlossaryCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'icon', label: 'Ícones' },
  { id: 'term', label: 'Termos' },
  { id: 'faq', label: 'FAQ & Pegadinhas' },
]

const CATEGORY_BADGE: Record<GlossaryCategory, string> = {
  icon: 'Ícone oficial',
  term: 'Termo de regra',
  faq: 'FAQ Oficial',
}

export function GlossaryFaqSection({ items }: GlossaryFaqSectionProps) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<GlossaryCategory | 'all'>('all')

  const filtered = useMemo(
    () => filterGlossaryItems(items, query, category),
    [items, query, category],
  )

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
                  {item.iconImage && (
                    <img
                      src={assetUrl(item.iconImage)}
                      alt=""
                      width={34}
                      height={34}
                      loading="lazy"
                      className="glossary-icon-img"
                    />
                  )}
                  <div>
                    <h2 className="glossary-title">{item.titlePt}</h2>
                    {item.titleEn && item.titleEn !== item.titlePt && (
                      <span className="en-subtitle">{item.titleEn}</span>
                    )}
                  </div>
                </div>
                <span className="tag">{CATEGORY_BADGE[item.category]}</span>
              </div>
              <p className="space-meta-line">{item.summary}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
