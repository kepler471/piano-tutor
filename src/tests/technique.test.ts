import { describe, expect, it } from 'vitest'
import { allLessons } from '../lib/data/lessons'
import { crossingAt, describeSpot, gradeEvenness } from '../lib/practice/evenness'
import { GHOST_HOLD_MS, GhostGate } from '../lib/practice/ghostGate'
import { applyRun, applyTest, dayKey, NEW_PART, testDue, testResult, type PartMastery } from '../lib/practice/mastery'
import { StepMatcher } from '../lib/practice/matcher'
import { gradeRep, parseSpotParam, SpotLadder, spotParam, spotRange } from '../lib/practice/spotWorkout'
import { evennessGradable, isTechnique, runOutcome, TECHNIQUE_METHODS } from '../lib/practice/technique'

const lessons = allLessons()
const part = (id: string, label: string) =>
  lessons.find((l) => l.id === id)!.segments.find((s) => s.label === label)!
const cRight = part('scale-C-major', 'Right hand').steps
const cLeft = part('scale-C-major', 'Left hand').steps

/** Onset times from gaps in ms. */
const timesFrom = (gaps: number[]) => gaps.reduce((t, g) => [...t, t[t.length - 1] + g], [0])
const even = (n: number, ms = 800) => timesFrom(Array(n - 1).fill(ms))

describe('evenness', () => {
  it('scores a perfectly even run 100 and measures its pace', () => {
    expect(gradeEvenness(cRight, even(15), 'R')).toEqual({ score: 100, notesPerMinute: 75, drift: null, spots: [] })
  })

  it('finds a pause at the thumb crossing, and calls it a stumble', () => {
    const gaps = Array(14).fill(800)
    gaps[2] = 1200 // into F, step 3
    const r = gradeEvenness(cRight, timesFrom(gaps), 'R')!
    expect(r.spots).toEqual([{ index: 3, kind: 'pause', deviationMs: 400, stumble: true, crossing: 'thumb-under' }])
    expect(describeSpot(r.spots[0], 'F')).toBe('You paused before F, where the thumb passes under.')
  })

  it('reports a small hesitation without calling it a stumble', () => {
    const gaps = Array(14).fill(800)
    gaps[5] = 910
    expect(gradeEvenness(cRight, timesFrom(gaps), 'R')!.spots).toMatchObject([{ index: 6, stumble: false }])
  })

  it('counts a late note and the short gap after it as one spot', () => {
    const gaps = Array(14).fill(800)
    gaps[5] = 1150
    gaps[6] = 450
    expect(gradeEvenness(cRight, timesFrom(gaps), 'R')!.spots).toHaveLength(1)
  })

  it('reports a gradual slow-down as drift, not as stumbles', () => {
    const r = gradeEvenness(cRight, timesFrom(Array.from({ length: 14 }, (_, i) => 700 + i * 20)), 'R')!
    expect(r.drift).toBe('slower')
    expect(r.spots).toEqual([])
  })

  it('ignores gaps next to an unheard note, and gives up on too few', () => {
    const times: (number | null)[] = even(15)
    times[7] = null
    expect(gradeEvenness(cRight, times, 'R')!.spots).toEqual([])
    expect(gradeEvenness(cRight, [0, 800, 1600], 'R')).toBeNull()
  })

  it('knows the crossings of both hands in C major', () => {
    const crossings = (steps: typeof cRight, hand: 'L' | 'R') =>
      steps.map((_, i) => crossingAt(steps, i, hand)).flatMap((c, i) => (c ? [[i, c]] : []))
    expect(crossings(cRight, 'R')).toEqual([[3, 'thumb-under'], [12, 'finger-over']])
    expect(crossings(cLeft, 'L')).toEqual([[5, 'finger-over'], [10, 'thumb-under']])
  })
})

