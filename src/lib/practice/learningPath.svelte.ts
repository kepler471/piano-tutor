import { LEARNING_PATH, type PathItem } from '../data/learningPath'
import { practiceHistory } from './history.svelte'
import {
  chooseStage,
  creditHistory,
  initialState,
  markKnown,
  rate,
  restore,
  retire,
  snooze,
  type PathRating,
  type PathState,
} from './pathScheduler'

/**
 * The player's place on the learning path, persisted to localStorage. All
 * decisions live in pathScheduler.ts; this only holds and saves the state.
 */

const STORAGE_KEY = 'piano-tutor.learning-path'

function load(): PathState | null {
  try {
    const s = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') as PathState | null
    const valid =
      s &&
      typeof s.stage === 'number' &&
      typeof s.floor === 'number' &&
      s.entries &&
      typeof s.entries === 'object' &&
      Array.isArray(s.log)
    return valid ? s : null
  } catch {
    return null
  }
}

const itemById = new Map(LEARNING_PATH.map((i) => [i.id, i]))

// Until the player first acts on the path nothing is saved, so the starting
// stage keeps following their practice history.
const stored = load()
let started = stored !== null
let state = $state.raw<PathState>(stored ?? initialState(LEARNING_PATH, practiceHistory.records))

function update(next: PathState) {
  if (next === state) return
  state = next
  started = true
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // best-effort, like the practice history
  }
}

export const learningPath = {
  get state() {
    return state
  },
  /** The item opened from the path and not rated yet. */
  get active(): PathItem | null {
    return (state.active && itemById.get(state.active)) || null
  },
  item: (id: string): PathItem | null => itemById.get(id) ?? null,

  /** Pick up practice done on the other screens. Call when showing suggestions. */
  syncHistory() {
    if (started) update(creditHistory(LEARNING_PATH, state, practiceHistory.records))
    else state = initialState(LEARNING_PATH, practiceHistory.records)
  },

  start: (item: PathItem) => update({ ...state, active: item.id }),
  rate: (item: PathItem, rating: PathRating) => update(rate(LEARNING_PATH, state, item, rating, new Date())),
  markKnown: (item: PathItem) => update(markKnown(LEARNING_PATH, state, item, new Date())),
  snooze: (item: PathItem) => update(snooze(state, item, new Date())),
  retire: (item: PathItem) => update(retire(LEARNING_PATH, state, item)),
  restore: (item: PathItem) => update(restore(state, item)),
  chooseStage: (stage: number) => update(chooseStage(state, stage)),
}
