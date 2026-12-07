import { Note } from 'tonal'
import type { PlayableNote } from '../../audio/schedule'
import type { GrandScoreModel, ScoreEvent, ScoreModel } from '../../notation/vexScore'
import type { LessonStep } from '../lessons/types'
import type { MusicExample } from './types'

/**
 * The lessons' one-line music notation. One string gives the score, the
 * playback and the notes to play, so the three can never disagree.
 *
 *   C4:q  F#4:8  C4+E4+G4:h.  r:q      note, chord, dotted, rest (w h q 8 16)
 *   ~ tie to next   ' staccato   _ tenuto   > accent   ^ fermata   @text label below
 *       (in that order after the length, e.g. C4:q'>@1 ; '_' in a label = space)
 *   |        barline
 *   !mf      dynamic, from the next note on
 *   ( )      slur            [< ] crescendo      [> ] diminuendo
 *   { ^ }    pedal down, change at the next note, up at the previous note
 *   |: :|    repeat (each is also a barline); [1 and [2 begin the two endings
 *   &rit &accel &tempo    playback slows down, speeds up, returns to tempo
 */

interface ParsedEvent {
  names: string[]
  startBeat: number
  beats: number
  bar: number
  duration: string
  dots: number
  tie: boolean
  articulations: ('staccato' | 'tenuto' | 'accent' | 'fermata')[]
  dynamic?: string
  label?: string
  endsBar: boolean
  repeatStart: boolean
  repeatEnd: boolean
  ending?: 1 | 2
  /** Where playback starts slowing down or speeding up, or goes back */
  pace?: 'rit' | 'accel' | 'tempo'
}

type Range = [number, number]

export interface ParsedMusic {
  events: ParsedEvent[]
  /** Beats in each bar, for checking against the time signature */
  bars: number[]
  slurs: Range[]
  hairpins: { range: Range; type: 'cresc' | 'dim' }[]
  /** Each pedal: event indices where it goes down, changes and comes up */
  pedals: number[][]
}

