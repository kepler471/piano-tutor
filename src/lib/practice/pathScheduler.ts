import { createEmptyCard, fsrs, type Card, type Grade } from 'ts-fsrs'
import { STRAND_LABELS, type PathItem, type PathStrand } from '../data/learningPath'
import { guideLinkMatcher, matchesRecord, type MatchableRecord } from './guideProgress'

/**
 * Pure logic behind the learning path: what to suggest next, and when a
 * practiced item should come back (FSRS spaced repetition, in whole days).
 *
 * Two rules matter more than the algorithm:
 * - Only the player's own rating can lower an item. Microphone results are
 *   never used to grade, block or hold back anything.
 * - Nothing is locked: every item can be skipped, and any stage chosen.
 *
 * All functions return a new state; none mutate.
 */

/** The FSRS grades, worded for practice (see RATING_LABELS). */
export type PathRating = 1 | 2 | 3 | 4

export const RATING_LABELS: Record<PathRating, string> = {
  1: 'Needs work',
  2: 'Getting there',
  3: 'Solid',
  4: 'Easy',
}

/** FSRS card with dates as ISO strings, so it survives JSON. */
export type StoredCard = Omit<Card, 'due' | 'last_review'> & { due: string; last_review?: string }

export interface PathEntry {
  /** Latest rating; set once the item has been done (or skipped as known). */
  last?: PathRating
  doneAt?: string
  card?: StoredCard
  /** Hidden until this time ("Not now"). */
  snoozedUntil?: string
  /** "Don't suggest this". */
  retired?: boolean
}

export interface PathLogEntry {
  kind: 'new' | 'review' | 'skip'
  /** Whether it was part of the current stage's core when it was done. */
  core: boolean
  strand: PathStrand
}

export interface PathState {
  stage: number
  /** Stage the player started from or jumped to; earlier material is optional. */
  floor: number
  entries: Record<string, PathEntry>
  /** Most recent last. Only used to keep suggestions varied. */
  log: PathLogEntry[]
  /** Item opened from the path and not rated yet. */
  active: string | null
}

export interface PathSuggestion {
  item: PathItem
  kind: 'new' | 'review'
  reason: string
}

export const KNOWN_CHECK_DAYS = 45
export const MAX_INTERVAL_DAYS = 180
const MAX_REVIEWS_IN_A_ROW = 2
/** One new item in this many comes from the wider material. */
const WIDER_EVERY = 3
/** A stage is finished with at most this share of its core rated "Needs work". */
const MAX_WEAK_SHARE = 0.2
const INFER_SHARE = 1 / 3
const LOG_SIZE = 20
const DAY_MS = 24 * 60 * 60 * 1000

const scheduler = fsrs({
  request_retention: 0.9,
  maximum_interval: MAX_INTERVAL_DAYS,
  enable_short_term: false, // whole days only, no repeats after a few minutes
  enable_fuzz: false,
})

export const emptyPathState = (): PathState => ({ stage: 1, floor: 1, entries: {}, log: [], active: null })

// --- helpers ---

const startOfToday = (now: Date) => new Date(now.getFullYear(), now.getMonth(), now.getDate())
const startOfTomorrow = (now: Date) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)

const isTouched = (e: PathEntry | undefined) => e?.last !== undefined
/** Dealt with: done, known, or removed by the player. */
const isResolved = (e: PathEntry | undefined) => isTouched(e) || !!e?.retired
const isSnoozed = (e: PathEntry | undefined, now: Date) => !!e?.snoozedUntil && new Date(e.snoozedUntil) > now

const toCard = (c: StoredCard): Card => ({
  ...c,
  due: new Date(c.due),
  last_review: c.last_review ? new Date(c.last_review) : undefined,
})
const toStored = (c: Card): StoredCard => ({
  ...c,
  due: c.due.toISOString(),
  last_review: c.last_review?.toISOString(),
})

function review(card: StoredCard | undefined, rating: PathRating, at: Date): StoredCard {
  // A review can't predate the previous one (e.g. the clock was changed).
  const last = card?.last_review ? new Date(card.last_review) : null
  const when = last && last > at ? last : at
  return toStored(scheduler.next(card ? toCard(card) : createEmptyCard(when), when, rating as Grade).card)
}

