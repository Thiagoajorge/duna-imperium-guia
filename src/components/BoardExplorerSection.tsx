import { useMemo, useState } from 'react'
import type { AgentIconId, BoardRegion, BoardRegionId, BoardSpace, FactionData } from '../data/types'
import { assetUrl } from '../utils/assetUrl'
import { BoardZoomDialog } from './BoardZoomDialog'

export interface BoardExplorerSectionProps {
  regions: readonly BoardRegion[]
  spaces: readonly BoardSpace[]
  factions: readonly FactionData[]
  boardImage: string
  allianceTokensImage: string
}

const AGENT_ICON_FILTERS: readonly { id: AgentIconId; label: string; image: string }[] = [
  { id: 'imperador', label: 'Imperador', image: 'assets/base/icon-imperador.webp' },
  { id: 'guilda', label: 'Guilda Espacial', image: 'assets/base/icon-guilda.webp' },
  { id: 'bene-gesserit', label: 'Bene Gesserit', image: 'assets/base/icon-bene-gesserit.webp' },
  { id: 'fremen', label: 'Fremen', image: 'assets/base/icon-fremen.webp' },
  { id: 'landsraad', label: 'Landsraad', image: 'assets/base/icon-landsraad.webp' },
  { id: 'cidade', label: 'Cidade', image: 'assets/base/icon-cidade.webp' },
  { id: 'especiaria', label: 'Especiaria', image: 'assets/base/icon-especiaria.webp' },
]

interface InfluenceLabState {
  factionIndex: number
  levelA: number
  levelB: number
  allianceHolder: 'A' | 'B' | null
  bonusEarnedA: boolean
  bonusEarnedB: boolean
}

function updateInfluenceTrack(
  prev: InfluenceLabState,
  player: 'A' | 'B',
  delta: 1 | -1,
): InfluenceLabState {
  const nextA = player === 'A' ? Math.min(6, Math.max(0, prev.levelA + delta)) : prev.levelA
  const nextB = player === 'B' ? Math.min(6, Math.max(0, prev.levelB + delta)) : prev.levelB
  let holder = prev.allianceHolder

  if (player === 'A' && delta === 1) {
    if (nextA >= 4 && holder === null) holder = 'A'
    else if (holder === 'B' && nextA > nextB) holder = 'A'
  } else if (player === 'B' && delta === 1) {
    if (nextB >= 4 && holder === null) holder = 'B'
    else if (holder === 'A' && nextB > nextA) holder = 'B'
  } else if (delta === -1) {
    // Official FAQ rule on losing Influence while holding the Alliance token
    if (player === 'A' && holder === 'A') {
      if (prev.levelA === prev.levelB && nextB >= 4) holder = 'B'
      else if (nextA < 4) holder = nextB >= 4 ? 'B' : null
    } else if (player === 'B' && holder === 'B') {
      if (prev.levelB === prev.levelA && nextA >= 4) holder = 'A'
      else if (nextB < 4) holder = nextA >= 4 ? 'A' : null
    }
  }

  return {
    ...prev,
    levelA: nextA,
    levelB: nextB,
    allianceHolder: holder,
    bonusEarnedA: prev.bonusEarnedA || nextA >= 4,
    bonusEarnedB: prev.bonusEarnedB || nextB >= 4,
  }
}