const BEATS: Record<string, number> = { w: 4, h: 2, q: 1, '8': 0.5, '16': 0.25 }
const VELOCITY: Record<string, number> = { pp: 0.2, p: 0.35, mp: 0.5, mf: 0.65, f: 0.85, ff: 1 }
const DEFAULT_VELOCITY = 0.7
const NOTE = /^([^:]+):(w|h|q|8|16)(\.?)(~?)(['_>^]*)(?:@(.+))?$/

export function parseMusic(source: string): ParsedMusic {
  const out: ParsedMusic = { events: [], bars: [], slurs: [], hairpins: [], pedals: [] }
  const { events } = out
  let beat = 0
  let barStart = 0
  let dynamic: string | undefined
  let slur: number | null = null
  let hairpin: { from: number; type: 'cresc' | 'dim' } | null = null
  let pedal: number[] | null = null
  const bad = (why: string): never => {
    throw new Error(`${why} in "${source}"`)
  }
  let repeatStart = false
  let ending: 1 | 2 | undefined
  let pace: ParsedEvent['pace']
  const closeBar = () => {
    if (beat === barStart) return
    events[events.length - 1].endsBar = true
    out.bars.push(beat - barStart)
    barStart = beat
  }

  for (const t of source.trim().split(/\s+/)) {
    if (t === '|') closeBar()
    else if (t === '|:') {
      closeBar()
      repeatStart = true
    } else if (t === ':|') {
      closeBar()
      if (!events.length) bad('Nothing to repeat')
      events[events.length - 1].repeatEnd = true
    } else if (t === '[1' || t === '[2') ending = t === '[1' ? 1 : 2
    else if (t === '&rit' || t === '&accel' || t === '&tempo') pace = t.slice(1) as ParsedEvent['pace']
    else if (t.startsWith('!')) {
      dynamic = t.slice(1)
      if (!(dynamic in VELOCITY)) bad(`Unknown dynamic ${t}`)
    } else if (t === '(') slur = events.length
    else if (t === ')') {
      if (slur === null) bad('Unopened slur')
      out.slurs.push([slur!, events.length - 1])
      slur = null
    } else if (t === '[<' || t === '[>') hairpin = { from: events.length, type: t === '[<' ? 'cresc' : 'dim' }
    else if (t === ']') {
      if (!hairpin) bad('Unopened hairpin')
      out.hairpins.push({ range: [hairpin!.from, events.length - 1], type: hairpin!.type })
      hairpin = null
    } else if (t === '{') pedal = [events.length]
    else if (t === '^') {
      if (!pedal) bad('Pedal change without pedal')
      pedal!.push(events.length)
    } else if (t === '}') {
      if (!pedal) bad('Unopened pedal')
      out.pedals.push([...pedal!, events.length - 1])
      pedal = null
    } else {
      const m = NOTE.exec(t)
      if (!m) return bad(`Bad token ${t}`)
      const names = m[1] === 'r' ? [] : m[1].split('+')
      for (const n of names) if (Note.midi(n) === null) bad(`Bad note ${n}`)
      const beats = BEATS[m[2]] * (m[3] ? 1.5 : 1)
      events.push({
        names,
        startBeat: beat,
        beats,
        bar: out.bars.length,
        duration: m[2],
        dots: m[3] ? 1 : 0,
        tie: m[4] === '~',
        articulations: [...m[5]].map((c) => (c === "'" ? 'staccato' : c === '_' ? 'tenuto' : c === '^' ? 'fermata' : 'accent')),
        dynamic,
        label: m[6]?.replace(/_/g, ' '),
        endsBar: false,
        repeatStart,
        repeatEnd: false,
        ending,
        pace,
      })
      dynamic = undefined
      repeatStart = false
      ending = undefined
      pace = undefined
      beat += beats
    }
  }
  if (slur !== null || hairpin || pedal) bad('Unclosed slur, hairpin or pedal')
  closeBar()
  return out
}

/** The music in playing order: repeats written out, with each event's written index. */
export function expandRepeats(source: string): { notes: string; written: number[] } {
  const isNote = (t: string) => NOTE.test(t)
  type Token = { t: string; index: number }
  let count = 0
  const tokens = source.trim().split(/\s+/).map((t): Token => ({ t, index: isNote(t) ? count++ : -1 }))
  const bar: Token = { t: '|', index: -1 }
  const out: Token[] = []
  let section: Token[] = []
  let firstEnding: number | null = null
  for (const token of tokens) {
    if (token.t === '|:') {
      out.push(bar)
      section = []
      firstEnding = null
    } else if (token.t === '[1') firstEnding = section.length
    else if (token.t === '[2') continue
    else if (token.t === ':|') {
      out.push(bar, ...section.slice(0, firstEnding ?? undefined), bar)
      section = []
      firstEnding = null
    } else {
      out.push(token)
      section.push(token)
    }
  }
  return {
    notes: out.map((x) => x.t).join(' '),
    written: out.filter((x) => x.index >= 0).map((x) => x.index),
  }
}

function scoreEvents(music: ParsedMusic): ScoreEvent[] {
  return music.events.map((ev): ScoreEvent => ({
    keys: ev.names.map((n) => {
      const { letter, acc, oct } = Note.get(n)
      return `${letter.toLowerCase()}${acc}/${oct}`
    }),
    duration: ev.duration,
    dots: ev.dots,
    rest: ev.names.length === 0,
    endsBar: ev.endsBar,
    tie: ev.tie,
    articulations: ev.articulations,
    dynamic: ev.dynamic,
    label: ev.label,
    repeatStart: ev.repeatStart,
    repeatEnd: ev.repeatEnd,
    ending: ev.ending,
  }))
}

export function exampleGrandScore(ex: MusicExample): GrandScoreModel {
  const [top, bottom] = ex.time ?? [4, 4]
  return {
    grand: true,
    keySignature: ex.key ?? 'C',
    timeSignature: `${top}/${bottom}`,
    beamBeats: bottom === 8 ? 1.5 : 1,
    treble: scoreEvents(parseMusic(ex.notes)),
    bass: scoreEvents(parseMusic(ex.left ?? 'r:w')),
  }
}

export function exampleScore(ex: MusicExample): ScoreModel {
  const music = parseMusic(ex.notes)
  const [top, bottom] = ex.time ?? [4, 4]
  return {
    clef: ex.clef ?? 'treble',
    keySignature: ex.key ?? 'C',
    timeSignature: `${top}/${bottom}`,
    beamBeats: bottom === 8 ? 1.5 : 1,
    slurs: music.slurs,
    hairpins: music.hairpins,
    pedals: music.pedals,
    events: scoreEvents(music),
  }
}

/** Tied notes become one sound; `event` is the index of the first of them. */
function sounds(music: ParsedMusic): { event: number; last: number; names: string[]; beats: number }[] {
  const out: { event: number; last: number; names: string[]; beats: number }[] = []
  music.events.forEach((ev, i) => {
    if (i > 0 && music.events[i - 1].tie) {
      const prev = out[out.length - 1]
      prev.beats += ev.beats
      prev.last = i
    } else if (ev.names.length) out.push({ event: i, last: i, names: ev.names, beats: ev.beats })
  })
  return out
}

const FERMATA_STRETCH = 2
const PACE = { rit: 1.8, accel: 0.55 }

/** Written beat → played beat, with fermatas and changes of pace. */
function paceMap(music: ParsedMusic): (beat: number) => number {
  const { events } = music
  const stretch = events.map(() => 1)
  events.forEach((ev, a) => {
    if (!ev.pace || ev.pace === 'tempo') return
    const back = events.findIndex((e, i) => i > a && e.pace === 'tempo')
    const b = (back === -1 ? events.length : back) - 1
    for (let i = a; i <= b; i++) stretch[i] = 1 + ((PACE[ev.pace] - 1) * (i - a + 1)) / (b - a + 1)
  })
  events.forEach((ev, i) => {
    if (ev.articulations.includes('fermata')) stretch[i] *= FERMATA_STRETCH
  })
  const starts = [0]
  events.forEach((ev, i) => starts.push(starts[i] + ev.beats * stretch[i]))
  return (beat) => {
    let i = events.findIndex((ev) => beat < ev.startBeat + ev.beats)
    if (i === -1) i = events.length - 1
    return starts[i] + (beat - events[i].startBeat) * stretch[i]
  }
}

/** Dynamics, touch, pedal, repeats and changes of pace are all audible. */
export function examplePlayback(ex: MusicExample): PlayableNote[] {
  return [ex.notes, ...(ex.left ? [ex.left] : [])].flatMap(partPlayback)
}

function partPlayback(source: string): PlayableNote[] {
  const music = parseMusic(expandRepeats(source).notes)
  const played = paceMap(music)
  const { events } = music
  const beatOf = (i: number) => events[i].startBeat
  const endOf = (i: number) => events[i].startBeat + events[i].beats

  let level = DEFAULT_VELOCITY
  const levels = events.map((ev) => (level = ev.dynamic ? VELOCITY[ev.dynamic] : level))
  for (const { range: [a, b], type } of music.hairpins) {
    const marked = events[b].dynamic ?? events[b + 1]?.dynamic
    const target = marked ? VELOCITY[marked] : levels[a] + (type === 'cresc' ? 0.35 : -0.35)
    const from = levels[a]
    for (let i = a; i <= b; i++) levels[i] = from + ((target - from) * (i - a)) / Math.max(1, b - a)
    // Without a new marking, the level that was reached stays.
    for (let i = b + 1; i < events.length && !events[i].dynamic; i++) levels[i] = target
  }

  return sounds(music).flatMap(({ event, last, names, beats }) => {
    const { articulations } = events[event]
    let length = beats
    if (articulations.includes('staccato')) length *= 0.4
    else if (music.slurs.some(([a, b]) => event >= a && last < b)) length *= 1.06
    else if (music.slurs.some(([, b]) => last === b)) length *= 0.75
    let end = beatOf(event) + length
    for (const p of music.pedals) {
      for (let k = 0; k < p.length - 1; k++) {
        const up = k === p.length - 2 ? endOf(p[k + 1]) : beatOf(p[k + 1]) + 0.1
        if (beatOf(event) >= beatOf(p[k]) && beatOf(event) < up - 0.11) end = Math.max(end, up)
      }
    }
    const boost = articulations.includes('accent') ? 0.25 : articulations.includes('tenuto') ? 0.08 : 0
    const velocity = Math.min(1, Math.max(0.15, levels[event] + boost))
    return names.map((n) => ({
      midi: Note.midi(n)!,
      startBeat: played(beatOf(event)),
      durationBeats: played(end) - played(beatOf(event)),
      velocity,
    }))
  })
}

/** What to play, plus the score event each step belongs to. */
export function exampleSteps(ex: MusicExample): { steps: LessonStep[]; events: number[] } {
  const { notes, written } = expandRepeats(ex.notes)
  const all = sounds(parseMusic(notes))
  return {
    steps: all.map((s) => ({ midis: s.names.map((n) => Note.midi(n)!), fingers: s.names.map(() => null) })),
    events: all.map((s) => written[s.event]),
  }
}