function withEntry(state: PathState, id: string, entry: PathEntry): PathState {
  return { ...state, entries: { ...state.entries, [id]: entry } }
}

/** Log the item and release it if it was the active one. */
function finish(state: PathState, item: PathItem, kind: PathLogEntry['kind']): PathState {
  const core = item.core && item.stage === state.stage
  return {
    ...state,
    active: state.active === item.id ? null : state.active,
    log: [...state.log, { kind, core, strand: item.strand }].slice(-LOG_SIZE),
  }
}

// --- player actions ---

export function rate(
  items: readonly PathItem[],
  state: PathState,
  item: PathItem,
  rating: PathRating,
  now: Date,
): PathState {
  const prev = state.entries[item.id]
  const card = item.reviewable ? review(prev?.card, rating, now) : undefined
  const next = withEntry(state, item.id, { last: rating, doneAt: now.toISOString(), card })
  return advanceStage(items, finish(next, item, isTouched(prev) ? 'review' : 'new'))
}

/** "I know this": skip it, with a single check-in a good while later. */
export function markKnown(items: readonly PathItem[], state: PathState, item: PathItem, now: Date): PathState {
  const rated = rate(items, state, item, 4, now)
  const entry = rated.entries[item.id]
  if (!entry.card || entry.card.scheduled_days >= KNOWN_CHECK_DAYS) return rated
  return withEntry(rated, item.id, {
    ...entry,
    card: {
      ...entry.card,
      stability: Math.max(entry.card.stability, KNOWN_CHECK_DAYS),
      scheduled_days: KNOWN_CHECK_DAYS,
      due: new Date(now.getTime() + KNOWN_CHECK_DAYS * DAY_MS).toISOString(),
    },
  })
}

/** "Not now": hide until tomorrow. */
export function snooze(state: PathState, item: PathItem, now: Date): PathState {
  const entry = { ...state.entries[item.id], snoozedUntil: startOfTomorrow(now).toISOString() }
  return finish(withEntry(state, item.id, entry), item, 'skip')
}

/** "Don't suggest this". */
export function retire(items: readonly PathItem[], state: PathState, item: PathItem): PathState {
  const next = withEntry(state, item.id, { ...state.entries[item.id], retired: true })
  return advanceStage(items, finish(next, item, 'skip'))
}

export function restore(state: PathState, item: PathItem): PathState {
  return withEntry(state, item.id, { ...state.entries[item.id], retired: undefined, snoozedUntil: undefined })
}

/** Jump anywhere. Earlier material stays available as wider practice. */
export const chooseStage = (state: PathState, stage: number): PathState => ({ ...state, stage, floor: stage })

/** Days until each rating would bring the item back. */
export function previewIntervals(state: PathState, item: PathItem, now: Date): Record<PathRating, number> {
  const card = state.entries[item.id]?.card
  const days = (r: PathRating) => review(card, r, now).scheduled_days
  return { 1: days(1), 2: days(2), 3: days(3), 4: days(4) }
}

// --- stage progress ---

export function stageProgress(
  items: readonly PathItem[],
  state: PathState,
  stage: number,
): { total: number; done: number; weak: number } {
  const core = items.filter((i) => i.core && i.stage === stage)
  return {
    total: core.length,
    done: core.filter((i) => isResolved(state.entries[i.id])).length,
    weak: core.filter((i) => state.entries[i.id]?.last === 1 && !state.entries[i.id].retired).length,
  }
}

function advanceStage(items: readonly PathItem[], state: PathState): PathState {
  const lastStage = Math.max(...items.map((i) => i.stage))
  let stage = state.stage
  while (stage < lastStage) {
    const { total, done, weak } = stageProgress(items, state, stage)
    if (done < total || weak > total * MAX_WEAK_SHARE) break
    stage++
  }
  return stage === state.stage ? state : { ...state, stage }
}

// --- practice done outside the path ---

/**
 * Credit practice logged by the ordinary screens as "Getting there". It only
 * ever helps: it introduces new items and refreshes ones that were due. The
 * active item is left alone so the player's own rating decides it.
 */