export function BoardExplorerSection({
  regions,
  spaces,
  factions,
  boardImage,
  allianceTokensImage,
}: BoardExplorerSectionProps) {
  const [selectedRegion, setSelectedRegion] = useState<BoardRegionId | 'all'>('all')
  const [selectedIcon, setSelectedIcon] = useState<AgentIconId | 'all'>('all')
  const [onlyCombat, setOnlyCombat] = useState(false)
  const [onlyMaker, setOnlyMaker] = useState(false)
  const [onlyControl, setOnlyControl] = useState(false)
  const [zoomOpen, setZoomOpen] = useState(false)

  const [lab, setLab] = useState<InfluenceLabState>({
    factionIndex: 3, // Fremen default to showcase water/Sietch synergy
    levelA: 0,
    levelB: 0,
    allianceHolder: null,
    bonusEarnedA: false,
    bonusEarnedB: false,
  })

  const filteredSpaces = useMemo(() => {
    return spaces.filter((space) => {
      if (selectedRegion !== 'all' && space.regionId !== selectedRegion) return false
      if (selectedIcon !== 'all' && space.agentIcon !== selectedIcon) return false
      if (onlyCombat && !space.isCombatSpace) return false
      if (onlyMaker && !space.isMakerSpace) return false
      if (onlyControl && !space.controlBonus) return false
      return true
    })
  }, [spaces, selectedRegion, selectedIcon, onlyCombat, onlyMaker, onlyControl])

  const iconByAgentId = useMemo(
    () => new Map(AGENT_ICON_FILTERS.map((i) => [i.id, i])),
    [],
  )

  const regionById = useMemo(() => new Map(regions.map((r) => [r.id, r])), [regions])
  const selectedFaction = factions[lab.factionIndex] ?? factions[0]

  const vpA = (lab.levelA >= 2 ? 1 : 0) + (lab.allianceHolder === 'A' ? 1 : 0)
  const vpB = (lab.levelB >= 2 ? 1 : 0) + (lab.allianceHolder === 'B' ? 1 : 0)

  return (
    <div className="section-stack">
      <div className="section-header">
        <span className="section-kicker">Mapa Híbrido &amp; 22 Espaços do Jogo Base</span>
        <h1>Tabuleiro, 4 Facções e Recursos</h1>
        <p>
          Toque em uma das <strong>8 regiões no tabuleiro</strong> ou use os filtros abaixo para
          inspecionar custos, requisitos e recompensas de cada espaço.
        </p>
      </div>

      {/* Interactive Region Map */}
      <section className="surface-card section-stack" aria-labelledby="board-map-heading">
        <div className="board-toolbar">
          <div>
            <h2 id="board-map-heading">Mapa de Regiões Clicáveis</h2>
            <p className="muted-note">
              Cada carta só envia Agente para um espaço vazio com o mesmo ícone de Agente.
            </p>
          </div>
          <button
            id="btn-zoom-board"
            type="button"
            className="btn"
            onClick={() => setZoomOpen(true)}
          >
            Ampliar tabuleiro (zoom)
          </button>
        </div>

        <div className="board-map-shell">
          <div className="board-canvas">
            <img
              src={assetUrl(boardImage)}
              alt="Tabuleiro de Duna: Imperium dividido em 8 regiões clicáveis"
              width={1400}
              height={1400}
              loading="lazy"
              className="board-base-img"
            />
            {regions.map((region) => {
              const isSelected = selectedRegion === region.id
              return (
                <button
                  key={region.id}
                  type="button"
                  className={`board-region-hotspot ${isSelected ? 'is-selected' : ''} ${
                    region.labelAlign === 'bottom-left' ? 'align-bottom' : ''
                  }`}
                  style={{
                    left: `${region.bounds.left}%`,
                    top: `${region.bounds.top}%`,
                    width: `${region.bounds.width}%`,
                    height: `${region.bounds.height}%`,
                    borderColor: region.accentToken,
                    clipPath: region.clipPath,
                  }}
                  aria-label={`Explorar região ${region.namePt}`}
                  aria-pressed={isSelected}
                  onClick={() =>
                    setSelectedRegion((cur) => (cur === region.id ? 'all' : region.id))
                  }
                >
                  <span className="region-pill">{region.namePt}</span>
                </button>
              )
            })}
          </div>

          <div className="region-quick-list" aria-label="Atalhos das regiões">
            <button
              type="button"
              className="chip"
              aria-pressed={selectedRegion === 'all'}
              onClick={() => setSelectedRegion('all')}
            >
              Todas as regiões ({spaces.length})
            </button>
            {regions.map((region) => (
              <button
                key={region.id}
                type="button"
                className="chip"
                aria-pressed={selectedRegion === region.id}
                onClick={() =>
                  setSelectedRegion((cur) => (cur === region.id ? 'all' : region.id))
                }
              >
                <img
                  src={assetUrl(region.iconImage)}
                  alt=""
                  width={20}
                  height={20}
                  loading="lazy"
                  className="chip-icon"
                />
                <span>{region.namePt}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Filterable 22 Spaces Directory */}
      <section className="section-stack" aria-labelledby="spaces-dir-heading">
        <div className="spaces-dir-header">
          <div>
            <h2 id="spaces-dir-heading">Os 22 Espaços do Tabuleiro</h2>
            <p className="muted-note" aria-live="polite">
              {filteredSpaces.length} {filteredSpaces.length === 1 ? 'espaço exibido' : 'espaços exibidos'}
              {selectedRegion !== 'all' ? ` · Região: ${regionById.get(selectedRegion)?.namePt}` : ''}
            </p>
          </div>
          {(selectedRegion !== 'all' ||
            selectedIcon !== 'all' ||
            onlyCombat ||
            onlyMaker ||
            onlyControl) && (
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                setSelectedRegion('all')
                setSelectedIcon('all')
                setOnlyCombat(false)
                setOnlyMaker(false)
                setOnlyControl(false)
              }}
            >
              Limpar filtros
            </button>
          )}
        </div>

        <div className="filter-group">
          <div className="chip-row" aria-label="Filtrar por característica do espaço">
            <button
              type="button"
              className="chip"
              aria-pressed={onlyCombat}
              onClick={() => setOnlyCombat((v) => !v)}
            >
              Apenas Espaços de Combate
            </button>
            <button
              type="button"
              className="chip"
              aria-pressed={onlyControl}
              onClick={() => setOnlyControl((v) => !v)}
            >
              Com Bônus de Controle
            </button>
            <button
              type="button"
              className="chip"
              aria-pressed={onlyMaker}
              onClick={() => setOnlyMaker((v) => !v)}
            >
              Fabricantes (Especiaria Bônus)
            </button>
          </div>

          <div className="chip-row" aria-label="Filtrar por ícone de Agente">
            <button
              type="button"
              className="chip"
              aria-pressed={selectedIcon === 'all'}
              onClick={() => setSelectedIcon('all')}
            >
              Todos os 7 Ícones
            </button>
            {AGENT_ICON_FILTERS.map((icon) => (
              <button
                key={icon.id}
                type="button"
                className="chip"
                aria-pressed={selectedIcon === icon.id}
                onClick={() => setSelectedIcon((cur) => (cur === icon.id ? 'all' : icon.id))}
              >
                <img
                  src={assetUrl(icon.image)}
                  alt=""
                  width={20}
                  height={20}
                  loading="lazy"
                  className="chip-icon"
                />
                <span>{icon.label}</span>
              </button>
            ))}
          </div>
        </div>

        {filteredSpaces.length === 0 ? (
          <div className="surface-card empty-state">
            <p>Nenhum espaço combina com todos os filtros selecionados ao mesmo tempo.</p>
          </div>
        ) : (
          <div className="spaces-grid">
            {filteredSpaces.map((space) => {
              const iconInfo = iconByAgentId.get(space.agentIcon)
              const regionInfo = regionById.get(space.regionId)
              return (
                <article key={space.id} className="surface-card space-card">
                  <div className="space-card-top">
                    <div className="space-title-group">
                      {iconInfo && (
                        <img
                          src={assetUrl(iconInfo.image)}
                          alt={`Ícone ${iconInfo.label}`}
                          width={30}
                          height={30}
                          loading="lazy"
                          className="space-agent-icon"
                        />
                      )}
                      <div>
                        <h3 className="space-name">{space.namePt}</h3>
                        <span className="en-subtitle">
                          {space.nameEn} · {regionInfo?.namePt}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-tags">
                    {space.isCombatSpace && <span className="tag tag-combat">Espaço de Combate</span>}
                    {space.isMakerSpace && <span className="tag tag-maker">Fabricante</span>}
                    {space.controlBonus && <span className="tag tag-control">Controle</span>}
                    {space.oncePerGame && <span className="tag">Uma vez por jogo</span>}
                  </div>

                  <p className="space-meta-line">
                    <strong>Custo:</strong> {space.cost}
                  </p>
                  {space.requirement && (
                    <p className="callout-ibad">
                      <strong>Requisito:</strong> {space.requirement}
                    </p>
                  )}
                  <p className="space-meta-line">
                    <strong>Efeito:</strong> {space.rewards}
                  </p>
                  {space.controlBonus && (
                    <p className="space-meta-line">
                      <strong>Bônus de Controle:</strong> {space.controlBonus}
                    </p>
                  )}
                  {space.note && <p className="space-note">{space.note}</p>}
                </article>
              )
            })}
          </div>
        )}
      </section>

      {/* Interactive 0-6 Influence Track & Alliance Simulator */}
      <section className="surface-card section-stack" aria-labelledby="factions-lab-heading">
        <div className="factions-top-row">
          <div className="section-header">
            <span className="section-kicker">4 Facções &amp; Alianças</span>
            <h2 id="factions-lab-heading">Laboratório da Trilha de Influência (0 a 6)</h2>
            <p>
              Teste como funcionam o 1º PV em <strong>2 de Influência</strong>, o bônus permanente +{' '}
              <strong>Aliança (+1 PV) em 4</strong> e o roubo do marcador quando outro jogador
              ultrapassa o líder da trilha.
            </p>
          </div>
          <img
            src={assetUrl(allianceTokensImage)}
            alt="Os quatro marcadores oficiais de Aliança das Facções"
            width={536}
            height={122}
            loading="lazy"
            className="alliance-strip-img"
          />
        </div>

        <div className="chip-row" aria-label="Escolher Facção para inspecionar">
          {factions.map((faction, idx) => (
            <button
              key={faction.id}
              type="button"
              className="chip"
              aria-pressed={lab.factionIndex === idx}
              onClick={() =>
                setLab((prev) => ({
                  ...prev,
                  factionIndex: idx,
                }))
              }
            >
              <img
                src={assetUrl(faction.iconImage)}
                alt=""
                width={22}
                height={22}
                loading="lazy"
                className="chip-icon"
              />
              <span>{faction.namePt}</span>
            </button>
          ))}
        </div>

        <div className="faction-spotlight surface-inset">
          <div className="faction-spotlight-head">
            <img
              src={assetUrl(selectedFaction.iconImage)}
              alt={`Emblema ${selectedFaction.namePt}`}
              width={48}
              height={48}
              loading="lazy"
            />
            <div>
              <h3>
                {selectedFaction.namePt}{' '}
                <span className="en-subtitle">({selectedFaction.nameEn})</span>
              </h3>
              <p>{selectedFaction.loreShort}</p>
            </div>
          </div>
          <p className="space-meta-line">
            <strong>Bônus ao chegar em 4 de Influência:</strong> {selectedFaction.influence4Bonus}
          </p>
          <p className="space-note">{selectedFaction.playstyleHint}</p>
        </div>

        <div className="influence-track-visual" aria-label="Espaços 0 a 6 da Trilha de Influência">
          {[0, 1, 2, 3, 4, 5, 6].map((step) => (
            <div
              key={step}
              className={`track-cell ${step === 2 ? 'is-vp' : ''} ${step === 4 ? 'is-alliance' : ''}`}
            >
              <span className="track-num">{step}</span>
              <span className="track-milestone">
                {step === 2 ? '+1 PV' : step === 4 ? 'Bônus + Aliança' : step === 0 ? 'Início' : ''}
              </span>
              <div className="track-tokens">
                {lab.levelA === step && <span className="player-cube cube-a">A</span>}
                {lab.levelB === step && <span className="player-cube cube-b">B</span>}
              </div>
            </div>
          ))}
        </div>

        <div className="influence-controls-grid">
          <div className="surface-inset influence-player-box">
            <div className="influence-player-head">
              <strong>
                <span className="player-cube cube-a">A</span> Jogador A · Nível {lab.levelA}
              </strong>
              <span className="tag tag-control" data-testid="influence-status-a">
                {vpA} PV nesta trilha
              </span>
            </div>
            <div className="stepper-row">
              <button
                type="button"
                className="btn"
                aria-label="Recuar Jogador A"
                disabled={lab.levelA === 0}
                onClick={() => setLab((prev) => updateInfluenceTrack(prev, 'A', -1))}
              >
                −1 Influência
              </button>
              <button
                type="button"
                className="btn btn-primary"
                aria-label="Avançar Jogador A"
                disabled={lab.levelA === 6}
                onClick={() => setLab((prev) => updateInfluenceTrack(prev, 'A', 1))}
              >
                +1 Influência
              </button>
            </div>
            {lab.bonusEarnedA && (
              <p className="space-note">
                Bônus do nível 4 já coletado ({selectedFaction.influence4Bonus}) — você não devolve
                mesmo se cair depois.
              </p>
            )}
          </div>

          <div className="surface-inset influence-player-box">
            <div className="influence-player-head">
              <strong>
                <span className="player-cube cube-b">B</span> Jogador B · Nível {lab.levelB}
              </strong>
              <span className="tag tag-control" data-testid="influence-status-b">
                {vpB} PV nesta trilha
              </span>
            </div>
            <div className="stepper-row">
              <button
                type="button"
                className="btn"
                aria-label="Recuar Jogador B"
                disabled={lab.levelB === 0}
                onClick={() => setLab((prev) => updateInfluenceTrack(prev, 'B', -1))}
              >
                −1 Influência
              </button>
              <button
                type="button"
                className="btn btn-primary"
                aria-label="Avançar Jogador B"
                disabled={lab.levelB === 6}
                onClick={() => setLab((prev) => updateInfluenceTrack(prev, 'B', 1))}
              >
                +1 Influência
              </button>
            </div>
            {lab.bonusEarnedB && (
              <p className="space-note">
                Bônus do nível 4 já coletado ({selectedFaction.influence4Bonus}).
              </p>
            )}
          </div>
        </div>

        <div className="callout-warn alliance-summary-bar" data-testid="alliance-holder" aria-live="polite">
          <strong>Marcador de Aliança ({selectedFaction.namePt}):</strong>{' '}
          {lab.allianceHolder === null
            ? 'No tabuleiro — o primeiro jogador a atingir 4 de Influência conquista +1 PV.'
            : `Com o Jogador ${lab.allianceHolder} (+1 PV adicional). O oponente só rouba se passar para um espaço ACIMA (ou se o dono perder Influência estando empatado).`}
        </div>
      </section>

      <BoardZoomDialog
        open={zoomOpen}
        boardImage={boardImage}
        onClose={() => setZoomOpen(false)}
      />
    </div>
  )
}
