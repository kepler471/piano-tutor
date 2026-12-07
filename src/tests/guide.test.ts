import { describe, expect, it } from 'vitest'
import { CHORD_UNITS, METHOD_CHORD_UNIT } from '../lib/data/chordPath'
import { GUIDE_STAGES, METHOD_GUIDE_STAGE, guideHref, type GuideLink } from '../lib/data/guide'
import { LEARNING_PATH, pathItemHref } from '../lib/data/learningPath'
import { allLessons } from '../lib/data/lessons'
import { RHYTHM_PATTERNS } from '../lib/data/rhythms'
import { SONG_CATALOG } from '../lib/data/songs/catalog'
import { QUIZ_LEVEL_COUNTS } from '../lib/quiz/modes'
import { parseRoute } from '../lib/routing'
import { SCREENS, screenRoute } from '../lib/screens'
import { SIGHT_LEVELS } from '../lib/sightread/generator'
import { CHORD_QUALITIES, getChord } from '../lib/theory/chords'
import { getScale, SCALE_TYPES } from '../lib/theory/scales'

/**
 * Integrity tests for the learning guide: every deep link must resolve to
 * real content, so guide authoring mistakes fail CI instead of producing
 * dead links in the app.
 */

const allLinks: { stageId: string; link: GuideLink }[] = GUIDE_STAGES.flatMap((stage) => {
  const links = [
    ...stage.technique,
    ...stage.repertoire,
    ...stage.chords,
    ...stage.ear,
    ...stage.rhythm,
    ...stage.sight,
    ...stage.theory.flatMap((t) => t.links),
    ...stage.more.flatMap((g) => g.links),
  ]
  return links.map((link) => ({ stageId: stage.id, link }))
})

describe('guide link integrity', () => {
  const lessonIds = new Set(allLessons().map((l) => l.id))
  const songIds = new Set(SONG_CATALOG.map((s) => s.id))

  it('has at least one link per stage section that should never be empty', () => {
    for (const stage of GUIDE_STAGES) {
      expect(stage.technique.length, `${stage.id} technique`).toBeGreaterThan(0)
      expect(stage.repertoire.length, `${stage.id} repertoire`).toBeGreaterThan(0)
      expect(stage.ear.length, `${stage.id} ear`).toBeGreaterThan(0)
    }
  })

  it('lesson links resolve to real lesson ids', () => {
    for (const { stageId, link } of allLinks) {
      if (link.kind !== 'lesson') continue
      expect(lessonIds.has(link.lessonId), `${stageId}: lesson ${link.lessonId}`).toBe(true)
    }
  })

  it('song links resolve to catalog ids', () => {
    for (const { stageId, link } of allLinks) {
      if (link.kind !== 'song') continue
      expect(songIds.has(link.songId), `${stageId}: song ${link.songId}`).toBe(true)
    }
  })

  it('quiz links stay within each mode level range', () => {
    for (const { stageId, link } of allLinks) {
      if (link.kind !== 'quiz') continue
      const max = QUIZ_LEVEL_COUNTS[link.mode]
      expect(max, `${stageId}: quiz mode ${link.mode}`).toBeDefined()
      expect(link.level, `${stageId}: ${link.mode} level`).toBeGreaterThanOrEqual(1)
      expect(link.level, `${stageId}: ${link.mode} level`).toBeLessThanOrEqual(max)
    }
  })

  it('rhythm links point at levels that have patterns', () => {
    for (const { stageId, link } of allLinks) {
      if (link.kind !== 'rhythm') continue
      const patterns = RHYTHM_PATTERNS.filter((p) => p.level === link.level)
      expect(patterns.length, `${stageId}: rhythm level ${link.level}`).toBeGreaterThan(0)
    }
  })

  it('scale and chord links resolve in the theory library', () => {
    for (const { stageId, link } of allLinks) {
      if (link.kind === 'scale') {
        expect(() => getScale(link.root, link.type), `${stageId}: scale ${link.root} ${link.type}`).not.toThrow()
      }
      if (link.kind === 'chord') {
        expect(
          () => getChord(link.root, link.quality, 0),
          `${stageId}: chord ${link.root} ${link.quality}`,
        ).not.toThrow()
      }
    }
  })

  it('route links target known routes (query strings allowed)', () => {
    for (const { stageId, link } of allLinks) {
      if (link.kind !== 'route') continue
      const path = link.route.split('?')[0]
      expect(screenRoute(path), `${stageId}: route ${link.route}`).toBeDefined()
    }
  })

  it('every href parses back to a known route', () => {
    for (const { stageId, link } of allLinks) {
      const href = guideHref(link)
      expect(href.startsWith('#/'), `${stageId}: ${href}`).toBe(true)
      const { path } = parseRoute(href)
      expect(screenRoute(path), `${stageId}: ${href} → ${path}`).toBeDefined()
    }
  })

  it('every href carries from=guide so target screens can offer a way back', () => {
    for (const { stageId, link } of allLinks) {
      const { params } = parseRoute(guideHref(link))
      expect(params.from, `${stageId}: ${guideHref(link)}`).toBe('guide')
    }
  })
})

/**
 * The reverse check: everything in the app has a place in the guide, and so on
 * the learning path. If this fails after adding content, put a link to it in
 * guide.ts (core) or guideMore.ts, at the stage where it becomes playable.
 */
