const STORAGE_KEY = 'duna-imperium-guia:round-progress:v1'

export interface RoundProgressState {
  stepIndex: number
  answeredChallenges: Record<string, string>
}

const DEFAULT_PROGRESS: RoundProgressState = {
  stepIndex: 0,
  answeredChallenges: {},
}

function getDefaultStorage(): Storage | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null
  } catch {
    return null
  }
}

export function loadRoundProgress(
  maxStepIndex: number,
  storage?: Pick<Storage, 'getItem'> | null,
): RoundProgressState {
  const target = storage === undefined ? getDefaultStorage() : storage
  if (!target) {
    return { ...DEFAULT_PROGRESS, answeredChallenges: {} }
  }

  try {
    const raw = target.getItem(STORAGE_KEY)
    if (!raw) {
      return { ...DEFAULT_PROGRESS, answeredChallenges: {} }
    }
    const parsed = JSON.parse(raw) as unknown
    if (!parsed || typeof parsed !== 'object') {
      return { ...DEFAULT_PROGRESS, answeredChallenges: {} }
    }

    const record = parsed as Record<string, unknown>
    const rawStep = typeof record.stepIndex === 'number' && Number.isFinite(record.stepIndex)
      ? Math.floor(record.stepIndex)
      : 0
    const stepIndex = Math.min(Math.max(0, rawStep), Math.max(0, maxStepIndex))

    const answeredChallenges: Record<string, string> = {}
    if (record.answeredChallenges && typeof record.answeredChallenges === 'object') {
      for (const [k, v] of Object.entries(record.answeredChallenges as Record<string, unknown>)) {
        if (typeof v === 'string') {
          answeredChallenges[k] = v
        }
      }
    }

    return { stepIndex, answeredChallenges }
  } catch {
    return { ...DEFAULT_PROGRESS, answeredChallenges: {} }
  }
}

export function saveRoundProgress(
  state: RoundProgressState,
  storage?: Pick<Storage, 'setItem'> | null,
): void {
  const target = storage === undefined ? getDefaultStorage() : storage
  if (!target) return
  try {
    target.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Ignore quota or private-mode security errors safely
  }
}

export function clearRoundProgress(storage?: Pick<Storage, 'removeItem'> | null): void {
  const target = storage === undefined ? getDefaultStorage() : storage
  if (!target) return
  try {
    target.removeItem(STORAGE_KEY)
  } catch {
    // Ignore storage access restrictions safely
  }
}
