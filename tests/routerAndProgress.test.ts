import { describe, expect, it } from 'vitest'
import { buildHashRoute, parseHashRoute } from '../src/engine/router'
import {
  clearRoundProgress,
  loadRoundProgress,
  saveRoundProgress,
} from '../src/engine/roundProgress'

describe('hash router', () => {
  it('parses valid consultation and simulated round routes and round-trips cleanly', () => {
    expect(parseHashRoute('#/consulta/tabuleiro', 9)).toEqual({
      mode: 'consulta',
      module: 'tabuleiro',
    })
    expect(buildHashRoute({ mode: 'consulta', module: 'tabuleiro' })).toBe('#/consulta/tabuleiro')

    expect(parseHashRoute('#/rodada/4', 9)).toEqual({
      mode: 'rodada',
      stepIndex: 3,
    })
    expect(buildHashRoute({ mode: 'rodada', stepIndex: 3 })).toBe('#/rodada/4')
  })

  it('falls back safely on empty, unknown, or out-of-range hashes', () => {
    expect(parseHashRoute('', 9)).toEqual({ mode: 'consulta', module: 'inicio' })
    expect(parseHashRoute('#/consulta/inexistente', 9)).toEqual({
      mode: 'consulta',
      module: 'inicio',
    })
    expect(parseHashRoute('#/desconhecido', 9)).toEqual({ mode: 'consulta', module: 'inicio' })
    expect(parseHashRoute('#/rodada/999', 9)).toEqual({ mode: 'rodada', stepIndex: 9 })
    expect(parseHashRoute('#/rodada/-3', 9)).toEqual({ mode: 'rodada', stepIndex: 0 })
    expect(parseHashRoute('#/rodada/abc', 9)).toEqual({ mode: 'rodada', stepIndex: 0 })
  })
})

describe('roundProgress safe storage', () => {
  it('saves, loads, and clears progress cleanly', () => {
    const map = new Map<string, string>()
    const fakeStorage = {
      getItem: (k: string) => map.get(k) ?? null,
      setItem: (k: string, v: string) => {
        map.set(k, v)
      },
      removeItem: (k: string) => {
        map.delete(k)
      },
    }

    saveRoundProgress({ stepIndex: 4, answeredChallenges: { 'passo-2': 'opt-2' } }, fakeStorage)
    expect(loadRoundProgress(9, fakeStorage)).toEqual({
      stepIndex: 4,
      answeredChallenges: { 'passo-2': 'opt-2' },
    })

    clearRoundProgress(fakeStorage)
    expect(loadRoundProgress(9, fakeStorage)).toEqual({
      stepIndex: 0,
      answeredChallenges: {},
    })
  })

  it('recovers cleanly from corrupted JSON, out-of-range steps, or blocked storage', () => {
    const corruptStorage = {
      getItem: () => '{invalid-json',
    }
    expect(loadRoundProgress(9, corruptStorage)).toEqual({
      stepIndex: 0,
      answeredChallenges: {},
    })

    const outOfRangeStorage = {
      getItem: () => JSON.stringify({ stepIndex: 99, answeredChallenges: { a: 'b', bad: 123 } }),
    }
    expect(loadRoundProgress(9, outOfRangeStorage)).toEqual({
      stepIndex: 9,
      answeredChallenges: { a: 'b' },
    })

    const throwingStorage = {
      getItem: () => {
        throw new DOMException('Blocked', 'SecurityError')
      },
      setItem: () => {
        throw new DOMException('Blocked', 'SecurityError')
      },
      removeItem: () => {
        throw new DOMException('Blocked', 'SecurityError')
      },
    }
    expect(() => saveRoundProgress({ stepIndex: 2, answeredChallenges: {} }, throwingStorage)).not.toThrow()
    expect(() => clearRoundProgress(throwingStorage)).not.toThrow()
    expect(loadRoundProgress(9, throwingStorage)).toEqual({
      stepIndex: 0,
      answeredChallenges: {},
    })
  })
})
