import { describe, expect, it } from 'vitest'
import { LEARNING_PATH, type PathItem } from '../lib/data/learningPath'
import {
  chooseStage,
  creditHistory,
  dueItems,
  emptyPathState,
  initialState,
  KNOWN_CHECK_DAYS,
  markKnown,
  MAX_INTERVAL_DAYS,
  nextItem,
  previewIntervals,
  rate,
  restore,
  retire,
  snooze,
  stageProgress,
  type PathRating,
  type PathState,
} from '../lib/practice/pathScheduler'

const NOW = new Date(2026, 6, 9, 18, 0)
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, d.getHours())
const get = (id: string): PathItem => {
  const item = LEARNING_PATH.find((i) => i.id === id)
  if (!item) throw new Error(`no path item ${id}`)
  return item
}
const FIVE_C = get('lesson:five-finger-C')
const next = (s: PathState, now = NOW) => nextItem(LEARNING_PATH, s, now)
const rated = (s: PathState, item: PathItem, r: PathRating, now = NOW) => rate(LEARNING_PATH, s, item, r, now)

describe('first suggestion', () => {
  it('starts a newcomer on the first five-finger position', () => {
    expect(next(emptyPathState())).toMatchObject({ kind: 'new', item: { id: FIVE_C.id } })
  })
})

describe('rating', () => {
  it('brings better-rated items back later, never on the same day', () => {
    const p = previewIntervals(emptyPathState(), FIVE_C, NOW)
    expect(p[1]).toBeGreaterThanOrEqual(1)
    expect(p[2]).toBeGreaterThan(p[1])
    expect(p[3]).toBeGreaterThan(p[2])
    expect(p[4]).toBeGreaterThan(p[3])
  })

  it('previews exactly what the rating then schedules', () => {
    const days = previewIntervals(emptyPathState(), FIVE_C, NOW)[3]
    const s = rated(emptyPathState(), FIVE_C, 3)
    expect(dueItems(LEARNING_PATH, s, addDays(NOW, days - 1))).toEqual([])
    expect(dueItems(LEARNING_PATH, s, addDays(NOW, days))).toEqual([FIVE_C])
  })

  it('counts an item as due all day, even before the hour it was last rated', () => {
    const s = rated(emptyPathState(), FIVE_C, 1)
    const tomorrowMorning = new Date(2026, 6, 10, 7, 0)
    expect(dueItems(LEARNING_PATH, s, tomorrowMorning)).toEqual([FIVE_C])
  })

  it('caps the interval', () => {
    let s = emptyPathState()
    let now = NOW
    for (let i = 0; i < 12; i++) {
      s = rated(s, FIVE_C, 4, now)
      now = new Date(s.entries[FIVE_C.id].card!.due)
    }
    // The library may add a day or two so that Easy still lands after Solid.
    expect(s.entries[FIVE_C.id].card!.scheduled_days).toBeLessThanOrEqual(MAX_INTERVAL_DAYS + 2)
  })

  it('survives a JSON round trip (it lives in localStorage)', () => {
    const s = rated(emptyPathState(), FIVE_C, 3)
    const back = JSON.parse(JSON.stringify(s)) as PathState
    expect(previewIntervals(back, FIVE_C, addDays(NOW, 3))).toEqual(previewIntervals(s, FIVE_C, addDays(NOW, 3)))
  })

  it('shows theory once and never schedules it', () => {
    const theory = LEARNING_PATH.find((i) => i.theory)!
    const s = rated(emptyPathState(), theory, 3)
    expect(s.entries[theory.id].card).toBeUndefined()
    expect(dueItems(LEARNING_PATH, s, addDays(NOW, 400))).toEqual([])
  })

  it('releases the active item', () => {
    expect(rated({ ...emptyPathState(), active: FIVE_C.id }, FIVE_C, 2).active).toBeNull()
  })
})

