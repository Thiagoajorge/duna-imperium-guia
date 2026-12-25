import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { GlossaryFaqSection } from '../src/components/GlossaryFaqSection'
import { IntrigueAndLeadersSection } from '../src/components/IntrigueAndLeadersSection'
import { PhasesAndCombatSection } from '../src/components/PhasesAndCombatSection'
import { BASE_EDITION } from '../src/data/registry'
import { resolveGuideData } from '../src/data/resolveGuideData'

const data = resolveGuideData(BASE_EDITION, [])

describe('Consultation Modules Part 2', () => {
  it('PhasesAndCombatSection shows all 5 phases, tiebreakers, and live Combat Simulator presets', async () => {
    const user = userEvent.setup()
    const onStartRound = vi.fn()

    render(
      <PhasesAndCombatSection
        phases={data.phases}
        tiebreakers={data.tiebreakers}
        unitTypes={data.combatUnitTypes}
        presets={data.combatPresets}
        onStartSimulatedRound={onStartRound}
      />,
    )

    expect(screen.getByText(/Começo da Rodada/i)).toBeInTheDocument()
    expect(screen.getByText('4. Tropas Guarnecidas')).toBeInTheDocument()

    // Default preset is the official 3-player manual example (Abgail wins with 10)
    expect(screen.getByTestId('combat-summary')).toHaveTextContent(/Abgail vence o Conflito com 10/i)

    // Switch to the 0-troops + 5-swords trap preset
    await user.click(screen.getByRole('button', { name: /Pegadinha: 0 Tropas/i }))
    expect(screen.getByText(/Sem tropas no Conflito → Força 0/i)).toBeInTheDocument()

    // Switch to 4-player 1st-place tie preset
    await user.click(screen.getByRole('button', { name: /Empate no 1º lugar/i }))
    expect(screen.getByTestId('combat-summary')).toHaveTextContent(/Empate pelo 1º lugar/i)
  })

  it('IntrigueAndLeadersSection displays 3 Intrigue types, 4 recommended 1-icon Leaders, Duque Leto anatomy, and tips', () => {
    render(
      <IntrigueAndLeadersSection
        intrigueImage={data.intrigueImage}
        intrigueTypes={data.intrigueTypes}
        leaders={data.leaders}
        strategyTips={data.strategyTips}
      />,
    )

    expect(screen.getByRole('heading', { name: /^Trama$/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /^Combate$/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /^Fim de Jogo$/i })).toBeInTheDocument()
    expect(screen.getByText('Paul Atreides')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Glossu.*Rabban/i })).toBeInTheDocument()
    expect(screen.getByText('Conde Memnon Thorvald')).toBeInTheDocument()
    expect(screen.getByText('Conde Ilban Richese')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /Duque Leto Atreides/i })).toBeInTheDocument()
    expect(screen.getByText(/Água abre o deserto/i)).toBeInTheDocument()
  })

  it('GlossaryFaqSection supports bilingual PT/EN search, category filters, and empty-state reset', async () => {
    const user = userEvent.setup()
    render(<GlossaryFaqSection items={data.glossaryFaq} />)

    const searchInput = screen.getByRole('searchbox', { name: /Buscar ícones, termos ou FAQ/i })

    await user.type(searchInput, 'foldspace')
    expect(screen.getByText('Dobra Espacial')).toBeInTheDocument()

    await user.clear(searchInput)
    await user.type(searchInput, 'persuasao')
    expect(screen.getByText('Persuasão')).toBeInTheDocument()

    await user.clear(searchInput)
    await user.click(screen.getByRole('button', { name: /FAQ & Pegadinhas/i }))
    expect(screen.getByText('Missionaria Protectiva (Errata)')).toBeInTheDocument()

    await user.type(searchInput, 'termoinexistente123')
    expect(screen.getByText(/Nenhum resultado encontrado/i)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /Limpar busca/i }))
    expect(searchInput).toHaveValue('')
  })
})