export function creditHistory(
  items: readonly PathItem[],
  state: PathState,
  records: readonly MatchableRecord[],
): PathState {
  let next = state
  for (const item of items) {
    if (!item.link || item.id === state.active) continue
    const matcher = guideLinkMatcher(item.link)
    if (!matcher) continue
    let latest: string | null = null
    for (const r of records) {
      if ((latest === null || r.at > latest) && matchesRecord(matcher, r)) latest = r.at
    }
    const prev = state.entries[item.id]
    if (latest === null || (prev?.card && latest < prev.card.due)) continue
    const at = new Date(latest)
    if (Number.isNaN(at.getTime())) continue
    next = withEntry(next, item.id, {
      ...prev,
      last: Math.max(prev?.last ?? 2, 2) as PathRating,
      doneAt: latest,
      card: review(prev?.card, 2, at),
    })
  }
  return next === state ? state : advanceStage(items, next)
}

/** The highest stage where a fair share of the core has been practiced. */
export function inferStage(items: readonly PathItem[], state: PathState): number {
  let stage = 1
  for (const s of new Set(items.map((i) => i.stage))) {
    // Only linked activities leave a practice history to judge by.
    const core = items.filter((i) => i.core && i.stage === s && i.reviewable && i.link)
    const touched = core.filter((i) => isTouched(state.entries[i.id])).length
    if (core.length > 0 && touched / core.length >= INFER_SHARE) stage = Math.max(stage, s)
  }
  return stage
}

/** First visit: start from whatever the practice history shows. */
export function initialState(items: readonly PathItem[], records: readonly MatchableRecord[]): PathState {
  const credited = creditHistory(items, emptyPathState(), records)
  const stage = Math.max(credited.stage, inferStage(items, credited))
  return { ...credited, stage, floor: stage }
}

// --- choosing what comes next ---

/** Highest level rated at least "Solid", per ladder. */
function masteredLevels(items: readonly PathItem[], state: PathState): Map<string, number> {
  const best = new Map<string, number>()
  for (const { id, ladder } of items) {
    if (ladder && (state.entries[id]?.last ?? 0) >= 3) {
      best.set(ladder.id, Math.max(best.get(ladder.id) ?? 0, ladder.level))
    }
  }
  return best
}

/** Everything that could be reviewed, most forgotten first. */
function reviewPool(items: readonly PathItem[], state: PathState, now: Date): PathItem[] {
  const mastered = masteredLevels(items, state)
  return items
    .filter((i) => {
      const e = state.entries[i.id]
      if (!e?.card || e.retired || isSnoozed(e, now)) return false
      return !i.ladder || i.ladder.level >= (mastered.get(i.ladder.id) ?? 0)
    })
    .map((item) => ({
      item,
      recall: scheduler.get_retrievability(toCard(state.entries[item.id].card!), now, false),
    }))
    .sort((a, b) => a.recall - b.recall)
    .map((x) => x.item)
}

/** Reviews due by the end of today, most forgotten first. */
export function dueItems(items: readonly PathItem[], state: PathState, now: Date): PathItem[] {
  const tomorrow = startOfTomorrow(now)
  return reviewPool(items, state, now).filter((i) => new Date(state.entries[i.id].card!.due) < tomorrow)
}

const isEasierLevel = (a: PathItem, b: PathItem) =>
  !!a.ladder && a.ladder.id === b.ladder?.id && a.ladder.level < b.ladder.level

