// @vitest-environment jsdom
import { Note } from 'tonal'
import { describe, expect, it } from 'vitest'
import { schedulePlan } from '../lib/audio/schedule'
import { GUIDE_STAGES, theoryItemId } from '../lib/data/guide'
import { LEARNING_PATH } from '../lib/data/learningPath'
import { exampleGrandScore, examplePlayback, exampleScore, exampleSteps, parseMusic } from '../lib/data/theoryLessons/music'
import { drawQuestions, inlineParts, type LessonBlock, type MusicExample } from '../lib/data/theoryLessons/types'
import { printedAccidentals } from '../lib/notation/accidentals'
import { renderGrandScore, renderScore, type ScoreEvent } from '../lib/notation/vexScore'

const LESSONS = GUIDE_STAGES.flatMap((stage) =>
  stage.theory.flatMap((section) => (section.lesson ? [{ stage, section, lesson: section.lesson }] : [])),
)
const musicIn = (blocks: LessonBlock[]) =>
  blocks.flatMap((b) => (b.kind === 'example' || b.kind === 'play' ? [{ title: b.title, music: b.music }] : []))

describe('theory lessons', () => {
  it('are in every stage, and come back for review on the path', () => {
    expect(new Set(LESSONS.map((l) => l.stage.id)).size).toBe(GUIDE_STAGES.length)
    for (const { stage, section } of LESSONS) {
      const item = LEARNING_PATH.find((i) => i.id === theoryItemId(stage.id, section.title))
      expect(item, section.title).toMatchObject({ reviewable: true, core: true, strand: 'theory' })
    }
  })

  for (const { section, lesson } of LESSONS) {
    describe(section.title, () => {
      const prose = lesson.blocks.flatMap((b) => (b.kind === 'read' ? b.text : []))

      it('has in-depth reading, visuals, examples, an exercise and questions', () => {
        const count = (kind: LessonBlock['kind']) => lesson.blocks.filter((b) => b.kind === kind).length
        expect(prose.join(' ').split(/\s+/).length).toBeGreaterThanOrEqual(800)
        expect(count('visual')).toBeGreaterThanOrEqual(1)
        expect(count('example')).toBeGreaterThanOrEqual(2)
        expect(count('play')).toBeGreaterThanOrEqual(1)
        expect(lesson.questions.length).toBeGreaterThanOrEqual(6)
      })

      it('has answerable questions', () => {
        expect(new Set(lesson.questions.map((q) => q.q)).size).toBe(lesson.questions.length)
        for (const q of lesson.questions) {
          expect(q.options, q.q).toContain(q.answer)
          expect(new Set(q.options).size, q.q).toBe(q.options.length)
        }
      })

      it('cites every source it lists, and lists every source it cites', () => {
        const cited = new Set(prose.flatMap(inlineParts).flatMap((p) => (p.kind === 'ref' ? [p.n] : [])))
        expect([...cited].sort()).toEqual(lesson.sources.map((_, i) => i + 1))
        expect(lesson.furtherReading.length).toBeGreaterThan(0)
        for (const { url } of [...lesson.sources, ...lesson.furtherReading]) expect(url).toMatch(/^https:\/\//)
      })

      it('has music with full bars that can be drawn', () => {
        for (const { title, music } of musicIn(lesson.blocks)) {
          const [top, bottom] = music.time ?? [4, 4]
          const bars = [music.notes, ...(music.left ? [music.left] : [])].map((part) => parseMusic(part).bars)
          for (const beats of bars.flat()) expect(beats, title).toBeCloseTo((top * 4) / bottom)
          if (music.left) expect(bars[1].length, title).toBe(bars[0].length)
          const el = document.createElement('div')
          if (music.left) renderGrandScore(el, exampleGrandScore(music))
          else renderScore(el, exampleScore(music))
          expect(el.querySelector('svg'), title).not.toBeNull()
        }
      })

      it('keeps exercises on one staff', () => {
        for (const b of lesson.blocks) if (b.kind === 'play') expect(b.music.left, b.title).toBeUndefined()
      })

      it('has keyboard diagrams that only point at keys they show', () => {
        for (const b of lesson.blocks) {
          if (b.kind !== 'visual' || b.visual.type !== 'keyboard') continue
          const { from, to, marks, arcs = [] } = b.visual
          for (const n of [...marks.map((m) => m.note), ...arcs.flatMap((a) => [a.from, a.to])]) {
            expect(Note.midi(n)!, n).toBeGreaterThanOrEqual(Note.midi(from)!)
            expect(Note.midi(n)!, n).toBeLessThanOrEqual(Note.midi(to)!)
          }
        }
      })
    })
  }
})

describe('lesson music notation', () => {
  const ex = (notes: string, rest: Partial<MusicExample> = {}): MusicExample => ({ notes, ...rest })
  const printed = (events: ScoreEvent[], key = 'C') => printedAccidentals(events, key).map((a) => a.join())
  const accidentals = (e: MusicExample) => printed(exampleScore(e).events, e.key)

  it('prints an accidental once per bar, and again after the barline', () => {
    expect(accidentals(ex('F#4:h F#4:h | F#4:h F4:h | F4:w'))).toEqual(['#', '', '#', 'n', ''])
  })
  it('leaves out what the key signature already says', () => {
    expect(accidentals(ex('F#4:h F4:h | Bb4:w', { key: 'G' }))).toEqual(['', 'n', 'b'])
  })
  it('does not repeat an accidental on a tied note', () => {
    expect(accidentals(ex('F#4:w~ | F#4:w'))).toEqual(['#', ''])
  })
  it('turns tied notes into one sound and one thing to play', () => {
    expect(examplePlayback(ex('C4:q~ C4:h D4:q')).map((n) => n.durationBeats)).toEqual([3, 1])
    expect(exampleSteps(ex('C4:q~ C4:h r:8 D4:8')).steps.map((s) => s.midis)).toEqual([[60], [62]])
  })
  it('makes dynamics, hairpins and staccato audible', () => {
    const [soft, loud] = examplePlayback(ex('!p C4:h !f C4:h')).map((n) => n.velocity!)
    expect(loud).toBeGreaterThan(soft)
    const swell = examplePlayback(ex('!p [< C4:q C4:q C4:q ] !f C4:q')).map((n) => n.velocity!)
    expect(swell).toEqual([...swell].sort((a, b) => a - b))
    expect(swell[1]).toBeGreaterThan(swell[0])
    expect(examplePlayback(ex("C4:q'"))[0].durationBeats).toBeLessThan(0.5)
  })
  it('holds notes while the pedal is down and clears them at a change', () => {
    const [a, b, c] = examplePlayback(ex('{ C4:q E4:q ^ D4:h }'))
    expect(a.startBeat + a.durationBeats).toBeCloseTo(2.1)
    expect(b.startBeat + b.durationBeats).toBeCloseTo(2.1)
    expect(c.startBeat + c.durationBeats).toBeCloseTo(4)
  })
  it('plays and grades repeats in their real order, with both endings', () => {
    const e = ex('|: C4:w | [1 D4:w :| [2 E4:w | F4:w')
    expect(examplePlayback(e).map((n) => [n.midi, n.startBeat])).toEqual([[60, 0], [62, 4], [60, 8], [64, 12], [65, 16]])
    expect(exampleSteps(e).events).toEqual([0, 1, 0, 2, 3])
    expect(parseMusic(e.notes).bars).toEqual([4, 4, 4, 4])
  })
  it('goes back to an opening repeat sign, or to the beginning without one', () => {
    const order = (notes: string) => exampleSteps(ex(notes)).events
    expect(order('C4:w |: D4:w :| E4:w')).toEqual([0, 1, 1, 2])
    expect(order('C4:w | D4:w :|')).toEqual([0, 1, 0, 1])
  })
  it('stretches time for a fermata and a ritardando', () => {
    const [a, b] = examplePlayback(ex('C4:h^ D4:h'))
    expect([a.startBeat, b.startBeat]).toEqual([0, 4])
    const starts = examplePlayback(ex('C4:q &rit C4:q C4:q C4:q')).map((n) => n.startBeat)
    expect(starts[1]).toBe(1)
    expect(starts[3] - starts[2]).toBeGreaterThan(starts[2] - starts[1])
    expect(starts[2] - starts[1]).toBeGreaterThan(1)
  })
  it('plays both hands together and follows the barline rule on both staves', () => {
    const e = ex('F#4:w | F#4:w', { left: 'Bb2:w | B2:w' })
    expect(examplePlayback(e).map((n) => n.startBeat)).toEqual([0, 4, 0, 4])
    const score = exampleGrandScore(e)
    expect(printed(score.treble)).toEqual(['#', '#'])
    expect(printed(score.bass)).toEqual(['b', ''])
  })
  it('swings off-beat eighths', () => {
    const plan = schedulePlan(examplePlayback(ex('C4:8 D4:8')), 60, true)
    expect(plan[1].timeSec).toBeCloseTo(2 / 3)
  })
  it('rejects mistakes', () => {
    for (const bad of ['H4:q', 'C4', '!zz C4:q', '( C4:q', 'C4:q )']) expect(() => parseMusic(bad), bad).toThrow()
  })
})

describe('drawQuestions', () => {
  const { questions } = LESSONS[0].lesson
  it('leaves out the questions just shown', () => {
    const first = drawQuestions(questions, 3)
    const next = drawQuestions(questions, 3, first)
    expect(next.filter((q) => first.some((f) => f.q === q.q))).toEqual([])
  })
})
