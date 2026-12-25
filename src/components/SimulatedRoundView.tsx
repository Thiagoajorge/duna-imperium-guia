import type { ConsultModuleId, SimulatedRoundStep } from '../data/types'
import { assetUrl } from '../utils/assetUrl'

export interface SimulatedRoundViewProps {
  steps: readonly SimulatedRoundStep[]
  stepIndex: number
  answeredChallenges: Record<string, string>
  onStepChange: (nextStepIndex: number) => void
  onAnswerChallenge: (stepId: string, optionId: string) => void
  onOpenConsultModule: (module: ConsultModuleId) => void
  onReset: () => void
}

const PHASE_STEPS = [
  { num: 1, label: '1. Início' },
  { num: 2, label: '2. Turnos' },
  { num: 3, label: '3. Combate' },
  { num: 4, label: '4. Fabricantes' },
  { num: 5, label: '5. Chamar' },
] as const

export function SimulatedRoundView({
  steps,
  stepIndex,
  answeredChallenges,
  onStepChange,
  onAnswerChallenge,
  onOpenConsultModule,
  onReset,
}: SimulatedRoundViewProps) {
  const safeIndex = Math.min(Math.max(0, stepIndex), steps.length - 1)
  const current = steps[safeIndex]
  const totalSteps = steps.length
  const selectedOptionId = current.challenge ? answeredChallenges[current.id] : undefined
  const selectedOption = current.challenge?.options.find((o) => o.id === selectedOptionId)

  const totalChallenges = steps.filter((s) => Boolean(s.challenge)).length
  const solvedCount = steps.filter((s) => {
    if (!s.challenge) return false
    const picked = answeredChallenges[s.id]
    return s.challenge.options.some((o) => o.id === picked && o.isCorrect)
  }).length

  return (
    <div className="section-stack">
      <div className="round-top-bar">
        <div className="section-header">
          <span className="section-kicker">Aprender na Prática · Exemplo Oficial do Manual</span>
          <h1>Rodada Guiada Passo a Passo</h1>
          <p>
            Acompanhe João, Abgail e Denis ao longo de uma rodada completa — da Fase 1 à Fase 5 —
            testando as decisões-chave pelo caminho.
          </p>
        </div>

        <div className="round-meta-actions">
          <span className="tag tag-control">
            Passo {safeIndex + 1} de {totalSteps}
          </span>
          <span className="tag">
            Desafios acertados: {solvedCount}/{totalChallenges}
          </span>
          <button type="button" className="btn btn-ghost" onClick={onReset}>
            Reiniciar rodada
          </button>
        </div>
      </div>

      {/* 5-Phase Indicator */}
      <ol className="phase-progress-strip" aria-label="Progresso pelas 5 fases">
        {PHASE_STEPS.map((ph) => {
          const state =
            ph.num < current.phaseNumber
              ? 'is-done'
              : ph.num === current.phaseNumber
                ? 'is-current'
                : 'is-upcoming'
          return (
            <li key={ph.num} className={`phase-pill ${state}`}>
              {ph.label}
            </li>
          )
        })}
      </ol>

      {/* Stepper Jump Bar */}
      <div className="step-dots-row" aria-label="Pular para passo específico">
        {steps.map((step, idx) => {
          const isCurrent = idx === safeIndex
          const hasSolvedChallenge =
            step.challenge &&
            step.challenge.options.some(
              (o) => o.id === answeredChallenges[step.id] && o.isCorrect,
            )
          return (
            <button
              key={step.id}
              type="button"
              className={`step-dot ${isCurrent ? 'is-current' : ''} ${hasSolvedChallenge ? 'is-solved' : ''}`}
              aria-current={isCurrent ? 'step' : undefined}
              aria-label={`Ir para passo ${idx + 1}: ${step.title}`}
              onClick={() => onStepChange(idx)}
            >
              {idx + 1}
            </button>
          )
        })}
      </div>

      {/* Main Step Card + Live Table Snapshot */}
      <div className="round-layout">
        <article className="surface-card round-story-card section-stack">
          <div className="story-header">
            <div className="space-tags">
              <span className="tag tag-maker">{current.phaseLabel}</span>
              <span className="tag">{current.actor}</span>
            </div>
            <h2>{current.title}</h2>
          </div>

          {current.image && (
            <figure className="round-card-figure">
              <img
                src={assetUrl(current.image)}
                alt={current.imageAlt ?? current.title}
                loading="lazy"
                className="round-card-img"
              />
            </figure>
          )}

          <p className="round-narrative">{current.narrative}</p>

          <div className="callout-ibad">
            <strong>Ponto-chave:</strong> {current.ruleSpotlight}
          </div>

          {current.challenge && (
            <section className="surface-inset challenge-box" aria-labelledby="challenge-heading">
              <span className="section-kicker">Teste rápido de compreensão</span>
              <h3 id="challenge-heading">{current.challenge.question}</h3>
              <div className="challenge-options">
                {current.challenge.options.map((opt) => {
                  const isPicked = selectedOptionId === opt.id
                  const statusClass = !isPicked
                    ? ''
                    : opt.isCorrect
                      ? 'is-correct'
                      : 'is-wrong'
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      className={`challenge-option ${statusClass}`}
                      aria-pressed={isPicked}
                      onClick={() => onAnswerChallenge(current.id, opt.id)}
                    >
                      {opt.label}
                    </button>
                  )
                })}
              </div>
              {selectedOption && (
                <div
                  className={`challenge-feedback ${selectedOption.isCorrect ? 'is-correct' : 'is-wrong'}`}
                  aria-live="polite"
                >
                  <strong>{selectedOption.isCorrect ? 'Acertou!' : 'Quase lá:'}</strong>{' '}
                  {selectedOption.feedback}
                </div>
              )}
            </section>
          )}

          <div className="round-controls-bar">
            <button
              type="button"
              className="btn"
              disabled={safeIndex === 0}
              onClick={() => onStepChange(safeIndex - 1)}
            >
              ← Passo anterior
            </button>

            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => onOpenConsultModule(current.consultLink.module)}
            >
              {current.consultLink.label}
            </button>

            {safeIndex < totalSteps - 1 ? (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onStepChange(safeIndex + 1)}
              >
                Próximo passo →
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onOpenConsultModule('inicio')}
              >
                Voltar à Consulta
              </button>
            )}
          </div>
        </article>

        {/* Live Table State Snapshot */}
        <aside className="surface-card table-state-panel" aria-labelledby="table-state-heading">
          <div className="section-header">
            <span className="section-kicker">Estado Vivo da Mesa</span>
            <h2 id="table-state-heading" className="table-state-title">
              Resumo deste momento
            </h2>
          </div>

          <div className="surface-inset table-meta-box">
            <p className="space-meta-line">
              <strong>Conflito:</strong> {current.tableSnapshot.conflictTitle}
            </p>
            <p className="space-meta-line">
              <strong>Primeiro Jogador:</strong> {current.tableSnapshot.firstPlayer}
            </p>
          </div>

          <div className="players-snapshot-list">
            {current.tableSnapshot.players.map((player) => (
              <div
                key={player.name}
                className={`surface-inset player-snapshot-card ${player.highlight ? 'has-highlight' : ''}`}
              >
                <div className="player-snap-top">
                  <strong>{player.name}</strong>
                  <span className="tag tag-control">{player.vp} PV</span>
                </div>
                {player.highlight && <p className="snap-highlight">{player.highlight}</p>}
                <dl className="snap-stats">
                  <div>
                    <dt>Guarnição</dt>
                    <dd>{player.garrison}</dd>
                  </div>
                  <div>
                    <dt>Conflito</dt>
                    <dd>{player.conflictTroops}</dd>
                  </div>
                  <div>
                    <dt>Força</dt>
                    <dd className="force-val">{player.combatStrength}</dd>
                  </div>
                  <div>
                    <dt>Solari</dt>
                    <dd>{player.solari}</dd>
                  </div>
                  <div>
                    <dt>Especiaria</dt>
                    <dd>{player.spice}</dd>
                  </div>
                  <div>
                    <dt>Água</dt>
                    <dd>{player.water}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>

          <div className="surface-inset maker-snapshot">
            <span className="stat-label">Especiaria Bônus nos Fabricantes</span>
            <div className="maker-chips">
              <span className="tag tag-maker">
                Grande Chã: +{current.tableSnapshot.makerBonus.grandeCha}
              </span>
              <span className="tag tag-maker">
                Bacia Hagga: +{current.tableSnapshot.makerBonus.baciaHagga}
              </span>
              <span className="tag tag-maker">
                Bacia Imperial: +{current.tableSnapshot.makerBonus.baciaImperial}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