describe('declining a suggestion', () => {
  it('"I know this" checks in once, about 45 days later', () => {
    const s = markKnown(LEARNING_PATH, emptyPathState(), FIVE_C, NOW)
    expect(dueItems(LEARNING_PATH, s, addDays(NOW, KNOWN_CHECK_DAYS - 1))).toEqual([])
    expect(dueItems(LEARNING_PATH, s, addDays(NOW, KNOWN_CHECK_DAYS))).toEqual([FIVE_C])
  })

  it('"Not now" hides the item until tomorrow and offers another kind of activity', () => {
    const s = snooze(emptyPathState(), FIVE_C, NOW)
    expect(next(s)!.item.strand).not.toBe(FIVE_C.strand)
    const offeredTomorrow = new Set<string>()
    let t = s
    for (let i = 0; i < 8; i++) {
      const item = next(t, addDays(NOW, 1))!.item
      offeredTomorrow.add(item.id)
      t = rated(t, item, 3, addDays(NOW, 1))
    }
    expect(offeredTomorrow).toContain(FIVE_C.id)
  })

  it('"Don\'t suggest this" removes the item until it is restored', () => {
    const due = addDays(NOW, 30)
    const s = retire(LEARNING_PATH, rated(emptyPathState(), FIVE_C, 3), FIVE_C)
    expect(dueItems(LEARNING_PATH, s, due)).toEqual([])
    expect(dueItems(LEARNING_PATH, restore(s, FIVE_C), due)).toEqual([FIVE_C])
  })

  it('still suggests something when everything in reach is set aside for the day', () => {
    let s = emptyPathState()
    for (const item of LEARNING_PATH) s = snooze(s, item, NOW)
    expect(next(s)).not.toBeNull()
  })
})

describe('mixing', () => {
  it('never gives more than two reviews in a row while there is new material', () => {
    let s = emptyPathState()
    for (const item of LEARNING_PATH.filter((i) => i.stage === 1 && i.reviewable && !i.ladder).slice(0, 8)) {
      s = rated(s, item, 1)
    }
    const kinds: string[] = []
    for (let i = 0; i < 9; i++) {
      const n = next(s, addDays(NOW, 5))!
      kinds.push(n.kind)
      s = rated(s, n.item, 3, addDays(NOW, 5))
    }
    expect(kinds.join(' ')).toBe('review review new review review new review review new')
  })

  it('varies the kind of activity from one new item to the next', () => {
    let s = emptyPathState()
    let last = ''
    for (let i = 0; i < 12; i++) {
      const { item } = next(s)!
      expect(item.strand).not.toBe(last)
      last = item.strand
      s = rated(s, item, 3)
    }
  })

  it("starts each kind of activity with the stage's core, not an extra", () => {
    let s = emptyPathState()
    const started = new Map<string, string>()
    while (s.stage === 1) {
      const { item } = next(s)!
      if (!started.has(item.strand)) started.set(item.strand, item.id)
      s = rated(s, item, 3)
    }
    expect(started.get('reading')).toBe('quiz:note-naming:1')
    expect(started.get('pieces')).toBe('song:twinkle-twinkle')
  })

  it('does not answer "Not now" with a harder level of the same thing', () => {
    let s = snooze(chooseStage(emptyPathState(), 2), get('quiz:intervals:1'), NOW)
    for (let i = 0; i < 200; i++) {
      const n = next(s)
      if (n?.kind !== 'new') break
      expect(n.item.ladder?.id).not.toBe('quiz:intervals')
      s = rated(s, n.item, 3)
      if (s.stage !== 2) break
    }
  })

  it('retires easier levels once a higher one is solid', () => {
    const [l1, l2] = [get('quiz:intervals:1'), get('quiz:intervals:2')]
    const later = addDays(NOW, 60)
    const weak = rated(rated(emptyPathState(), l1, 3), l2, 1)
    expect(dueItems(LEARNING_PATH, weak, later)).toContain(l1)
    const solid = rated(rated(emptyPathState(), l1, 3), l2, 3)
    expect(dueItems(LEARNING_PATH, solid, later)).toEqual([l2])
  })
})

describe('stages', () => {
  const finishStage1 = (rating: PathRating) =>
    LEARNING_PATH.filter((i) => i.core && i.stage === 1).reduce((s, i) => rated(s, i, rating), emptyPathState())

  it('moves up once the core is done', () => {
    expect(finishStage1(2).stage).toBe(2)
  })

  it('waits while much of the core needs work, but the player can move on anyway', () => {
    const s = finishStage1(1)
    expect(s.stage).toBe(1)
    expect(next(chooseStage(s, 2))).not.toBeNull()
    expect(chooseStage(s, 2).stage).toBe(2)
  })

  it('jumping ahead starts at that level and keeps earlier material as extras', () => {
    let s = emptyPathState()
    for (let i = 0; i < 4; i++) s = rated(s, next(s)!.item, 3)
    s = chooseStage(s, 4)
    for (let i = 0; i < 10; i++) {
      expect(next(s)!.item.stage).toBe(4)
      s = rated(s, next(s)!.item, 2)
    }
    const seen = new Set<number>()
    for (let i = 0; i < 400; i++) {
      const n = next(s)
      if (!n || n.kind !== 'new') break
      seen.add(n.item.stage)
      s = rated(s, n.item, 2)
    }
    expect(seen).toContain(1)
  })
})

