import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { AppShell } from '../src/components/AppShell'
import type { ExpansionLayer } from '../src/data/types'

describe('AppShell responsive navigation and expansion controls', () => {
  it('uses semantic page navigation (no tablist role) and shows a discrete Jogo Base badge when no expansions are registered', async () => {
    const user = userEvent.setup()
    const onNavigate = vi.fn()

    render(
      <AppShell
        route={{ mode: 'consulta', module: 'cartas' }}
        onNavigate={onNavigate}
        activeExpansionIds={[]}
        availableExpansions={[]}
        onToggleExpansion={vi.fn()}
      >
        <div>Conteúdo de teste</div>
      </AppShell>,
    )

    expect(screen.queryByRole('tablist')).not.toBeInTheDocument()
    expect(screen.getByText('Jogo Base')).toBeInTheDocument()

    const activeModuleLink = screen.getByRole('link', { name: /Anatomia da Carta/i })
    expect(activeModuleLink).toHaveAttribute('aria-current', 'page')

    const roundLink = screen.getAllByRole('link', { name: /Rodada Guiada/i })[0]
    await user.click(roundLink)
    expect(onNavigate).toHaveBeenCalledWith({ mode: 'rodada', stepIndex: 0 })
  })

  it('automatically reveals multi-toggle expansion buttons when future expansions are registered', async () => {
    const user = userEvent.setup()
    const onToggleExpansion = vi.fn()
    const mockExpansions: ExpansionLayer[] = [
      { id: 'rise-of-ix', labelPt: 'Ascensão de Ix', labelEn: 'Rise of Ix' },
    ]

    render(
      <AppShell
        route={{ mode: 'rodada', stepIndex: 0 }}
        onNavigate={vi.fn()}
        activeExpansionIds={[]}
        availableExpansions={mockExpansions}
        onToggleExpansion={onToggleExpansion}
      >
        <div>Rodada</div>
      </AppShell>,
    )

    const toggle = screen.getByRole('button', { name: /Ascensão de Ix/i })
    expect(toggle).toHaveAttribute('aria-pressed', 'false')
    await user.click(toggle)
    expect(onToggleExpansion).toHaveBeenCalledWith('rise-of-ix')
  })
})
