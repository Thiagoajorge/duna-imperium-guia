import type { BaseEditionData, IntrigueTypeInfo, StrategyTip } from '../data/types'
import { assetUrl } from '../utils/assetUrl'

export interface IntrigueAndLeadersSectionProps {
  intrigueImage: string
  intrigueTypes: readonly IntrigueTypeInfo[]
  leaders: BaseEditionData['leaders']
  strategyTips: readonly StrategyTip[]
}

export function IntrigueAndLeadersSection({
  intrigueImage,
  intrigueTypes,
  leaders,
  strategyTips,
}: IntrigueAndLeadersSectionProps) {
  return (
    <div className="section-stack">
      <div className="section-header">
        <span className="section-kicker">Subterfúgio, Casas Maiores e Estratégia</span>
        <h1>Cartas de Intriga, Líderes &amp; Dicas</h1>
        <p>
          Entenda quando cada Carta de Intriga pode virar a mesa, quais Líderes são ideais para a
          primeira partida e os hábitos estratégicos recomendados pelo manual oficial.
        </p>
      </div>

      {/* Intrigue Cards */}
      <section className="surface-card section-stack" aria-labelledby="intrigue-heading">
        <div className="section-header">
          <span className="section-kicker">3 Tipos de Cartas de Intriga</span>
          <h2 id="intrigue-heading">Mantidas em segredo até a hora certa</h2>
          <p>
            Você recebe Cartas de Intriga principalmente em <strong>Cartago</strong>,{' '}
            <strong>Conspirar</strong> e <strong>Segredos</strong>. Elas ficam separadas do seu
            baralho e nunca ocupam espaço na sua mão de 5 cartas.
          </p>
        </div>

        <figure className="intrigue-showcase">
          <img
            src={assetUrl(intrigueImage)}
            alt="Três exemplos oficiais de Cartas de Intriga: Contratação Calculada (Trama), Emboscada (Combate) e Monopolize o Mercado (Fim de Jogo)"
            width={680}
            height={316}
            loading="lazy"
          />
        </figure>

        <div className="three-col-grid">
          {intrigueTypes.map((item) => (
            <article key={item.id} className="surface-inset intrigue-type-card">
              <div className="intrigue-type-head">
                <h3>{item.namePt}</h3>
                <span className="tag tag-en">{item.nameEn}</span>
              </div>
              <p className="space-meta-line">
                <strong>Quando jogar:</strong> {item.whenToPlay}
              </p>
              <p className="space-meta-line">
                <strong>Exemplo:</strong> {item.exampleCard} — {item.exampleSummary}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Leaders & Signet Ring */}
      <section className="surface-card section-stack" aria-labelledby="leaders-heading">
        <div className="section-header">
          <span className="section-kicker">Anatomia do Líder &amp; Anel do Sinete</span>
          <h2 id="leaders-heading">Como funcionam os Líderes</h2>
          <p>{leaders.anatomyExplanation}</p>
        </div>

        <figure className="leader-showcase">
          <img
            src={assetUrl(leaders.anatomyImage)}
            alt="Duque Leto Atreides ao lado da carta Anel do Sinete demonstrando a habilidade passiva à esquerda e a habilidade do Anel do Sinete à direita"
            width={758}
            height={356}
            loading="lazy"
          />
        </figure>

        <div className="section-header">
          <h3>4 Líderes recomendados para sua 1ª partida (1 ícone de complexidade)</h3>
        </div>

        <div className="two-col-grid">
          {leaders.recommendedBeginners.map((leader) => (
            <article key={leader.id} className="surface-inset leader-card">
              <div className="leader-card-top">
                <div>
                  <h4>{leader.namePt}</h4>
                  {leader.nameEn !== leader.namePt && (
                    <span className="en-subtitle">{leader.nameEn}</span>
                  )}
                </div>
                <span className="tag tag-control" aria-label="Complexidade 1 de 3">
                  ◆ Iniciante
                </span>
              </div>
              <p className="space-meta-line">{leader.note}</p>
            </article>
          ))}
        </div>

        <div className="section-header">
          <h3>Notas oficiais do manual e FAQ sobre outros Líderes do jogo base</h3>
        </div>
        <div className="two-col-grid">
          {leaders.officialNotes.map((leader) => (
            <article key={leader.id} className="surface-inset leader-card">
              <div className="leader-card-top">
                <div>
                  <h4>{leader.namePt}</h4>
                  {leader.nameEn !== leader.namePt && (
                    <span className="en-subtitle">{leader.nameEn}</span>
                  )}
                </div>
                <span className="tag" aria-label={`Complexidade ${leader.complexityIcons} de 3`}>
                  {'◆'.repeat(leader.complexityIcons)} Complexidade {leader.complexityIcons}
                </span>
              </div>
              <p className="space-meta-line">{leader.note}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Official Strategy Tips */}
      <section className="section-stack" aria-labelledby="tips-heading">
        <div className="section-header">
          <span className="section-kicker">Manual Oficial · Página 14</span>
          <h2 id="tips-heading">Dicas estratégicas para jogar bem desde a 1ª partida</h2>
        </div>

        <div className="two-col-grid">
          {strategyTips.map((tip) => (
            <article key={tip.id} className="surface-card">
              <h3 className="card-heading">{tip.title}</h3>
              <p>{tip.body}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