describe('technique drills', () => {
  it('every listed method exists', () => {
    const methods = new Set(lessons.map((l) => l.method))
    for (const m of TECHNIQUE_METHODS) expect(methods).toContain(m)
  })

  it('part labels are unique within a drill (they key saved progress)', () => {
    for (const l of lessons.filter(isTechnique)) {
      expect(new Set(l.segments.map((s) => s.label)).size, l.id).toBe(l.segments.length)
    }
  })

  it('no gradable drill repeats a pitch back to back (the mic cannot hear it)', () => {
    for (const l of lessons) {
      for (const s of l.segments.filter((seg) => evennessGradable(l, seg))) {
        s.steps.slice(1).forEach((step, i) => {
          expect(step.midis[0], `${l.id} ${s.label} step ${i + 1}`).not.toBe(s.steps[i].midis[0])
        })
      }
    }
  })
})

describe('run outcome', () => {
  const ok = { mistakes: 0, skips: 0, hinted: false, mic: true, needsEvenness: true, evenness: gradeEvenness(cRight, even(15), 'R') }
  it('judges notes, hints, skips and stumbles', () => {
    expect(runOutcome(ok)).toBe('clean')
    expect(runOutcome({ ...ok, mistakes: 1 })).toBe('flawed')
    expect(runOutcome({ ...ok, hinted: true })).toBe('unclear')
    expect(runOutcome({ ...ok, skips: 1 })).toBe('unclear')
    expect(runOutcome({ ...ok, skips: 1, mic: false })).toBe('flawed')
    expect(runOutcome({ ...ok, evenness: null })).toBe('unclear')
    expect(runOutcome({ ...ok, evenness: null, needsEvenness: false })).toBe('clean')
    const gaps = Array(14).fill(800)
    gaps[2] = 1200
    expect(runOutcome({ ...ok, evenness: gradeEvenness(cRight, timesFrom(gaps), 'R') })).toBe('flawed')
  })
})

describe('ghost gate', () => {
  it('drops a ghost and dates the real note from it', () => {
    const gate = new GhostGate()
    expect(gate.offer(66, 1000, false)).toBeNull()
    expect(gate.expire(1060)).toEqual([])
    expect(gate.offer(67, 1060, true)).toBe(1000)
    expect(gate.expire(5000)).toEqual([])
  })

  it('still reports a genuine wrong note', () => {
    const gate = new GhostGate()
    gate.offer(66, 1000, false)
    expect(gate.expire(1000 + GHOST_HOLD_MS)).toEqual([66])
    expect(gate.offer(67, 1400, true)).toBe(1400)
  })

  it('matcher.recognises agrees with onOnset', () => {
    for (const midi of [60, 62, 64, 65, 61]) {
      const m = new StepMatcher(cRight, { lookahead: 2 })
      const said = m.recognises(midi)
      expect(said).toBe(!m.onOnset(midi).wrong)
    }
  })
})