describe('the guide and learning path cover the whole app', () => {
  const required: Record<string, string[]> = {
    lessons: allLessons().map((l) => `lesson:${l.id}`),
    songs: SONG_CATALOG.map((s) => `song:${s.id}`),
    'quiz levels': Object.entries(QUIZ_LEVEL_COUNTS).flatMap(([mode, n]) =>
      Array.from({ length: n }, (_, i) => `quiz:${mode}:${i + 1}`),
    ),
    'rhythm levels': [...new Set(RHYTHM_PATTERNS.map((p) => `rhythm:${p.level}`))],
    'sight-reading levels': Object.keys(SIGHT_LEVELS).map((l) => `sight:${l}`),
    'scale types': SCALE_TYPES.map((t) => `scale:${t.id}`),
    'chord qualities': CHORD_QUALITIES.map((q) => `chord:${q.id}`),
  }
  const onPath = new Set(LEARNING_PATH.map((i) => i.id))

  for (const [what, ids] of Object.entries(required)) {
    it(`includes all ${what}`, () => {
      expect(ids.filter((id) => !onPath.has(id))).toEqual([])
    })
  }

  it('reaches every screen (or the screen opts out in lib/screens.ts)', () => {
    const reached = new Set(LEARNING_PATH.map((i) => screenRoute(parseRoute(pathItemHref(i)).path)))
    const missing = SCREENS.filter((s) => !('inGuide' in s) && !reached.has(s.route))
    expect(missing.map((s) => s.route)).toEqual([])
  })

  it('includes every theory section of the guide and the chord path', () => {
    const sections = new Set(LEARNING_PATH.flatMap((i) => i.theory ?? []))
    const all = [...GUIDE_STAGES, ...CHORD_UNITS].flatMap((s) => s.theory)
    expect(all.filter((t) => !sections.has(t)).map((t) => t.title)).toEqual([])
  })

  it('places graded series in order: a higher level never sits at an earlier stage', () => {
    for (const item of LEARNING_PATH) {
      const { ladder, stage } = item
      if (!ladder || ladder.level === 1) continue
      const below = LEARNING_PATH.find((i) => i.ladder?.id === ladder.id && i.ladder.level === ladder.level - 1)
      expect(below!.stage, item.id).toBeLessThanOrEqual(stage)
    }
  })

  it('every path item opens a real screen and carries from=path', () => {
    for (const item of LEARNING_PATH) {
      const { path, params } = parseRoute(pathItemHref(item))
      expect(screenRoute(path), item.id).toBeDefined()
      expect(params.from, item.id).toBe('path')
      if (item.theory) expect(params.read).toBe(item.id)
    }
  })
})

describe('method → guide-stage chips', () => {
  const stageIds = new Set(GUIDE_STAGES.map((s) => s.id))

  it('every mapped stage id exists', () => {
    for (const [method, stageId] of Object.entries(METHOD_GUIDE_STAGE)) {
      expect(stageIds.has(stageId), `${method} → ${stageId}`).toBe(true)
    }
  })

  it('every lesson method (plus sight-reading) has a mapping in the guide or the chord path', () => {
    const methods = new Set([...allLessons().map((l) => l.method), 'Sight-reading'])
    for (const method of methods) {
      expect(
        METHOD_GUIDE_STAGE[method] ?? METHOD_CHORD_UNIT[method],
        `method '${method}' missing from METHOD_GUIDE_STAGE and METHOD_CHORD_UNIT`,
      ).toBeDefined()
    }
  })
})

describe('guide stage content', () => {
  it('has unique stage ids and non-empty prose', () => {
    const ids = GUIDE_STAGES.map((s) => s.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const stage of GUIDE_STAGES) {
      expect(stage.title.length).toBeGreaterThan(0)
      expect(stage.gradeEquivalent.length).toBeGreaterThan(0)
      expect(stage.overview.length).toBeGreaterThan(40)
      expect(stage.goals.length).toBeGreaterThan(0)
      expect(stage.weeklyPlan.items.length).toBeGreaterThan(0)
      expect(stage.weeklyPlan.totalMinutes).toBeGreaterThan(0)
      expect(stage.moveOnWhen.length).toBeGreaterThan(0)
      expect(stage.theory.length).toBeGreaterThan(0)
      for (const section of stage.theory) {
        expect(section.body.length, `${stage.id}: ${section.title}`).toBeGreaterThan(80)
      }
    }
  })

  it('links have human-readable labels', () => {
    for (const { stageId, link } of allLinks) {
      expect(link.label.length, `${stageId}: ${JSON.stringify(link)}`).toBeGreaterThan(3)
    }
  })

  it('every stage points to external resources over https', () => {
    for (const stage of GUIDE_STAGES) {
      expect(stage.resources.length, stage.id).toBeGreaterThan(2)
      for (const res of stage.resources) {
        expect(res.url.startsWith('https://'), `${stage.id}: ${res.title}`).toBe(true)
        expect(res.note.length, `${stage.id}: ${res.title}`).toBeGreaterThan(20)
      }
    }
  })

  it('stage ids follow the stage-N pattern the voice show-stage command relies on', () => {
    GUIDE_STAGES.forEach((stage, i) => {
      expect(stage.id).toBe(`stage-${i + 1}`)
    })
  })
})
