import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { SimulatedRoundView } from '../src/components/SimulatedRoundView'
import { BASE_EDITION } from '../src/data/registry'

describe('SimulatedRoundView interactive walkthrough', () => {
  it('navigates across steps, updates the live table state, handles challenge feedback, deep-links to Consultation, and resets progress', async () => {
    const user = userEvent.setup()
    const onStepChange = vi.fn()
    const onOpenConsult = vi.fn()
    const onAnswerChallenge = vi.fn()
    const onReset = vi.fn()

    const { rerender } = render(
      <SimulatedRoundView
        steps={BASE_EDITION.simulatedRound}
        stepIndex={0}
        answeredChallenges={{}}
        onStepChange={onStepChange}
        onAnswerChallenge={onAnswerChallenge}
        onOpenConsultModule={onOpenConsult}
        onReset={onReset}
      />,
    )

    expect(screen.getByText(/Passo 1 de 10/i)).toBeInTheDocument()
    expect(screen.getByText(/Novo Conflito revelado/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Passo anterior/i })).toBeDisabled()

    await user.click(screen.getByRole('button', { name: /Próximo passo/i }))
    expect(onStepChange).toHaveBeenCalledWith(1)

    // Rerender at step 2 (index 1: João at Bacia Imperial with challenge)
    rerender(
      <SimulatedRoundView
        steps={BASE_EDITION.simulatedRound}
        stepIndex={1}
        answeredChallenges={{}}
        onStepChange={onStepChange}
        onAnswerChallenge={onAnswerChallenge}
        onOpenConsultModule={onOpenConsult}
        onReset={onReset}
      />,
    )

    expect(screen.getByText(/João vai à Bacia Imperial/i)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /Todas as 3 tropas da guarnição/i }))
    expect(onAnswerChallenge).toHaveBeenCalledWith('passo-2-joao-bacia-imperial', 'opt-3')

    // Rerender with wrong answer selected to check constructive feedback
    rerender(
      <SimulatedRoundView
        steps={BASE_EDITION.simulatedRound}
        stepIndex={1}
        answeredChallenges={{ 'passo-2-joao-bacia-imperial': 'opt-3' }}
        onStepChange={onStepChange}
        onAnswerChallenge={onAnswerChallenge}
        onOpenConsultModule={onOpenConsult}
        onReset={onReset}
      />,
    )
    expect(screen.getByText(/limite vindo da guarnição/i)).toBeInTheDocument()

    // Select correct option
    await user.click(screen.getByRole('button', { name: /No máximo 2 tropas da guarnição/i }))
    expect(onAnswerChallenge).toHaveBeenCalledWith('passo-2-joao-bacia-imperial', 'opt-2')

    // Deep-link into Consultation
    await user.click(screen.getByRole('button', { name: /Explorar espaços de Combate/i }))
    expect(onOpenConsult).toHaveBeenCalledWith('tabuleiro')

    // Reset walkthrough
    await user.click(screen.getByRole('button', { name: /Reiniciar rodada/i }))
    expect(onReset).toHaveBeenCalledTimes(1)
  })
})
