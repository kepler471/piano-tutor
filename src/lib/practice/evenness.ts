import type { LessonStep } from '../data/lessons/types'
import type { Hand } from '../theory/types'

/**
 * Evenness grader for one-note-at-a-time technique drills. Pure.
 *
 * Every gap between notes is compared with the median of its neighbours, not
 * with a metronome: the player needs no click, and a gradual tempo change is
 * reported as drift instead of as a string of stumbles.
 */

/**
 * A gap is a trouble spot only when it is off by BOTH amounts. The absolute
 * floor covers mic onset error. A heavy legato overlap can still shift a low note
 * by 80 ms, enough to show a small spot but never a stumble (detection.test.ts).
 */
export const SPOT_MIN_MS = 70
export const SPOT_MIN_RATIO = 0.1
/**
 * A spot this far off is a stumble: it stops a run from counting as clean.
 * Smaller spots are worth showing, but ordinary human wobble reaches them.
 */
export const STUMBLE_RATIO = 0.25
/** Overall tempo change worth mentioning (last third vs first third). */
export const DRIFT_RATIO = 0.15
const NEIGHBOURS = 3
const MIN_GAPS = 4

export type Crossing = 'thumb-under' | 'finger-over'

export interface TroubleSpot {
  /** Step whose arrival was late (pause) or early (rush) */
  index: number
  kind: 'pause' | 'rush'
  /** Signed ms against the neighbouring gaps: positive = late */
  deviationMs: number
  stumble: boolean
  crossing: Crossing | null
}

export interface EvennessResult {
  /** 0..100 — 100 minus the average gap error in percent */
  score: number
  notesPerMinute: number
  drift: 'faster' | 'slower' | null
  /** Worst first */
  spots: TroubleSpot[]
}

export function median(values: number[]): number {
  const s = [...values].sort((a, b) => a - b)
  const mid = s.length >> 1
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2
}

/** Does the hand shift position by a thumb crossing on the way into step `index`? */
export function crossingAt(steps: LessonStep[], index: number, hand: Hand): Crossing | null {
  if (index < 1 || index >= steps.length) return null
  const from = steps[index - 1].fingers[0]
  const to = steps[index].fingers[0]
  const move = steps[index].midis[0] - steps[index - 1].midis[0]
  if (!from || !to || from === to || move === 0) return null
  // Away from the thumb side: up for the right hand, down for the left.
  const outward = hand === 'R' ? move > 0 : move < 0
  if (to === 1 && outward) return 'thumb-under'
  if (from === 1 && !outward) return 'finger-over'
  return null
}

/**
 * @param times one onset time (ms) per step; null for a step never heard
 * @returns null when too few consecutive notes were heard to judge
 */
export function gradeEvenness(
  steps: LessonStep[],
  times: readonly (number | null | undefined)[],
  hand: Hand,
): EvennessResult | null {
  const gaps: { index: number; ms: number }[] = []
  for (let i = 1; i < steps.length; i++) {
    const a = times[i - 1]
    const b = times[i]
    if (a != null && b != null) gaps.push({ index: i, ms: b - a })
  }
  if (gaps.length < MIN_GAPS) return null

  let errorSum = 0
  const flagged: TroubleSpot[] = []
  gaps.forEach((gap, g) => {
    const around = gaps.slice(Math.max(0, g - NEIGHBOURS), g + NEIGHBOURS + 1).filter((o) => o !== gap)
    const local = median(around.map((o) => o.ms))
    const deviationMs = gap.ms - local
    const ratio = Math.abs(deviationMs) / Math.max(local, 1)
    errorSum += Math.min(1, ratio)
    if (Math.abs(deviationMs) > SPOT_MIN_MS && ratio > SPOT_MIN_RATIO) {
      flagged.push({
        index: gap.index,
        kind: deviationMs > 0 ? 'pause' : 'rush',
        deviationMs,
        stumble: ratio > STUMBLE_RATIO,
        crossing: crossingAt(steps, gap.index, hand),
      })
    }
  })

  // A late note usually makes the next gap short as well: one stumble, not two.
  const spots: TroubleSpot[] = []
  for (const spot of flagged.sort((a, b) => Math.abs(b.deviationMs) - Math.abs(a.deviationMs))) {
    if (!spots.some((s) => Math.abs(s.index - spot.index) <= 1)) spots.push(spot)
  }

  let drift: EvennessResult['drift'] = null
  const third = Math.floor(gaps.length / 3)
  if (third >= 2) {
    const start = median(gaps.slice(0, third).map((g) => g.ms))
    const end = median(gaps.slice(-third).map((g) => g.ms))
    if (end > start * (1 + DRIFT_RATIO)) drift = 'slower'
    else if (end < start * (1 - DRIFT_RATIO)) drift = 'faster'
  }

  return {
    score: Math.round(100 * (1 - errorSum / gaps.length)),
    notesPerMinute: 60000 / Math.max(median(gaps.map((g) => g.ms)), 1),
    drift,
    spots,
  }
}

/** "You paused before F, where the thumb passes under." */
export function describeSpot(spot: TroubleSpot, noteName: string): string {
  const what = spot.kind === 'pause' ? `You paused before ${noteName}` : `You rushed into ${noteName}`
  if (spot.crossing === 'thumb-under') return `${what}, where the thumb passes under.`
  if (spot.crossing === 'finger-over') return `${what}, where the hand crosses over the thumb.`
  return `${what}.`
}
