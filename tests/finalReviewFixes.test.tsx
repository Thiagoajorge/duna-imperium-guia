import fs from 'node:fs'
import path from 'node:path'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import App from '../src/App'
import { BoardExplorerSection } from '../src/components/BoardExplorerSection'
import { CardAnatomySection } from '../src/components/CardAnatomySection'
import { GlossaryFaqSection } from '../src/components/GlossaryFaqSection'
import { BASE_EDITION } from '../src/data/registry'
import { resolveGuideData } from '../src/data/resolveGuideData'
import { saveRoundProgress } from '../src/engine/roundProgress'

const data = resolveGuideData(BASE_EDITION, [])

describe('Final review Important findings regression tests', () => {
  beforeEach(() => {
    window.localStorage.clear()
    window.location.hash = ''
  })

  it('Finding #1: skip-to-content link focuses main without hijacking route back to inicio', async () => {
    const user = userEvent.setup()
    window.location.hash = '#/consulta/tabuleiro'
    render(<App />)

    expect(screen.getByRole('heading', { name: /Tabuleiro, 4 Facções e Recursos/i })).toBeInTheDocument()

    const skipLink = screen.getByRole('link', { name: /Pular para o conteúdo/i })
    await user.click(skipLink)

    const main = document.getElementById('conteudo-principal')
    expect(main).toHaveAttribute('tabindex', '-1')
    expect(document.activeElement).toBe(main)
    expect(screen.getByRole('heading', { name: /Tabuleiro, 4 Facções e Recursos/i })).toBeInTheDocument()
  })

  it('Finding #2: AppShell Rodada Guiada href matches resumed step and direct #/rodada/1 stays synced', async () => {
    const user = userEvent.setup()
    saveRoundProgress({ stepIndex: 4, answeredChallenges: {} })
    window.location.hash = '#/consulta/cartas'

    render(<App />)

    const roundLinks = screen.getAllByRole('link', { name: /Rodada Guiada/i })
    expect(roundLinks[0]).toHaveAttribute('href', '#/rodada/5')

    await user.click(roundLinks[0])
    expect(screen.getByText(/Passo 5 de 10/i)).toBeInTheDocument()
  })

  it('Finding #2b: direct load at #/rodada/1 overrides stale saved stepIndex in localStorage', async () => {
    const user = userEvent.setup()
    saveRoundProgress({ stepIndex: 4, answeredChallenges: {} })
    window.location.hash = '#/rodada/1'

    render(<App />)
    expect(screen.getByText(/Passo 1 de 10/i)).toBeInTheDocument()

    // Navigate to Consulta and back to Rodada Guiada — should stay on Step 1, not jump to Step 5
    await user.click(screen.getAllByRole('link', { name: /Consulta/i })[0])
    await user.click(screen.getAllByRole('link', { name: /Rodada Guiada/i })[0])
    expect(screen.getByText(/Passo 1 de 10/i)).toBeInTheDocument()
  })

  it('Finding #3: bilingual search matches suggested term emboscada and Digital term heighliner', async () => {
    const user = userEvent.setup()
    render(<GlossaryFaqSection items={data.glossaryFaq} boardSpaces={data.boardSpaces} />)

    const search = screen.getByRole('searchbox')

    for (const term of ['persuasao', 'trash', 'foldspace', 'alliance', 'emboscada', 'heighliner']) {
      await user.clear(search)
      await user.type(search, term)
      expect(
        screen.queryByText(/Nenhum resultado encontrado/i),
        `Expected results for suggested/bilingual search term "${term}"`,
      ).not.toBeInTheDocument()
    }
  })

  it('Finding #4: Cidades de Duna and Desertos & Fabricantes use non-overlapping diagonal clip paths', () => {
    render(
      <BoardExplorerSection
        regions={data.boardRegions}
        spaces={data.boardSpaces}
        factions={data.factions}
        boardImage={data.boardImage}
        allianceTokensImage={data.allianceTokensImage}
      />,
    )

    const cidadesBtn = screen.getByRole('button', { name: /Explorar região Cidades de Duna/i })
    const desertoBtn = screen.getByRole('button', { name: /Explorar região Desertos & Fabricantes/i })
    expect(cidadesBtn.style.clipPath).toContain('polygon(')
    expect(desertoBtn.style.clipPath).toContain('polygon(')
  })

  it('Finding #5: CardAnatomySection tablist supports roving tabIndex, Arrow keys, and focusable tabpanel', async () => {
    const user = userEvent.setup()
    render(<CardAnatomySection data={data.cardAnatomy} />)

    const agentTab = screen.getByRole('tab', { name: /Turno do Agente/i })
    const revealTab = screen.getByRole('tab', { name: /Turno de Revelar/i })
    const panel = screen.getByRole('tabpanel')

    expect(agentTab).toHaveAttribute('tabindex', '0')
    expect(revealTab).toHaveAttribute('tabindex', '-1')
    expect(panel).toHaveAttribute('tabindex', '0')

    agentTab.focus()
    await user.keyboard('{ArrowRight}')
    expect(revealTab).toHaveAttribute('aria-selected', 'true')
    expect(revealTab).toHaveAttribute('tabindex', '0')
    expect(document.activeElement).toBe(revealTab)

    await user.keyboard('{ArrowLeft}')
    expect(agentTab).toHaveAttribute('aria-selected', 'true')
    expect(document.activeElement).toBe(agentTab)
  })

  it('Finding #6: mobile 375px tap-target floor (>=44px) and overflow-safe strips are defined in CSS', () => {
    const stylesDir = path.resolve(import.meta.dirname, '..', 'src', 'styles')
    const part1 = fs.readFileSync(path.join(stylesDir, 'modules-part1.css'), 'utf-8')
    const part2 = fs.readFileSync(path.join(stylesDir, 'modules-part2.css'), 'utf-8')
    const simRound = fs.readFileSync(path.join(stylesDir, 'simulated-round.css'), 'utf-8')

    expect(part2).toMatch(/\.step-btn\s*\{[^}]*min-width:\s*var\(--tap-min\)/s)
    expect(part2).toMatch(/\.step-btn\s*\{[^}]*min-height:\s*var\(--tap-min\)/s)
    expect(part1).toMatch(/\.influence-track-visual\s*\{[^}]*overflow-x:\s*auto/s)
    expect(simRound).toMatch(/\.phase-progress-strip\s*\{[^}]*overflow-x:\s*auto/s)
  })
})
