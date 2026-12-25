import { useMemo, useState } from 'react'
import type { CombatPreset, CombatUnitType, PhaseSummary } from '../data/types'
import { resolveCombat } from '../engine/combatSimulator'
import type { PlayerCombatInput } from '../engine/combatSimulator'

export interface PhasesAndCombatSectionProps {
  phases: readonly PhaseSummary[]
  tiebreakers: readonly string[]
  unitTypes: readonly CombatUnitType[]
  presets: readonly CombatPreset[]
  onStartSimulatedRound: () => void
}

function buildFourPlayerRoster(preset: CombatPreset): PlayerCombatInput[] {
  const base = preset.players.map((p) => ({
    ...p,
    units: { ...p.units },
  }))
  if (base.length < 4) {
    base.push({
      id: 'p4',
      name: 'Casa Corrino',
      units: { troop: 1 },
      swords: 0,
      intrigueBonus: 0,
    })
  }
  return base
}

function rewardLabel(tier: 1 | 2 | 3 | null, tied: boolean): string {
  if (tier === 1) return '1ª Recompensa · Vencedor'
  if (tier === 2) return tied ? '2ª Recompensa (empate no 1º)' : '2ª Recompensa'
  if (tier === 3) return tied ? '3ª Recompensa (empate no 2º)' : '3ª Recompensa'
  return 'Sem recompensa'
}

