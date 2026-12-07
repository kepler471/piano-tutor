import type { Lesson, LessonSegment } from '../data/lessons/types'
import type { EvennessResult } from './evenness'

/** Which drills get evenness scores, fading hints and cold tests. Pure. */

export const TECHNIQUE_METHODS: ReadonlySet<string> = new Set([
  'Five-finger positions',
  'Hanon',
  'Scale routine',
  'Chromatic scale',
  'Arpeggios',
  'Broken chords',
  'Contrary motion',
])

export function isTechnique(lesson: Pick<Lesson, 'method'>): boolean {
  return TECHNIQUE_METHODS.has(lesson.method)
}

/** Hands-together parts are excluded: mic chord detection is too late to time. */
export function evennessGradable(lesson: Pick<Lesson, 'method'>, segment: LessonSegment): boolean {
  return (
    isTechnique(lesson) &&
    segment.hand !== 'both' &&
    segment.steps.length >= 5 &&
    segment.steps.every((s) => s.midis.length === 1)
  )
}

/** 'unclear' runs neither help nor hurt the player's progress. */
export type RunOutcome = 'clean' | 'flawed' | 'unclear'

export interface RunFacts {
  mistakes: number
  skips: number
  /** The player turned the hints on */
  hinted: boolean
  /** On the mic a skipped step may be a missed detection; on MIDI it never is */
  mic: boolean
  /** null when this part is graded on notes only */
  evenness: EvennessResult | null
  needsEvenness: boolean
}

export function runOutcome(run: RunFacts): RunOutcome {
  if (run.hinted || (run.mic && run.skips > 0)) return 'unclear'
  if (run.mistakes > 0 || run.skips > 0) return 'flawed'
  if (!run.needsEvenness) return 'clean'
  if (!run.evenness) return 'unclear'
  return run.evenness.spots.some((s) => s.stumble) ? 'flawed' : 'clean'
}
