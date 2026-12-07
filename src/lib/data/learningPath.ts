import type { QuizModeId } from '../quiz/modes'
import { CHORD_UNITS, METHOD_CHORD_UNIT } from './chordPath'
import { GUIDE_STAGES, guideHref, theoryItemId, type GuideLink, type GuideSource, type TheorySection } from './guide'
import { allLessons } from './lessons'

/**
 * The learning path's item list, derived from the guide stages and the chord
 * path's theory. There is deliberately no third curriculum here: to change
 * what the path offers, or when, edit guide.ts / guideMore.ts / chordPath.ts.
 * Which item comes next is decided by practice/pathScheduler.ts.
 */

export type PathStrand = 'technique' | 'theory' | 'pieces' | 'rhythm' | 'ear' | 'reading' | 'chords' | 'explore'

/** Display names; the order breaks ties when strands are equally complete. */
export const STRAND_LABELS: Record<PathStrand, string> = {
  technique: 'Technique',
  theory: 'Theory',
  pieces: 'Piece',
  rhythm: 'Rhythm',
  ear: 'Ear training',
  reading: 'Reading',
  chords: 'Chords',
  explore: 'Explore',
}

export interface PathItem {
  /** Stable id — persisted, so never derive it from list positions. */
  id: string
  title: string
  /** 1-based guide stage. */
  stage: number
  strand: PathStrand
  /** Core items decide when a stage is finished; the rest is wider practice. */
  core: boolean
  /** Comes back for review. Short theory texts and browse items are shown once. */
  reviewable: boolean
  /** Graded series (a quiz mode, rhythm, sight-reading) and the level in it. */
  ladder?: { id: string; level: number }
  /** Exactly one of link / theory is set. */
  link?: GuideLink
  theory?: TheorySection
}

const QUIZ_STRAND: Record<QuizModeId, PathStrand> = {
  intervals: 'ear',
  chords: 'ear',
  'scale-type': 'ear',
  cadence: 'ear',
  echo: 'ear',
  'rhythm-dictation': 'rhythm',
  'note-naming': 'reading',
  'staff-flash': 'reading',
  'read-melody': 'reading',
  'sight-read': 'reading',
  'interval-staff': 'reading',
  'key-signature': 'theory',
  'circle-of-fifths': 'theory',
  'chord-spelling': 'theory',
  'chord-function': 'theory',
}

const FREE_PLAY = '/play'

type UnplacedItem = Omit<PathItem, 'stage' | 'core'>

/** Library links collapse to one item per scale type / chord quality. */
function itemFromLink(link: GuideLink): UnplacedItem {
  const base = { title: link.label, link, reviewable: true }
  switch (link.kind) {
    case 'lesson':
      return { ...base, id: `lesson:${link.lessonId}`, strand: 'technique' }
    case 'song':
      return { ...base, id: `song:${link.songId}`, strand: 'pieces' }
    case 'quiz':
      return {
        ...base,
        id: `quiz:${link.mode}:${link.level}`,
        strand: QUIZ_STRAND[link.mode],
        ladder: { id: `quiz:${link.mode}`, level: link.level },
      }
    case 'rhythm':
      return { ...base, id: `rhythm:${link.level}`, strand: 'rhythm', ladder: { id: 'rhythm', level: link.level } }
    case 'sight':
      return { ...base, id: `sight:${link.level}`, strand: 'reading', ladder: { id: 'sight', level: link.level } }
    case 'scale':
      return { ...base, id: `scale:${link.type}`, strand: 'explore', reviewable: false }
    case 'chord':
      return { ...base, id: `chord:${link.quality}`, strand: 'explore', reviewable: false }
    case 'route':
      return { ...base, id: `route:${link.route}`, strand: 'explore', reviewable: link.route === FREE_PLAY }
  }
}

export function buildLearningPath(): PathItem[] {
  const items = new Map<string, PathItem>()
  const methodOf = new Map(allLessons().map((l) => [l.id, l.method]))
  const unitsIntroduced = new Set<string>()

  GUIDE_STAGES.forEach((stage, i) => {
    const add = (item: UnplacedItem, core: boolean) => {
      // The first appearance wins, so an item sits at its earliest stage.
      if (!items.has(item.id)) items.set(item.id, { ...item, stage: i + 1, core })
    }
    const addLink = (link: GuideLink, core: boolean) => {
      const item = itemFromLink(link)
      add(item, core && item.strand !== 'explore')
    }
    const addTheory = (owner: string, theory: TheorySection, strand: PathStrand) =>
      add(
        {
          id: theoryItemId(owner, theory.title),
          title: theory.title,
          strand,
          reviewable: theory.lesson !== undefined,
          theory,
        },
        true,
      )

    for (const link of [...stage.technique, ...stage.repertoire]) addLink(link, true)

    // Each chord unit's explanations come just before its first drill.
    for (const link of stage.chords) {
      const method = link.kind === 'lesson' ? methodOf.get(link.lessonId) : undefined
      const unit = CHORD_UNITS.find((u) => method !== undefined && u.id === METHOD_CHORD_UNIT[method])
      if (unit && !unitsIntroduced.has(unit.id)) {
        unitsIntroduced.add(unit.id)
        for (const section of unit.theory) addTheory(unit.id, section, 'chords')
      }
      add({ ...itemFromLink(link), strand: 'chords' }, true)
    }

    for (const link of [...stage.ear, ...stage.rhythm]) addLink(link, true)
    for (const section of stage.theory) {
      addTheory(stage.id, section, 'theory')
      // A full lesson has its own exercises; its links only suggest what to try.
      if (section.lesson) continue
      for (const link of section.links) {
        // Deep links into a screen illustrate the text; they aren't activities.
        if (link.kind === 'route' && link.route.includes('?')) continue
        addLink(link, true)
      }
    }
    // After theory, so naming notes comes before playing them at sight.
    for (const link of stage.sight) addLink(link, true)
    for (const group of stage.more) for (const link of group.links) addLink(link, false)
  })

  return [...items.values()]
}

export const LEARNING_PATH: readonly PathItem[] = buildLearningPath()

const itemByHref = new Map(LEARNING_PATH.flatMap((i) => (i.link ? [[guideHref(i.link), i] as const] : [])))

/**
 * The path item that opens the same thing as a guide or chord-path link. Compared
 * by target, so rating one scale doesn't tick the others of its type.
 */
export const pathItemForLink = (link: GuideLink): PathItem | undefined => itemByHref.get(guideHref(link))

/** Where Start goes: the activity's own screen, or the path's reading page. */
export function pathItemHref(item: PathItem, source: GuideSource = 'path'): string {
  const link: GuideLink = item.link ?? { kind: 'route', route: `/path?read=${encodeURIComponent(item.id)}`, label: item.title }
  return guideHref(link, source)
}
