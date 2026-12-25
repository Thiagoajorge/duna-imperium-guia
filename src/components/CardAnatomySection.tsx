import type { KeyboardEvent } from 'react'
import { useRef, useState } from 'react'
import type { CardAnatomyData, CardHotspot } from '../data/types'
import { assetUrl } from '../utils/assetUrl'

export interface CardAnatomySectionProps {
  data: CardAnatomyData
}

type TurnPreviewMode = 'agent' | 'reveal'

export function CardAnatomySection({ data }: CardAnatomySectionProps) {
  const [turnMode, setTurnMode] = useState<TurnPreviewMode>('agent')
  const [selectedLetter, setSelectedLetter] = useState<CardHotspot['letter']>('D')
  const agentTabRef = useRef<HTMLButtonElement | null>(null)
  const revealTabRef = useRef<HTMLButtonElement | null>(null)

  const activeHotspot =
    data.hotspots.find((h) => h.letter === selectedLetter) ?? data.hotspots[0]

  const modeSummary = turnMode === 'agent' ? data.agentModeSummary : data.revealModeSummary

  const selectMode = (next: TurnPreviewMode, focusTab = false) => {
    setTurnMode(next)
    setSelectedLetter(next === 'agent' ? 'D' : 'E')
    if (focusTab) {
      ;(next === 'agent' ? agentTabRef : revealTabRef).current?.focus()
    }
  }

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault()
      selectMode(turnMode === 'agent' ? 'reveal' : 'agent', true)
    } else if (event.key === 'Home') {
      event.preventDefault()
      selectMode('agent', true)
    } else if (event.key === 'End') {
      event.preventDefault()
      selectMode('reveal', true)
    }
  }

  return (
    <div className="section-stack">
      <div className="section-header">
        <span className="section-kicker">Regra de Ouro das Cartas</span>
        <h1>Anatomia da Carta: Agente vs. Revelar</h1>
        <p>{data.cardSummary}</p>
      </div>

      <section className="surface-card anatomy-layout" aria-labelledby="anatomy-interactive-title">
        <div className="anatomy-visual-col">
          <div className="turn-toggle-wrap">
            <h2 id="anatomy-interactive-title" className="sr-only">
              Simular uso da carta no Turno do Agente ou no Turno de Revelar
            </h2>
            <div className="widget-tablist" role="tablist" aria-label="Modo de uso da carta">
              <button
                ref={agentTabRef}
                id="tab-card-agent"
                type="button"
                role="tab"
                className="widget-tab"
                aria-selected={turnMode === 'agent'}
                tabIndex={turnMode === 'agent' ? 0 : -1}
                onKeyDown={handleTabKeyDown}
                onClick={() => selectMode('agent')}
              >
                Turno do Agente
              </button>
              <button
                ref={revealTabRef}
                id="tab-card-reveal"
                type="button"
                role="tab"
                className="widget-tab"
                aria-selected={turnMode === 'reveal'}
                tabIndex={turnMode === 'reveal' ? 0 : -1}
                onKeyDown={handleTabKeyDown}
                onClick={() => selectMode('reveal')}
              >
                Turno de Revelar
              </button>
            </div>
          </div>

          <div className={`card-stage mode-${turnMode}`}>
            <img
              src={assetUrl(data.cardImage)}
              alt={`Carta oficial ${data.cardName} de Duna: Imperium`}
              width={279}
              height={390}
              className="anatomy-card-img"
            />
            <div
              className={`zone-highlight zone-agent-icons ${turnMode === 'agent' ? 'is-lit' : 'is-dim'}`}
              aria-hidden="true"
            />
            <div
              className={`zone-highlight zone-agent-box ${turnMode === 'agent' ? 'is-lit' : 'is-dim'}`}
              aria-hidden="true"
            />
            <div
              className={`zone-highlight zone-reveal-box ${turnMode === 'reveal' ? 'is-lit' : 'is-dim'}`}
              aria-hidden="true"
            />

            {data.hotspots.map((hotspot) => {
              const isSelected = hotspot.letter === activeHotspot.letter
              return (
                <button
                  key={hotspot.letter}
                  type="button"
                  className={`hotspot-pin ${isSelected ? 'is-selected' : ''}`}
                  style={{ left: `${hotspot.xPct}%`, top: `${hotspot.yPct}%` }}
                  aria-label={`${hotspot.letter} — ${hotspot.titlePt}`}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedLetter(hotspot.letter)}
                >
                  <span>{hotspot.letter}</span>
                </button>
              )
            })}
          </div>

          <div className="hotspot-strip" aria-label="Selecionar parte da carta">
            {data.hotspots.map((hotspot) => (
              <button
                key={hotspot.letter}
                type="button"
                className="chip"
                aria-pressed={hotspot.letter === activeHotspot.letter}
                onClick={() => setSelectedLetter(hotspot.letter)}
              >
                <strong>{hotspot.letter}</strong>
                <span>{hotspot.titlePt}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="anatomy-detail-col">
          <div
            role="tabpanel"
            tabIndex={0}
            aria-labelledby={turnMode === 'agent' ? 'tab-card-agent' : 'tab-card-reveal'}
            className="surface-inset mode-outcome-panel"
          >
            <h3>{modeSummary.title}</h3>
            <p className="outcome-active">{modeSummary.activeBox}</p>
            <p className="outcome-ignored">{modeSummary.ignoredBox}</p>
            <ul className="clean-list">
              {modeSummary.bulletPoints.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>

          <article className="surface-inset hotspot-detail-card" aria-live="polite">
            <div className="hotspot-detail-head">
              <span className="hotspot-badge">{activeHotspot.letter}</span>
              <div>
                <h3>{activeHotspot.titlePt}</h3>
                <span className="en-subtitle">{activeHotspot.titleEn}</span>
              </div>
            </div>
            <p>{activeHotspot.description}</p>
          </article>
        </div>
      </section>

      <section className="section-stack" aria-labelledby="deckbuilding-heading">
        <div className="section-header">
          <span className="section-kicker">Construção de Baralho</span>
          <h2 id="deckbuilding-heading">4 regras que todo iniciante precisa gravar</h2>
        </div>
        <div className="two-col-grid">
          {data.deckBuildingRules.map((rule) => (
            <article key={rule.title} className="surface-card">
              <h3 className="card-heading">{rule.title}</h3>
              <p>{rule.body}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
