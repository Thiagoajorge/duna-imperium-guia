import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { BoardExplorerSection } from '../src/components/BoardExplorerSection'
import { CardAnatomySection } from '../src/components/CardAnatomySection'
import { OverviewSection } from '../src/components/OverviewSection'
import { BASE_EDITION } from '../src/data/registry'
import { resolveGuideData } from '../src/data/resolveGuideData'

const data = resolveGuideData(BASE_EDITION, [])

describe('Consultation Modules Part 1', () => {
  it('OverviewSection renders LCP hero image with fetchpriority=high, 10 starting cards, and CTA to Simulated Round', async () => {
    const user = userEvent.setup()
    const onStartRound = vi.fn()
    const onOpenModule = vi.fn()

    render(
      <OverviewSection
        data={data.overview}
        onStartSimulatedRound={onStartRound}
        onOpenModule={onOpenModule}
      />,
    )

    const heroImg = screen.getByRole('img', { name: /Verme da areia/i })
    expect(heroImg).toHaveAttribute('fetchpriority', 'high')
    expect(heroImg).not.toHaveAttribute('loading', 'lazy')

    expect(
      screen.getByRole('heading', { name: /De onde vêm os 10 Pontos de Vitória/i }),
    ).toBeInTheDocument()
    expect(screen.getByText(/Argumento Convincente/i)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Anel do Sinete/i })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Começar Rodada Guiada/i }))
    expect(onStartRound).toHaveBeenCalledTimes(1)
  })

  it('CardAnatomySection lets users inspect A-G hotspots and toggle Agent Turn vs Reveal Turn', async () => {
    const user = userEvent.setup()
    render(<CardAnatomySection data={data.cardAnatomy} />)

    const agentTab = screen.getByRole('tab', { name: /Turno do Agente/i })
    const revealTab = screen.getByRole('tab', { name: /Turno de Revelar/i })
    expect(agentTab).toHaveAttribute('aria-selected', 'true')
    expect(within(screen.getByRole('tabpanel')).getByText(/comprar 2 cartas/i)).toBeInTheDocument()

    await user.click(revealTab)
    expect(revealTab).toHaveAttribute('aria-selected', 'true')
    expect(
      within(screen.getByRole('tabpanel')).getByText(/\+3 Persuasão e \+1 Espada/i),
    ).toBeInTheDocument()

    const hotspotG = screen.getByRole('button', { name: /G — Efeito ao Adquirir/i })
    await user.click(hotspotG)
    expect(screen.getByText(/UMA única vez no momento em que você compra/i)).toBeInTheDocument()
  })

  it('BoardExplorerSection filters all 22 spaces by region/combat, opens native zoom dialog, and simulates Influence & Alliance theft', async () => {
    const user = userEvent.setup()
    render(
      <BoardExplorerSection
        regions={data.boardRegions}
        spaces={data.boardSpaces}
        factions={data.factions}
        boardImage={data.boardImage}
        allianceTokensImage={data.allianceTokensImage}
      />,
    )

    // Shows all 22 spaces by default
    expect(screen.getByText(/22 espaços exibidos/i)).toBeInTheDocument()

    // Filter by Fremen region via interactive map button
    await user.click(screen.getByRole('button', { name: /Explorar região Fremen/i }))
    expect(screen.getByText(/2 espaços exibidos/i)).toBeInTheDocument()
    expect(screen.getByText('Guerreiros Resistentes')).toBeInTheDocument()
    expect(screen.getByText('Trajestiladores')).toBeInTheDocument()

    // Reset to all and filter Combat spaces
    await user.click(screen.getByRole('button', { name: /Todas as regiões/i }))
    await user.click(screen.getByRole('button', { name: /Apenas Espaços de Combate/i }))
    expect(screen.getByText('Sietch Tabr')).toBeInTheDocument()
    expect(screen.getByText(/2 ou mais de Influência com os Fremen/i)).toBeInTheDocument()
    expect(screen.queryByText('Convocar Tropas')).not.toBeInTheDocument()

    // Open and close native <dialog> zoom lightbox
    await user.click(screen.getByRole('button', { name: /Ampliar tabuleiro/i }))
    const dialog = document.querySelector('dialog')
    expect(dialog).toHaveAttribute('open')
    await user.click(within(dialog as HTMLElement).getByRole('button', { name: /Fechar/i }))
    expect(dialog).not.toHaveAttribute('open')

    // Interactive Influence track (0-6): A reaches 2 (+1 PV), 4 (Bonus + Alliance), B reaches 5 (steals Alliance)
    const incA = screen.getByRole('button', { name: /Avançar Jogador A/i })
    const incB = screen.getByRole('button', { name: /Avançar Jogador B/i })

    await user.click(incA)
    await user.click(incA)
    expect(screen.getByTestId('influence-status-a')).toHaveTextContent('1 PV')

    await user.click(incA)
    await user.click(incA)
    expect(screen.getByTestId('influence-status-a')).toHaveTextContent('2 PV')
    expect(screen.getByTestId('alliance-holder')).toHaveTextContent(/Jogador A/i)

    for (let i = 0; i < 5; i += 1) {
      await user.click(incB)
    }
    expect(screen.getByTestId('alliance-holder')).toHaveTextContent(/Jogador B/i)
    expect(screen.getByTestId('influence-status-a')).toHaveTextContent('1 PV')
    expect(screen.getByTestId('influence-status-b')).toHaveTextContent('2 PV')
  })
})