describe('fading hints and the cold test', () => {
  const run = (p: PartMastery, ...outcomes: ('clean' | 'flawed' | 'unclear')[]) => outcomes.reduce(applyRun, p)
  const ready: PartMastery = { ...run(NEW_PART, ...Array(8).fill('clean')), lastDay: '2026-12-07' }

  it('two clean runs in a row remove a hint; a flawed one breaks the streak', () => {
    expect(run(NEW_PART, 'clean', 'clean').stage).toBe(1)
    expect(run(NEW_PART, 'clean', 'flawed', 'clean').stage).toBe(0)
    expect(run(NEW_PART, 'clean', 'unclear', 'clean').stage).toBe(1)
  })

  it('two flawed runs in a row bring a hint back, never below the first stage', () => {
    expect(run({ ...NEW_PART, stage: 2 }, 'flawed', 'flawed').stage).toBe(1)
    expect(run(NEW_PART, 'flawed', 'flawed').stage).toBe(0)
  })

  it('is due only on a later day', () => {
    expect(ready).toMatchObject({ stage: 3, ready: true })
    expect(testDue(ready, '2026-12-07')).toBe(false)
    expect(testDue(ready, '2026-12-08')).toBe(true)
    expect(testDue({ ...ready, lastDay: '2026-12-31' }, '2027-01-01')).toBe(true)
  })

  it('requires clean playing at tempo', () => {
    expect(testResult('clean', 66, 72)).toBe('pass')
    expect(testResult('clean', 60, 72)).toBe('slow')
    expect(testResult('clean', null, 72)).toBe('pass')
    expect(testResult('flawed', 72, 72)).toBe('fail')
    expect(testResult('unclear', 72, 72)).toBe('unclear')
  })

  it('applies each result', () => {
    const day = '2026-12-08'
    const started = { ...ready, lastDay: day }
    const after = (r: Parameters<typeof applyTest>[1]) => applyTest(started, r, day, '2026-12-07')
    expect(after('pass')).toMatchObject({ learnedOn: day, ready: false })
    expect(after('fail')).toMatchObject({ stage: 2, ready: false })
    expect(testDue(after('slow'), day)).toBe(false)
    expect(testDue(after('slow'), '2026-12-09')).toBe(true)
    expect(testDue(after('unclear'), day)).toBe(true)
  })

  it('a learned part is not tested again', () => {
    const learned = applyTest(ready, 'pass', '2026-12-08', undefined)
    expect(testDue(run(learned, 'clean', 'clean'), '2026-12-20')).toBe(false)
  })

  it('uses the local calendar day', () => {
    expect(dayKey(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05')
  })
})

describe('weak-spot workout', () => {
  it('always gives a loopable slice containing the spot', () => {
    for (const l of lessons) {
      for (const s of l.segments.filter((seg) => evennessGradable(l, seg))) {
        for (let i = 1; i < s.steps.length; i++) {
          const r = spotRange(s.steps, i)
          expect(r.from < i && i <= r.to, `${l.id} ${s.label} ${i}`).toBe(true)
          expect(s.steps[r.from].midis[0], `${l.id} ${s.label} ${i}`).not.toBe(s.steps[r.to].midis[0])
          expect(parseSpotParam(spotParam(r), s.steps.length)).toEqual(r)
        }
      }
    }
  })

  it('rejects malformed links', () => {
    for (const bad of [undefined, '', '3', '3-5', '9-3', '10-99']) expect(parseSpotParam(bad, 15)).toBeNull()
  })

  it('climbs after three clean repetitions and drops after three failures', () => {
    const l = new SpotLadder(100)
    expect(l.bpm).toBe(60)
    const rec = (...o: ('clean' | 'flawed' | 'unclear')[]) => o.forEach((x) => l.record(x))
    rec('clean', 'clean', 'flawed', 'clean', 'clean')
    expect(l.rung).toBe(0)
    rec('unclear', 'clean')
    expect(l.bpm).toBe(80)
    rec('flawed', 'flawed', 'flawed')
    expect(l.bpm).toBe(60)
    rec(...Array(9).fill('clean'))
    expect(l.done).toBe(true)
  })

  it('a repetition must be right, even, and at the set pace', () => {
    const steps = cRight.slice(0, 6)
    const rep = (ms: number, extra = {}) =>
      gradeRep({ mistakes: 0, skips: 0, mic: true, bpm: 60, evenness: gradeEvenness(steps, even(6, ms), 'R'), ...extra }).problem
    expect(rep(1000)).toBeNull()
    expect(rep(700)).toBe('too-fast')
    expect(rep(1400)).toBe('too-slow')
    expect(rep(1000, { mistakes: 1 })).toBe('wrong-note')
    expect(rep(1000, { skips: 1 })).toBe('missed-note')
    expect(rep(1000, { evenness: gradeEvenness(steps, timesFrom([1000, 1000, 1300, 1000, 1000]), 'R') })).toBe('uneven')
  })
})