export function PhasesAndCombatSection({
  phases,
  tiebreakers,
  unitTypes,
  presets,
  onStartSimulatedRound,
}: PhasesAndCombatSectionProps) {
  const initialPreset = presets[0]
  const [activePresetId, setActivePresetId] = useState<string>(initialPreset.id)
  const [playerCount, setPlayerCount] = useState<3 | 4>(initialPreset.playerCount)
  const [players, setPlayers] = useState<PlayerCombatInput[]>(() =>
    buildFourPlayerRoster(initialPreset),
  )

  const applyPreset = (preset: CombatPreset) => {
    setActivePresetId(preset.id)
    setPlayerCount(preset.playerCount)
    setPlayers(buildFourPlayerRoster(preset))
  }

  const updatePlayerUnit = (playerId: string, unitId: string, delta: number) => {
    setActivePresetId('custom')
    setPlayers((prev) =>
      prev.map((p) => {
        if (p.id !== playerId) return p
        const current = p.units[unitId] ?? 0
        return {
          ...p,
          units: {
            ...p.units,
            [unitId]: Math.min(12, Math.max(0, current + delta)),
          },
        }
      }),
    )
  }

  const updatePlayerField = (
    playerId: string,
    field: 'swords' | 'intrigueBonus',
    delta: number,
  ) => {
    setActivePresetId('custom')
    setPlayers((prev) =>
      prev.map((p) => {
        if (p.id !== playerId) return p
        const min = field === 'swords' ? 0 : -6
        const max = field === 'swords' ? 12 : 12
        return {
          ...p,
          [field]: Math.min(max, Math.max(min, p[field] + delta)),
        }
      }),
    )
  }

  const resolution = useMemo(
    () => resolveCombat(players, playerCount, unitTypes),
    [players, playerCount, unitTypes],
  )

  return (
    <div className="section-stack">
      <div className="section-header">
        <span className="section-kicker">Estrutura da Rodada</span>
        <h1>As 5 Fases &amp; Simulador de Combate</h1>
        <p>
          Toda rodada de Duna: Imperium segue exatamente estas 5 fases na ordem. Ao final desta
          página, teste o simulador para dominar o cálculo de força e empates.
        </p>
      </div>

      {/* 5 Phases Timeline */}
      <ol className="phases-list">
        {phases.map((phase) => (
          <li key={phase.number} className="surface-card phase-card">
            <div className="phase-head">
              <span className="phase-number">{phase.number}</span>
              <div>
                <h2>{phase.namePt}</h2>
                <span className="en-subtitle">{phase.nameEn}</span>
              </div>
            </div>
            <p className="phase-lead">{phase.shortRule}</p>
            <ul className="clean-list">
              {phase.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
            <p className="callout-warn">
              <strong>Fique atento:</strong> {phase.watchOut}
            </p>
          </li>
        ))}
      </ol>

      {/* Interactive Combat & Tie Simulator */}
      <section className="surface-card section-stack" aria-labelledby="combat-sim-heading">
        <div className="section-header">
          <span className="section-kicker">Laboratório Interativo · Fase 3</span>
          <h2 id="combat-sim-heading">Simulador de Combate e Empates</h2>
          <p>
            Cada tropa no Conflito vale <strong>2 de força</strong> e cada espada revelada vale{' '}
            <strong>1</strong> — mas sem ao menos 1 tropa no Conflito sua força é sempre{' '}
            <strong>0</strong>.
          </p>
        </div>

        <div className="sim-toolbar">
          <div className="chip-row" aria-label="Número de jogadores">
            <button
              type="button"
              className="chip"
              aria-pressed={playerCount === 3}
              onClick={() => setPlayerCount(3)}
            >
              3 jogadores (1º e 2º)
            </button>
            <button
              type="button"
              className="chip"
              aria-pressed={playerCount === 4}
              onClick={() => setPlayerCount(4)}
            >
              4 jogadores (1º, 2º e 3º)
            </button>
          </div>

          <div className="chip-row" aria-label="Cenários prontos">
            {presets.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className="chip"
                aria-pressed={activePresetId === preset.id}
                onClick={() => applyPreset(preset)}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="sim-players-grid">
          {players.slice(0, playerCount).map((player) => {
            const result = resolution.entries.find((e) => e.id === player.id)!
            const zeroTrapActive =
              !result.hasTroops && (player.swords > 0 || player.intrigueBonus !== 0)
            return (
              <article
                key={player.id}
                className={`surface-inset sim-player-card ${result.rewardTier === 1 ? 'is-winner' : ''}`}
              >
                <div className="sim-player-head">
                  <h3>{player.name}</h3>
                  <span className="sim-strength-badge" aria-label={`Força total ${result.strength}`}>
                    Força {result.strength}
                  </span>
                </div>

                <div className="sim-controls-list">
                  {unitTypes.map((unit) => {
                    const qty = player.units[unit.id] ?? 0
                    return (
                      <div key={unit.id} className="sim-control-row">
                        <span>
                          {unit.labelPt} <small>(×{unit.strength})</small>
                        </span>
                        <div className="mini-stepper">
                          <button
                            type="button"
                            className="step-btn"
                            aria-label={`Diminuir ${unit.labelPt} de ${player.name}`}
                            disabled={qty === 0}
                            onClick={() => updatePlayerUnit(player.id, unit.id, -1)}
                          >
                            −
                          </button>
                          <strong className="step-val">{qty}</strong>
                          <button
                            type="button"
                            className="step-btn"
                            aria-label={`Aumentar ${unit.labelPt} de ${player.name}`}
                            onClick={() => updatePlayerUnit(player.id, unit.id, 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    )
                  })}

                  <div className="sim-control-row">
                    <span>
                      Espadas reveladas <small>(×1)</small>
                    </span>
                    <div className="mini-stepper">
                      <button
                        type="button"
                        className="step-btn"
                        aria-label={`Diminuir espadas de ${player.name}`}
                        disabled={player.swords === 0}
                        onClick={() => updatePlayerField(player.id, 'swords', -1)}
                      >
                        −
                      </button>
                      <strong className="step-val">{player.swords}</strong>
                      <button
                        type="button"
                        className="step-btn"
                        aria-label={`Aumentar espadas de ${player.name}`}
                        onClick={() => updatePlayerField(player.id, 'swords', 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="sim-control-row">
                    <span>
                      Intriga de Combate <small>(+/-)</small>
                    </span>
                    <div className="mini-stepper">
                      <button
                        type="button"
                        className="step-btn"
                        aria-label={`Diminuir bônus de intriga de ${player.name}`}
                        onClick={() => updatePlayerField(player.id, 'intrigueBonus', -1)}
                      >
                        −
                      </button>
                      <strong className="step-val">
                        {player.intrigueBonus > 0
                          ? `+${player.intrigueBonus}`
                          : player.intrigueBonus}
                      </strong>
                      <button
                        type="button"
                        className="step-btn"
                        aria-label={`Aumentar bônus de intriga de ${player.name}`}
                        onClick={() => updatePlayerField(player.id, 'intrigueBonus', 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {zeroTrapActive && (
                  <p className="callout-warn">
                    Sem tropas no Conflito → Força 0 (espadas e Intrigas são ignoradas).
                  </p>
                )}

                <div
                  className={`sim-reward-pill ${result.rewardTier ? `tier-${result.rewardTier}` : 'tier-none'}`}
                >
                  {rewardLabel(result.rewardTier, result.tied)}
                </div>
              </article>
            )
          })}
        </div>

        <div className="callout-ibad" data-testid="combat-summary" aria-live="polite">
          <strong>Resultado:</strong> {resolution.summaryPt}
        </div>
      </section>

      {/* Endgame Tiebreakers */}
      <section className="surface-card tiebreaker-banner" aria-labelledby="tiebreaker-heading">
        <div>
          <span className="section-kicker">Fim de Jogo (10+ PV ou Baralho de Conflito vazio)</span>
          <h2 id="tiebreaker-heading">Critérios de desempate em Pontos de Vitória</h2>
          <ol className="tiebreaker-pills">
            {tiebreakers.map((item, idx) => (
              <li key={item} className="tag tag-control">
                {idx + 1}. {item}
              </li>
            ))}
          </ol>
        </div>
        <button type="button" className="btn btn-primary" onClick={onStartSimulatedRound}>
          Ver as 5 fases na Rodada Guiada
        </button>
      </section>
    </div>
  )
}
