import type { LessonStep } from '../data/lessons/types'
import type { EvennessResult } from './evenness'
import type { RunOutcome } from './technique'

/** Weak-spot workout: a few notes around a stumble, slow first. Pure. */

const SPOT_STEPS = 6
const MIN_SPOT_STEPS = 5
export const RUNGS = [0.6, 0.8, 1]
export const REPS_PER_RUNG = 3
export const FAILS_TO_DROP = 3
/** How far a repetition may stray from the metronome's pace */
export const PACE_TOLERANCE = 0.15
const MIN_BPM = 30

export interface SpotRange {
  from: number
  /** Inclusive */
  to: number
}

/** The slice of steps around a trouble spot, with the run-up before it. */
export function spotRange(steps: LessonStep[], index: number): SpotRange {
  const last = steps.length - 1
  let from = Math.max(0, Math.min(index - 3, last - (SPOT_STEPS - 1)))
  let to = Math.min(last, from + SPOT_STEPS - 1)
  // Looping a slice that starts and ends on one pitch means repeating that
  // note, and the mic cannot hear a connected repeat.
  if (steps[from].midis[0] === steps[to].midis[0]) {
    if (to < last) to++
    else if (from > 0) from--
  }
  return { from, to }
}

export const spotParam = (r: SpotRange): string => `${r.from}-${r.to}`

export function parseSpotParam(value: string | undefined, stepCount: number): SpotRange | null {
  const m = /^(\d+)-(\d+)$/.exec(value ?? '')
  if (!m) return null
  const from = Number(m[1])
  const to = Number(m[2])
  return to < stepCount && to - from + 1 >= MIN_SPOT_STEPS ? { from, to } : null
}

export type RepProblem = 'wrong-note' | 'missed-note' | 'uneven' | 'too-fast' | 'too-slow'

export function gradeRep(rep: {
  mistakes: number
  skips: number
  mic: boolean
  evenness: EvennessResult | null
  bpm: number
}): { outcome: RunOutcome; problem: RepProblem | null } {
  if (rep.mic && rep.skips > 0) return { outcome: 'unclear', problem: 'missed-note' }
  if (rep.mistakes > 0 || rep.skips > 0) return { outcome: 'flawed', problem: 'wrong-note' }
  if (!rep.evenness) return { outcome: 'unclear', problem: 'missed-note' }
  if (rep.evenness.spots.length > 0) return { outcome: 'flawed', problem: 'uneven' }
  const pace = rep.evenness.notesPerMinute / rep.bpm
  if (pace > 1 + PACE_TOLERANCE) return { outcome: 'flawed', problem: 'too-fast' }
  if (pace < 1 - PACE_TOLERANCE) return { outcome: 'flawed', problem: 'too-slow' }
  return { outcome: 'clean', problem: null }
}

/** Three clean repetitions in a row climb a rung; three failures in a row drop one. */
export class SpotLadder {
  rung = 0
  streak = 0
  private fails = 0

  constructor(readonly pace: number) {}

  get done(): boolean {
    return this.rung >= RUNGS.length
  }

  get bpm(): number {
    return Math.max(MIN_BPM, Math.round(this.pace * RUNGS[Math.min(this.rung, RUNGS.length - 1)]))
  }

  record(outcome: RunOutcome): void {
    if (this.done || outcome === 'unclear') return
    if (outcome === 'clean') {
      this.fails = 0
      if (++this.streak >= REPS_PER_RUNG) {
        this.streak = 0
        this.rung++
      }
      return
    }
    this.streak = 0
    if (++this.fails >= FAILS_TO_DROP) {
      this.fails = 0
      this.rung = Math.max(0, this.rung - 1)
    }
  }
}
