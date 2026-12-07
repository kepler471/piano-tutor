export interface PracticeRecord {
  lessonId: string
  title: string
  segment: string
  mistakes: number
  steps: number
  /** Steps skipped by lookahead (missed detections); older records have none (= 0). */
  skips?: number
  /** What kind of practice this was; older records have none (= 'lesson'). */
  kind?: 'lesson' | 'ear' | 'rhythm' | 'song'
  /** Quiz-style activities: questions answered correctly out of total. */
  score?: { correct: number; total: number }
  /** Technique drills: evenness score 0..100 (practice/evenness.ts) */
  evenness?: number
  /** ISO timestamp */
  at: string
}

const STORAGE_KEY = 'piano-tutor.practice-history'
const MAX_RECORDS = 500

function load(): PracticeRecord[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
  } catch {
    return []
  }
}

let records = $state<PracticeRecord[]>(load())

export function addRecord(rec: Omit<PracticeRecord, 'at'>): void {
  records = [{ ...rec, at: new Date().toISOString() }, ...records].slice(0, MAX_RECORDS)
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records))
  } catch {
    // storage full or unavailable — history is best-effort
  }
}

export const practiceHistory = {
  get records() {
    return records
  },
  get today() {
    const today = new Date().toDateString()
    return records.filter((r) => new Date(r.at).toDateString() === today)
  },
}
