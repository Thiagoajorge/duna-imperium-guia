import type { ConsultModuleId, OverviewData } from '../data/types'
import { assetUrl } from '../utils/assetUrl'

export interface OverviewSectionProps {
  data: OverviewData
  onStartSimulatedRound: () => void
  onOpenModule: (module: ConsultModuleId) => void
}

const AGENT_ICON_META: Record<string, { label: string; icon: string }> = {
  imperador: { label: 'Imperador', icon: 'assets/base/icon-imperador.webp' },
  guilda: { label: 'Guilda Espacial', icon: 'assets/base/icon-guilda.webp' },
  'bene-gesserit': { label: 'Bene Gesserit', icon: 'assets/base/icon-bene-gesserit.webp' },
  fremen: { label: 'Fremen', icon: 'assets/base/icon-fremen.webp' },
  landsraad: { label: 'Landsraad', icon: 'assets/base/icon-landsraad.webp' },
  cidade: { label: 'Cidade', icon: 'assets/base/icon-cidade.webp' },
  especiaria: { label: 'Comércio de Especiaria', icon: 'assets/base/icon-especiaria.webp' },
}

export function OverviewSection({
  data,
  onStartSimulatedRound,
  onOpenModule,
}: OverviewSectionProps) {
  return (
    <div className="section-stack">
      <section className="hero-banner" aria-labelledby="hero-heading">
        <img
          className="hero-bg-image"
          src={assetUrl(data.heroImage)}
          alt="Verme da areia gigante emergindo nas dunas de Arrakis diante de um guerreiro Fremen"
          width={1400}
          height={1036}
          fetchPriority="high"
        />
        <div className="hero-scrim" aria-hidden="true" />
        <div className="hero-content">
          <p className="hero-quote">{data.quote}</p>
          <h1 id="hero-heading">{data.heroTitle}</h1>
          <p className="hero-subtitle">{data.heroSubtitle}</p>
          <div className="hero-actions">
            <button
              id="cta-start-round"
              type="button"
              className="btn btn-primary"
              onClick={onStartSimulatedRound}
            >
              Começar Rodada Guiada (10 passos)
            </button>
            <button
              id="cta-open-cards"
              type="button"
              className="btn"
              onClick={() => onOpenModule('cartas')}
            >
              Ver Anatomia da Carta
            </button>
          </div>
        </div>
      </section>

      <section className="section-stack" aria-labelledby="digital-heading">
        <div className="section-header">
          <span className="section-kicker">Preparação para o Duna: Imperium Digital</span>
          <h2 id="digital-heading">O essencial antes de clicar em Jogar</h2>
        </div>

        <div className="three-col-grid">
          {data.digitalSummary.map((item) => (
            <article key={item.title} className="surface-card">
              <h3 className="card-heading">{item.title}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="surface-card section-stack" aria-labelledby="starting-state-heading">
        <div className="starting-header-row">
          <div className="section-header">
            <span className="section-kicker">Início na Tela</span>
            <h2 id="starting-state-heading">Com o que você começa na partida</h2>
          </div>
          <img
            src={assetUrl(data.resourcesImage)}
            alt="Ícones oficiais dos recursos: Solari, Especiaria e Água"
            width={232}
            height={80}
            loading="lazy"
            className="resources-strip-img"
          />
        </div>

        <div className="stat-grid">
          {data.startingState.map((stat) => (
            <div key={stat.label} className="surface-inset stat-item">
              <span className="stat-label">{stat.label}</span>
              <strong className="stat-value">{stat.value}</strong>
              <p className="stat-note">{stat.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-stack" aria-labelledby="vp-heading">
        <div className="section-header">
          <span className="section-kicker">Objetivo · Corrida até 10 PV</span>
          <h2 id="vp-heading">De onde vêm os 10 Pontos de Vitória</h2>
        </div>
        <div className="vp-grid">
          {data.victoryPaths.map((path) => (
            <article key={path.title} className="surface-card vp-card">
              <div className="vp-card-top">
                <h3 className="card-heading">{path.title}</h3>
                <span className="tag tag-control">{path.points}</span>
              </div>
              <p>{path.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="surface-card section-stack" aria-labelledby="deck-heading">
        <div className="section-header">
          <span className="section-kicker">Baralho Inicial Igual para Todos</span>
          <h2 id="deck-heading">Suas 10 cartas da primeira rodada</h2>
          <p>
            Todo jogador começa com exatamente estas 10 cartas. Aos poucos você compra cartas mais
            fortes da Linha Imperial e exclui as mais fracas.
          </p>
        </div>

        <figure className="deck-banner">
          <img
            src={assetUrl(data.startingDeckImage)}
            alt="As sete cartas únicas do baralho inicial de Duna: Imperium"
            width={1100}
            height={211}
            loading="lazy"
          />
        </figure>

        <div className="starting-deck-grid">
          {data.startingDeck.map((card) => (
            <article key={card.id} className="surface-inset starting-card-item">
              <div className="starting-card-top">
                <div>
                  <h3 className="starting-card-name">
                    {card.namePt} <span className="qty-badge">×{card.quantity}</span>
                  </h3>
                  <span className="en-subtitle">{card.nameEn}</span>
                </div>
                <div className="mini-icons" aria-label="Ícones de Agente">
                  {card.agentIcons.length === 0 ? (
                    <span className="tag">Só Revelar</span>
                  ) : (
                    card.agentIcons.map((iconId) => {
                      const meta = AGENT_ICON_META[iconId]
                      return (
                        <img
                          key={iconId}
                          src={assetUrl(meta.icon)}
                          alt={meta.label}
                          title={meta.label}
                          width={26}
                          height={26}
                          loading="lazy"
                          className="mini-agent-icon"
                        />
                      )
                    })
                  )}
                </div>
              </div>
              <p className="card-rule-line">
                <strong>Agente:</strong> {card.agentEffect}
              </p>
              <p className="card-rule-line">
                <strong>Revelar:</strong> {card.revealEffect}
              </p>
              <p className="card-tip-line">{card.tip}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
