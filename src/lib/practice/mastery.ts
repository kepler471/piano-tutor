import type { RunOutcome } from './technique'

/**
 * Fading hints and the next-day cold test, per lesson part. Pure transitions;
 * mastery.svelte.ts persists them.
 *
 * Hints are a crutch: a part only counts as learned once the player's first
 * attempt on a later day is clean, from memory and at tempo.
 */

/** 0 lit keys + finger numbers, 1 finger numbers, 2 plain score, 3 from memory */
export type HintStage = 0 | 1 | 2 | 3

export const HINT_STAGES: Record<HintStage, string> = {
  0: 'Lit keys and finger numbers',
  1: 'Finger numbers only',
  2: 'Plain score',
  3: 'From memory',
}

export const RUNS_TO_MOVE = 2
/** Completed steps before a run counts as the day's attempt (stray sounds don't). */
export const ATTEMPT_STEPS = 3
export const TEST_MIN_PACE = 0.9

export interface PartMastery {
  stage: HintStage
  /** Consecutive clean / flawed runs at this stage */
  clean: number
  flawed: number
  /** Played from memory often enough to be tested on a later day */
  ready: boolean
  /** Local day ('2026-12-07') of the latest attempt */
  lastDay?: string
  learnedOn?: string
}

export const NEW_PART: PartMastery = { stage: 0, clean: 0, flawed: 0, ready: false }

export const partKey = (lessonId: string, segmentLabel: string): string => `${lessonId}::${segmentLabel}`

/** Local calendar day; orders lexicographically. */
export function dayKey(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export function testDue(part: PartMastery, today: string): boolean {
  return part.ready && !part.learnedOn && (part.lastDay ?? '') < today
}

export function applyRun(part: PartMastery, outcome: RunOutcome): PartMastery {
  if (outcome === 'unclear') return part
  if (outcome === 'clean') {
    const clean = part.clean + 1
    if (clean < RUNS_TO_MOVE) return { ...part, clean, flawed: 0 }
    if (part.stage < 3) return { ...part, stage: (part.stage + 1) as HintStage, clean: 0, flawed: 0 }
    return { ...part, clean: RUNS_TO_MOVE, flawed: 0, ready: !part.learnedOn }
  }
  const flawed = part.flawed + 1
  if (flawed < RUNS_TO_MOVE) return { ...part, clean: 0, flawed }
  return { ...part, stage: Math.max(0, part.stage - 1) as HintStage, clean: 0, flawed: 0, ready: false }
}

export type TestResult = 'pass' | 'fail' | 'slow' | 'unclear'

/** @param notesPerMinute null for parts with no tempo requirement */
export function testResult(outcome: RunOutcome, notesPerMinute: number | null, tempoBpm: number): TestResult {
  if (outcome === 'unclear') return 'unclear'
  if (outcome === 'flawed') return 'fail'
  return notesPerMinute !== null && notesPerMinute < tempoBpm * TEST_MIN_PACE ? 'slow' : 'pass'
}

/** @param previousDay lastDay before this test began; restored when the mic missed a note */
export function applyTest(
  part: PartMastery,
  result: TestResult,
  today: string,
  previousDay: string | undefined,
): PartMastery {
  switch (result) {
    case 'pass':
      return { ...part, ready: false, learnedOn: today, lastDay: today }
    case 'fail':
      return { ...part, stage: 2, clean: 0, flawed: 0, ready: false, lastDay: today }
    case 'slow':
      return { ...part, lastDay: today }
    case 'unclear':
      return { ...part, lastDay: previousDay }
  }
}