function pickNew(items: readonly PathItem[], state: PathState, now: Date): PathItem | null {
  const mastered = masteredLevels(items, state)
  const inScope = items.filter((i) => i.stage <= state.stage)
  const setAside = inScope.filter((i) => !isResolved(state.entries[i.id]) && isSnoozed(state.entries[i.id], now))
  const open = inScope.filter((i) => {
    const e = state.entries[i.id]
    if (isResolved(e) || isSnoozed(e, now)) return false
    // "Not now" to a level must not bring up the harder one instead.
    if (setAside.some((s) => isEasierLevel(s, i))) return false
    // Someone who jumped ahead doesn't need the levels below one they've mastered.
    return !(i.ladder && i.stage < state.floor && i.ladder.level < (mastered.get(i.ladder.id) ?? 0))
  })
  if (open.length === 0) return null

  const isCore = (i: PathItem) => i.core && i.stage === state.stage
  const core = open.filter(isCore)
  // This stage's extras wait until the core of their strand has been started,
  // and an extra level waits for the core level it builds on.
  const begun = new Set(inScope.filter((i) => isCore(i) && isResolved(state.entries[i.id])).map((i) => i.strand))
  const waits = (i: PathItem) =>
    core.some((c) => isEasierLevel(c, i) || (i.stage === state.stage && c.strand === i.strand && !begun.has(i.strand)))
  const allWider = open.filter((i) => !isCore(i) && !waits(i))
  // Material the player jumped over comes last, once their own level runs out.
  const atLevel = allWider.filter((i) => i.stage >= state.floor)
  const wider = atLevel.length || core.length ? atLevel : allWider
  const recentNew = state.log.filter((l) => l.kind === 'new').slice(-(WIDER_EVERY - 1))
  const widerTurn = recentNew.length === WIDER_EVERY - 1 && recentNew.every((l) => l.core)
  const useWider = core.length === 0 || (widerTurn && wider.length > 0)
  const pool = useWider ? wider : core
  const universe = inScope.filter((i) => isCore(i) !== useWider)

  // The least complete strand goes first, avoiding the one just practiced.
  const completeness = (strand: PathStrand) => {
    const all = universe.filter((i) => i.strand === strand)
    return all.filter((i) => isResolved(state.entries[i.id])).length / all.length
  }
  const lastStrand = state.log.at(-1)?.strand
  const strands = (Object.keys(STRAND_LABELS) as PathStrand[]).filter((s) => pool.some((i) => i.strand === s))
  const varied = strands.filter((s) => s !== lastStrand)
  const { strand } = (varied.length ? varied : strands)
    .map((s) => ({ strand: s, done: completeness(s) }))
    .reduce((a, b) => (b.done < a.done ? b : a))

  const pick = pool.find((i) => i.strand === strand)!

  // Never offer a level while an easier one from the same series is waiting.
  const easier = open
    .filter((i) => isEasierLevel(i, pick) && i.stage >= Math.min(state.floor, pick.stage))
    .sort((a, b) => a.ladder!.level - b.ladder!.level)
  return easier[0] ?? pick
}

function daysAgo(iso: string | undefined, now: Date): string {
  const days = iso ? Math.round((startOfToday(now).getTime() - startOfToday(new Date(iso)).getTime()) / DAY_MS) : 0
  return days <= 0 ? 'earlier today' : days === 1 ? 'yesterday' : `${days} days ago`
}

/** The one thing to do now. Null only when the player has removed everything. */
export function nextItem(items: readonly PathItem[], state: PathState, now: Date): PathSuggestion | null {
  const due = dueItems(items, state, now)
  const recent = state.log.filter((l) => l.kind !== 'skip').slice(-MAX_REVIEWS_IN_A_ROW)
  const reviewedEnough = recent.length === MAX_REVIEWS_IN_A_ROW && recent.every((l) => l.kind === 'review')
  const fresh = due.length === 0 || reviewedEnough ? pickNew(items, state, now) : null

  if (fresh) {
    const isNextStep = fresh.core && fresh.stage === state.stage
    const why = isNextStep ? `the next step in stage ${fresh.stage}` : `something extra from stage ${fresh.stage}`
    return { item: fresh, kind: 'new', reason: `New: ${why}.` }
  }

  const pool = due.length ? due : reviewPool(items, state, now)
  if (pool.length) {
    // Practicing ahead of schedule: avoid handing back what was done today.
    const today = startOfToday(now)
    const item = pool.find((i) => new Date(state.entries[i.id].doneAt ?? 0) < today) ?? pool[0]
    const when = daysAgo(state.entries[item.id].doneAt, now)
    const why = due.length ? 'Time to refresh it.' : 'Nothing is due, so this keeps it fresh.'
    return { item, kind: 'review', reason: `Review: last practiced ${when}. ${why}` }
  }

  // Everything in reach is set aside: bring that back, or look further ahead.
  const left = items.filter((i) => !isResolved(state.entries[i.id]))
  const item =
    left.find((i) => i.stage <= state.stage) ??
    left[0] ??
    items.find((i) => state.entries[i.id]?.card && !state.entries[i.id].retired)
  if (!item) return null
  const kind = isTouched(state.entries[item.id]) ? 'review' : 'new'
  return { item, kind, reason: 'You set everything else aside for today.' }
}
