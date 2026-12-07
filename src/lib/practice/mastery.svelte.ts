import {
  applyRun,
  applyTest,
  dayKey,
  NEW_PART,
  testDue,
  type PartMastery,
  type TestResult,
} from './mastery'
import type { RunOutcome } from './technique'

/** Persisted hint stages and cold tests, keyed by partKey(). Rules: mastery.ts. */
const STORAGE_KEY = 'piano-tutor.mastery'

function load(): Record<string, PartMastery> {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
  } catch {
    return {}
  }
}

let store = $state<Record<string, PartMastery>>(load())

function update(key: string, part: PartMastery): PartMastery {
  store = { ...store, [key]: part }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store))
  } catch {
    // best-effort
  }
  return part
}

const get = (key: string): PartMastery => store[key] ?? NEW_PART

export const mastery = {
  get,
  testDue: (key: string): boolean => testDue(get(key), dayKey(new Date())),
  markAttempt: (key: string) => update(key, { ...get(key), lastDay: dayKey(new Date()) }),
  recordRun: (key: string, outcome: RunOutcome) => update(key, applyRun(get(key), outcome)),
  recordTest: (key: string, result: TestResult, previousDay: string | undefined) =>
    update(key, applyTest(get(key), result, dayKey(new Date()), previousDay)),
}