describe('practice outside the path', () => {
  const record = (lessonId: string, at: Date, segment = '') => ({ lessonId, segment, at: at.toISOString() })

  it('credits history and starts at the matching stage', () => {
    const records = LEARNING_PATH.filter((i) => i.stage === 3 && i.link?.kind === 'lesson' && i.core).map((i) =>
      record(i.link!.kind === 'lesson' ? i.link!.lessonId : '', NOW),
    )
    const s = initialState(LEARNING_PATH, records)
    expect(s.stage).toBe(3)
    expect(s.entries['lesson:scale-A-natural-minor'].last).toBe(2)
  })

  it('credits only the quiz level that was played', () => {
    const s = creditHistory(LEARNING_PATH, emptyPathState(), [record('quiz-intervals', NOW, 'Level 2')])
    expect(Object.keys(s.entries)).toEqual(['quiz:intervals:2'])
  })

  it('never lowers an item', () => {
    const s = rated(emptyPathState(), FIVE_C, 4)
    const before = s.entries[FIVE_C.id]
    // Not due yet: untouched.
    expect(creditHistory(LEARNING_PATH, s, [record('five-finger-C', addDays(NOW, 1))])).toBe(s)
    // Due: refreshed, and the rating stays.
    const after = creditHistory(LEARNING_PATH, s, [record('five-finger-C', addDays(NOW, 30))]).entries[FIVE_C.id]
    expect(after.last).toBe(4)
    expect(after.card!.stability).toBeGreaterThanOrEqual(before.card!.stability)
  })

  it('applies each record once', () => {
    const records = [record('five-finger-C', NOW)]
    const once = creditHistory(LEARNING_PATH, emptyPathState(), records)
    expect(creditHistory(LEARNING_PATH, once, records)).toBe(once)
  })

  it('leaves the active item to the player', () => {
    const s = { ...emptyPathState(), active: FIVE_C.id }
    expect(creditHistory(LEARNING_PATH, s, [record('five-finger-C', NOW)])).toBe(s)
  })
})

describe('long-run simulation', () => {
  function simulate(rating: PathRating, days: number, perDay: number) {
    let s = emptyPathState()
    const offered = new Set<string>()
    const ladderLevels = new Map<string, number>()
    for (let d = 0; d < days && offered.size < LEARNING_PATH.length; d++) {
      const now = addDays(NOW, d)
      for (let i = 0; i < perDay; i++) {
        const n = next(s, now)
        expect(n, `day ${d}, item ${i}`).not.toBeNull()
        const { item, kind } = n!
        if (kind === 'new' && item.ladder) {
          expect(item.ladder.level, item.id).toBe((ladderLevels.get(item.ladder.id) ?? 0) + 1)
          ladderLevels.set(item.ladder.id, item.ladder.level)
        }
        offered.add(item.id)
        s = rated(s, item, rating, now)
      }
    }
    return { s, offered }
  }

  it('eventually offers everything, with every graded series in order', () => {
    const { offered } = simulate(3, 730, 4)
    expect(LEARNING_PATH.filter((i) => !offered.has(i.id)).map((i) => i.id)).toEqual([])
  }, 60_000)

  it('always has a suggestion for someone who finds everything hard', () => {
    const { s } = simulate(1, 60, 4)
    expect(s.stage).toBe(1)
    expect(stageProgress(LEARNING_PATH, s, 1).done).toBe(stageProgress(LEARNING_PATH, s, 1).total)
  })
})

describe('theory lessons and the starting stage', () => {
  it('lessons leave no practice history, so they never hold the starting stage back', () => {
    const practiced: PathItem = { ...FIVE_C, stage: 2 }
    const lesson = LEARNING_PATH.find((i) => i.theory?.lesson)!
    const lessons = Array.from({ length: 9 }, (_, n): PathItem => ({ ...lesson, id: `${lesson.id}-${n}`, stage: 2 }))
    const records = [{ lessonId: 'five-finger-C', at: NOW.toISOString() }] as Parameters<typeof initialState>[1]
    expect(initialState([...lessons, practiced], records).stage).toBe(2)
  })
})
