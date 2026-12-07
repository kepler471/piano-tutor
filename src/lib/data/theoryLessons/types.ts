/**
 * In-depth theory lessons: one long page of reading with diagrams, examples to
 * hear and short exercises to play in between, then questions and references.
 * Pure data; components/TheoryLessonView.svelte draws it.
 */

export interface MusicExample {
  /** See music.ts for the notation, e.g. 'C4:q D4:q | E4+G4:h' */
  notes: string
  clef?: 'treble' | 'bass'
  /** Key signature, e.g. 'G' or 'Am'. Default C. */
  key?: string
  /** Default [4, 4] */
  time?: [number, number]
  /** Quarter notes per minute. Default 84. */
  bpm?: number
  /** Left hand on a bass staff, same bars. For listening only, not exercises. */
  left?: string
  /** Off-beat eighths are played late, at two thirds of the beat */
  swing?: boolean
}

/** Meaning of the tones: 1 main, 2 contrast, 3 special. Always add a label too. */
export type Tone = 1 | 2 | 3

export type Visual =
  | {
      type: 'keyboard'
      /** Note names; both ends must be white keys */
      from: string
      to: string
      marks: { note: string; label: string; tone?: Tone }[]
      arcs?: { from: string; to: string; label: string }[]
    }
  | {
      type: 'beats'
      /** One cell per count */
      counts: string[]
      /** Cells where a main beat starts */
      strong: number[]
      rows: { label: string; blocks: { at: number; len: number; label: string; tone?: Tone }[] }[]
    }
  | {
      type: 'timeline'
      /** Length in arbitrary units */
      length: number
      lanes: { label: string; spans: { from: number; to: number; label: string; tone?: Tone }[] }[]
      /** Loudness curve: [time, 0..1] */
      loudness?: [number, number][]
    }
  | { type: 'form'; rows: { label: string; sections: { letter: string; label: string; len: number; tone?: Tone }[] }[] }
  | { type: 'chords'; steps: { symbol: string; numeral: string; note?: string; tone?: Tone }[] }
  | { type: 'circle'; home: string; related: string[] }

/** Text supports **bold** and [1]-style references to the lesson's sources. */
export type LessonBlock =
  | { kind: 'read'; heading: string; text: string[] }
  | { kind: 'example'; title: string; caption: string; music: MusicExample }
  | { kind: 'visual'; caption: string; alt: string; visual: Visual }
  | { kind: 'play'; title: string; instruction: string; music: MusicExample }

export interface LessonQuestion {
  q: string
  options: string[]
  answer: string
  why: string
}

export interface LessonSource {
  author: string
  title: string
  url: string
  licence: string
}

export interface TheoryLesson {
  minutes: number
  blocks: LessonBlock[]
  questions: LessonQuestion[]
  /** Pages read while writing the lesson, numbered from 1 in the text. */
  sources: LessonSource[]
  furtherReading: { title: string; url: string; note: string }[]
}

// --- authoring helpers ---

export const read = (heading: string, ...text: string[]): LessonBlock => ({ kind: 'read', heading, text })
export const hear = (title: string, caption: string, music: MusicExample): LessonBlock => ({
  kind: 'example',
  title,
  caption,
  music,
})
export const see = (caption: string, alt: string, visual: Visual): LessonBlock => ({ kind: 'visual', caption, alt, visual })
export const play = (title: string, instruction: string, music: MusicExample): LessonBlock => ({
  kind: 'play',
  title,
  instruction,
  music,
})
/** The first option is the answer; options are shuffled when shown. */
export const ask = (q: string, options: [string, string, ...string[]], why: string): LessonQuestion => ({
  q,
  options,
  answer: options[0],
  why,
})

// --- reading helpers ---

export type InlinePart = { kind: 'text' | 'strong'; text: string } | { kind: 'ref'; n: number }

export function inlineParts(text: string): InlinePart[] {
  return text
    .split(/(\*\*[^*]+\*\*|\[\d+\])/)
    .filter(Boolean)
    .map((s): InlinePart => {
      if (s.startsWith('**')) return { kind: 'strong', text: s.slice(2, -2) }
      const ref = /^\[(\d+)\]$/.exec(s)
      return ref ? { kind: 'ref', n: Number(ref[1]) } : { kind: 'text', text: s }
    })
}

function shuffled<T>(items: readonly T[], rng: () => number): T[] {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

/** A few questions at a time, leaving out the ones just shown. */
export function drawQuestions(
  all: readonly LessonQuestion[],
  count: number,
  exclude: readonly LessonQuestion[] = [],
  rng: () => number = Math.random,
): LessonQuestion[] {
  const shownQs = new Set(exclude.map((q) => q.q))
  const fresh = all.filter((q) => !shownQs.has(q.q))
  return shuffled(fresh.length >= count ? fresh : all, rng)
    .slice(0, count)
    .map((q) => ({ ...q, options: shuffled(q.options, rng) }))
}
