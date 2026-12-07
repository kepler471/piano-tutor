import {
  Accidental,
  Annotation,
  AnnotationVerticalJustify,
  Articulation,
  BarlineType,
  BarNote,
  Beam,
  Curve,
  CurvePosition,
  Dot,
  Formatter,
  FretHandFinger,
  ModifierPosition,
  type RenderContext,
  Renderer,
  Stave,
  StaveConnector,
  StaveNote,
  StaveTie,
  Voice,
  VoiceMode,
} from 'vexflow'
import { Note } from 'tonal'
import { printedAccidentals } from './accidentals'
import type { ChordInfo, Finger, Hand, ScaleInfo } from '../theory/types'
import type { ChordFingering } from '../data/chordFingerings'
import type { ScaleFingering } from '../data/scaleFingerings'

export interface ScoreEvent {
  /** VexFlow keys bottom-to-top, e.g. ['c/4', 'e/4', 'g/4']; ignored for rests */
  keys: string[]
  /** 'w' | 'h' | 'q' | '8' | '16' */
  duration: string
  /** Augmentation dots on this event */
  dots?: number
  /** Per-key fingering, bottom-to-top */
  fingerings?: (Finger | null)[]
  rest?: boolean
  /** Draw a barline after this event */
  endsBar?: boolean
  // --- engraving used by the theory lessons ---
  // Two-stave scores support articulations and labels only.
  /** Tie to the next event */
  tie?: boolean
  articulations?: ('staccato' | 'tenuto' | 'accent' | 'fermata')[]
  /** e.g. 'mf', printed below */
  dynamic?: string
  /** Text below the note, e.g. a count */
  label?: string
  repeatStart?: boolean
  repeatEnd?: boolean
  /** First or second ending begins here */
  ending?: 1 | 2
}

export interface ScoreModel {
  clef: 'treble' | 'bass'
  keySignature: string
  /** e.g. '4/4'; omitted = no time signature drawn */
  timeSignature?: string
  events: ScoreEvent[]
  /** Where scale fingering numbers go; chords always render fingers left of noteheads */
  fingeringPosition?: 'above' | 'below' | 'left'
  /** Beam short notes in groups this many quarter-note beats long */
  beamBeats?: number
  /** First and last event index of each slur */
  slurs?: [number, number][]
  hairpins?: { range: [number, number]; type: 'cresc' | 'dim' }[]
  /** Event indices where each pedal goes down, changes and comes up */
  pedals?: number[][]
}

/** Two aligned staves (treble + bass). Events at the same index sound together. */
export interface GrandScoreModel {
  grand: true
  keySignature: string
  timeSignature?: string
  /** Same length as bass; pad with rests to keep alignment */
  treble: ScoreEvent[]
  bass: ScoreEvent[]
  /** Beam short notes in groups this many quarter-note beats long */
  beamBeats?: number
}

export function isGrandScore(model: ScoreModel | GrandScoreModel): model is GrandScoreModel {
  return 'grand' in model && model.grand === true
}

/** Map a beat length (quarter = 1) to a VexFlow duration + dots. */
export function durationFromBeats(beats: number): { duration: string; dots: number } {
  const table: [number, string, number][] = [
    [4, 'w', 0],
    [3, 'h', 1],
    [2, 'h', 0],
    [1.5, 'q', 1],
    [1, 'q', 0],
    [0.75, '8', 1],
    [0.5, '8', 0],
    [0.25, '16', 0],
  ]
  for (const [b, duration, dots] of table) {
    if (Math.abs(beats - b) < 1e-6) return { duration, dots }
  }
  return { duration: 'q', dots: 0 }
}

export type HighlightState = 'played' | 'correct' | 'wrong' | 'next' | 'missed'

const HIGHLIGHT_COLORS: Record<HighlightState, string> = {
  played: '#2563eb',
  correct: '#16a34a',
  wrong: '#dc2626',
  next: '#d97706',
  missed: '#94a3b8',
}

export function noteNameToVexKey(name: string): string {
  const n = Note.get(name)
  if (n.empty || n.oct === undefined) throw new Error(`Bad note name: ${name}`)
  return `${n.letter.toLowerCase()}${n.acc}/${n.oct}`
}

export function midiToVexKey(midi: number): string {
  return noteNameToVexKey(Note.fromMidiSharps(midi))
}

const FLAT_KEYS = new Set([
  'F', 'Bb', 'Eb', 'Ab', 'Db', 'Gb', 'Cb',
  'Dm', 'Gm', 'Cm', 'Fm', 'Bbm', 'Ebm', 'Abm',
])

/** Human-readable note name spelled to suit the key signature (e.g. 'Bb4' in F). */
export function midiToNameInKey(midi: number, keySignature: string): string {
  return FLAT_KEYS.has(keySignature) ? Note.fromMidi(midi) : Note.fromMidiSharps(midi)
}

/** Spell a midi note to suit the key signature (flats in flat keys). */
export function midiToVexKeyInKey(midi: number, keySignature: string): string {
  return noteNameToVexKey(midiToNameInKey(midi, keySignature))
}

function buildNote(
  ev: ScoreEvent,
  clef: 'treble' | 'bass',
  fingerPos: 'above' | 'below' | 'left',
  highlight?: HighlightState,
  autoStem = false,
): StaveNote {
  // A whole rest hangs from the line above the middle one (lesson scores only).
  const hangs = autoStem && ev.duration === 'w'
  const restKey = clef === 'treble' ? (hangs ? 'd/5' : 'b/4') : hangs ? 'f/3' : 'd/3'
  const note = new StaveNote({
    keys: ev.rest ? [restKey] : ev.keys,
    duration: ev.rest ? `${ev.duration}r` : ev.duration,
    clef,
    autoStem,
    // Makes the dot count in the spacing, so two staves line up.
    dots: ev.dots,
  })
  if (ev.dots) {
    for (let d = 0; d < ev.dots; d++) Dot.buildAndAttach([note], { all: true })
  }
  if (ev.fingerings && !ev.rest) {
    ev.fingerings.forEach((f, keyIndex) => {
      if (f == null) return
      if (fingerPos === 'left' || ev.keys.length > 1) {
        note.addModifier(
          new FretHandFinger(String(f)).setPosition(ModifierPosition.LEFT),
          keyIndex,
        )
      } else {
        const ann = new Annotation(String(f)).setFont('system-ui', 11)
        ann.setVerticalJustification(
          fingerPos === 'below' ? AnnotationVerticalJustify.BOTTOM : AnnotationVerticalJustify.TOP,
        )
        note.addModifier(ann, keyIndex)
      }
    })
  }
  if (highlight && !ev.rest) {
    const color = HIGHLIGHT_COLORS[highlight]
    note.setStyle({ fillStyle: color, strokeStyle: color })
  }
  return note
}

/** Interleave BarNotes after events flagged endsBar (except the last). */
function withBarNotes(events: ScoreEvent[], notes: StaveNote[]): (StaveNote | BarNote)[] {
  return events.flatMap((ev, i) => {
    if (!ev.endsBar || i === events.length - 1) return [notes[i]]
    const type = ev.repeatEnd
      ? BarlineType.REPEAT_END
      : events[i + 1].repeatStart
        ? BarlineType.REPEAT_BEGIN
        : BarlineType.SINGLE
    return [notes[i], new BarNote(type)]
  })
}

/** Extra width so that long labels on neighbouring notes don't collide. */
const labelRoom = (events: ScoreEvent[]) =>
  events.reduce((sum, ev) => sum + Math.max(0, (ev.label?.length ?? 0) - 3) * 12, 0)

const ARTICULATION_CODES = { staccato: 'a.', tenuto: 'a-', accent: 'a>', fermata: 'a@a' } as const

function addAccidentals(events: ScoreEvent[], notes: StaveNote[], keySignature: string): void {
  printedAccidentals(events, keySignature).forEach((accidentals, i) =>
    accidentals.forEach((acc, key) => {
      if (acc) notes[i].addModifier(new Accidental(acc), key)
    }),
  )
}

/** Touch marks (see ScoreEvent). */
function addLessonMarks(ev: ScoreEvent, note: StaveNote): void {
  for (const a of ev.articulations ?? []) {
    const above = a === 'fermata' || note.getStemDirection() < 0
    note.addModifier(
      new Articulation(ARTICULATION_CODES[a]).setPosition(above ? ModifierPosition.ABOVE : ModifierPosition.BELOW),
      0,
    )
  }
}

/** Group runs of eighths and sixteenths that fall inside the same beat. */
function beamsFor(events: ScoreEvent[], notes: StaveNote[], groupBeats: number): Beam[] {
  const groups = new Map<string, StaveNote[]>()
  let bar = 0
  let beat = 0
  let run = 0
  events.forEach((ev, i) => {
    const base = { w: 4, h: 2, q: 1, '8': 0.5, '16': 0.25 }[ev.duration] ?? 1
    if (base < 1 && !ev.rest) {
      const key = `${bar}:${Math.floor(beat / groupBeats + 1e-6)}:${run}`
      groups.set(key, [...(groups.get(key) ?? []), notes[i]])
    } else run++
    beat += ev.dots ? base * 1.5 : base
    if (ev.endsBar) {
      bar++
      beat = 0
    }
  })
  return [...groups.values()].filter((g) => g.length > 1).map((g) => new Beam(g, true))
}

/** Renders the model into the container (replacing prior content). */
export function renderScore(
  container: HTMLElement,
  model: ScoreModel,
  highlights?: Map<number, HighlightState>,
  minWidth = 320,
): void {
  container.innerHTML = ''
  const width = Math.max(minWidth, 110 + model.events.length * 46 + labelRoom(model.events))
  const height = 190
  const lessonStyle = model.beamBeats !== undefined

  const renderer = new Renderer(container as HTMLDivElement, Renderer.Backends.SVG)
  renderer.resize(width, height)
  const ctx = renderer.getContext()

  const stave = new Stave(10, lessonStyle ? 8 : 40, width - 20)
  stave.addClef(model.clef).addKeySignature(model.keySignature)
  if (model.timeSignature) stave.addTimeSignature(model.timeSignature)
  if (model.events[0]?.repeatStart) stave.setBegBarType(BarlineType.REPEAT_BEGIN)
  if (model.events.at(-1)?.repeatEnd) stave.setEndBarType(BarlineType.REPEAT_END)
  stave.setContext(ctx).draw()

  const fingerPos = model.fingeringPosition ?? 'above'
  const notes = model.events.map((ev, i) => buildNote(ev, model.clef, fingerPos, highlights?.get(i), lessonStyle))

  const voice = new Voice({ numBeats: 4, beatValue: 4 })
  voice.setMode(VoiceMode.SOFT)
  voice.addTickables(withBarNotes(model.events, notes))
  addAccidentals(model.events, notes, model.keySignature)
  const beams = model.beamBeats ? beamsFor(model.events, notes, model.beamBeats) : []
  // After beaming, which can turn stems around.
  model.events.forEach((ev, i) => addLessonMarks(ev, notes[i]))
  new Formatter().joinVoices([voice]).format([voice], width - 130)
  voice.draw(ctx, stave)

  if (!lessonStyle) return
  for (const beam of beams) beam.setContext(ctx).draw()
  const bottom = drawBelowAndAround(ctx, stave, model, notes)
  renderer.resize(width, bottom)
}

/**
 * Ties, slurs, and aligned rows below the stave for counts, dynamics and
 * pedal. Returns the height the drawing needs.
 */
function drawBelowAndAround(ctx: RenderContext, stave: Stave, model: ScoreModel, notes: StaveNote[]): number {
  const { events } = model
  events.forEach((ev, i) => {
    if (!ev.tie || !notes[i + 1]) return
    const indexes = ev.keys.map((_, k) => k)
    new StaveTie({ firstNote: notes[i], lastNote: notes[i + 1], firstIndexes: indexes, lastIndexes: indexes })
      .setContext(ctx)
      .draw()
  })

  events.forEach((ev, i) => {
    if (!ev.ending) return
    const last = events.findIndex((e, k) => k >= i && (e.repeatEnd || k === events.length - 1))
    const x1 = notes[i].getNoteHeadBeginX() - 14
    const x2 = last === events.length - 1 ? stave.getX() + stave.getWidth() : notes[last + 1].getNoteHeadBeginX() - 24
    const top = stave.getYForLine(0) - 30
    ctx.save()
    ctx.setFont('system-ui', 11)
    ctx.fillText(`${ev.ending}.`, x1 + 5, top + 13)
    ctx.beginPath()
    ctx.moveTo(x1, top + 16)
    ctx.lineTo(x1, top)
    ctx.lineTo(x2, top)
    if (events[last].repeatEnd) ctx.lineTo(x2, top + 16)
    ctx.stroke()
    ctx.restore()
  })

  const hasLabels = events.some((ev) => ev.label)
  const hasDynamics = events.some((ev) => ev.dynamic) || !!model.hairpins?.length
  let slurRoom = 0
  for (const [a, b] of model.slurs ?? []) {
    const under = notes.slice(a, b + 1)
    const isUp = (n: StaveNote) => n.getStemDirection() > 0
    // Below is for plain stem-up groups; otherwise arch over the top.
    const above = hasLabels || hasDynamics || !under.every(isUp)
    const { NEAR_HEAD, NEAR_TOP } = CurvePosition
    const at = (n: StaveNote) => (above && isUp(n) ? NEAR_TOP : NEAR_HEAD)
    const edge = (n: StaveNote) => {
      if (!above) return Math.max(...n.getYs())
      return isUp(n) && n.hasStem() ? n.getStemExtents().topY : Math.min(...n.getYs())
    }
    const ends = (edge(under[0]) + edge(under[under.length - 1])) / 2
    const bulge = Math.max(0, ...under.map((n) => (above ? ends - edge(n) : edge(n) - ends)))
    const lift = 10 + bulge * 1.35
    if (!above) slurRoom = Math.max(slurRoom, 14)
    new Curve(notes[a], notes[b], {
      position: at(notes[a]),
      positionEnd: at(notes[b]),
      invert: above && isUp(notes[b]),
      cps: [
        { x: 0, y: lift },
        { x: 0, y: lift },
      ],
    })
      .setContext(ctx)
      .draw()
  }

  const lowest = Math.max(stave.getYForLine(4), ...notes.flatMap((n, i) => (events[i].rest ? [] : n.getYs())))
  const hasMarks = events.some((ev) => ev.articulations?.length)
  let y = lowest + 12 + slurRoom + (hasMarks ? 14 : 0)
  const centre = (n: StaveNote) => (n.getNoteHeadBeginX() + n.getNoteHeadEndX()) / 2
  const write = (text: string, x: number) => ctx.fillText(text, x - ctx.measureText(text).width / 2, y)

  if (hasLabels) {
    y += 12
    ctx.save()
    ctx.setFont('system-ui', 11)
    events.forEach((ev, i) => ev.label && write(ev.label, centre(notes[i])))
    ctx.restore()
  }
  if (hasDynamics) {
    y += 20
    ctx.save()
    ctx.setFont('Georgia, serif', 14, 'bold', 'italic')
    events.forEach((ev, i) => ev.dynamic && write(ev.dynamic, centre(notes[i])))
    ctx.restore()
    for (const { range: [a, b], type } of model.hairpins ?? []) {
      const x1 = centre(notes[a]) + (events[a].dynamic ? 16 : -4)
      const x2 = centre(notes[b]) + (events[b].dynamic && b !== a ? -16 : 8)
      const [open, point] = type === 'cresc' ? [x2, x1] : [x1, x2]
      ctx.beginPath()
      ctx.moveTo(open, y - 10)
      ctx.lineTo(point, y - 5)
      ctx.lineTo(open, y)
      ctx.stroke()
    }
  }
  if (model.pedals?.length) {
    y += 26
    ctx.save()
    ctx.setFont('Georgia, serif', 11, 'bold', 'italic')
    for (const pedal of model.pedals) {
      const last = pedal.length - 1
      const start = centre(notes[pedal[0]])
      const nextNote = notes[pedal[last] + 1]
      const end = nextNote ? centre(nextNote) - 16 : stave.getX() + stave.getWidth() - 6
      ctx.fillText('Ped.', start - 8, y)
      ctx.beginPath()
      ctx.moveTo(start + 27, y)
      // A notch in the line: up and straight down again, just after the note.
      for (const change of pedal.slice(1, last)) {
        const x = centre(notes[change]) + 4
        ctx.lineTo(x - 5, y)
        ctx.lineTo(x, y - 9)
        ctx.lineTo(x + 5, y)
      }
      ctx.lineTo(end, y)
      ctx.lineTo(end, y - 9)
      ctx.stroke()
    }
    ctx.restore()
  }
  return y + 14
}

export interface GrandRenderOptions {
  minWidth?: number
  /** Render at exactly this width (justified system lines for songs) */
  width?: number
  /** Songs: independent bass-stave highlights (indices differ from treble) */
  bassHighlights?: Map<number, HighlightState>
}

/** Natural (unjustified) width of a grand system with this many events. */
export function grandScoreNaturalWidth(eventCount: number): number {
  return 110 + eventCount * 46
}

/**
 * Renders a grand staff (treble over bass, brace-connected). Events at equal
 * indices are formatted to align vertically; highlight indices color the
 * event on both staves.
 */
export function renderGrandScore(
  container: HTMLElement,
  model: GrandScoreModel,
  highlights?: Map<number, HighlightState>,
  opts: GrandRenderOptions = {},
): void {
  container.innerHTML = ''
  const { minWidth = 320, bassHighlights } = opts
  const count = Math.max(model.treble.length, model.bass.length)
  const width = opts.width ?? Math.max(minWidth, grandScoreNaturalWidth(count) + labelRoom(model.treble))
  const height = 320
  const lessonStyle = model.beamBeats !== undefined

  const renderer = new Renderer(container as HTMLDivElement, Renderer.Backends.SVG)
  renderer.resize(width, height)
  const ctx = renderer.getContext()

  const top = lessonStyle ? 8 : 30
  const treble = new Stave(10, top, width - 20)
  treble.addClef('treble').addKeySignature(model.keySignature)
  const bass = new Stave(10, top + 120, width - 20)
  bass.addClef('bass').addKeySignature(model.keySignature)
  if (model.timeSignature) {
    treble.addTimeSignature(model.timeSignature)
    bass.addTimeSignature(model.timeSignature)
  }
  // Align note start positions across the two staves.
  const startX = Math.max(treble.getNoteStartX(), bass.getNoteStartX())
  treble.setNoteStartX(startX)
  bass.setNoteStartX(startX)
  treble.setContext(ctx).draw()
  bass.setContext(ctx).draw()

  new StaveConnector(treble, bass).setType('brace').setContext(ctx).draw()
  new StaveConnector(treble, bass).setType('singleLeft').setContext(ctx).draw()
  new StaveConnector(treble, bass).setType('singleRight').setContext(ctx).draw()

  const trebleNotes = model.treble.map((ev, i) => buildNote(ev, 'treble', 'above', highlights?.get(i), lessonStyle))
  const bassNotes = model.bass.map((ev, i) => buildNote(ev, 'bass', 'below', (bassHighlights ?? highlights)?.get(i), lessonStyle))

  const trebleVoice = new Voice({ numBeats: 4, beatValue: 4 })
  trebleVoice.setMode(VoiceMode.SOFT)
  trebleVoice.addTickables(withBarNotes(model.treble, trebleNotes))
  const bassVoice = new Voice({ numBeats: 4, beatValue: 4 })
  bassVoice.setMode(VoiceMode.SOFT)
  bassVoice.addTickables(withBarNotes(model.bass, bassNotes))

  const beams = model.beamBeats
    ? [...beamsFor(model.treble, trebleNotes, model.beamBeats), ...beamsFor(model.bass, bassNotes, model.beamBeats)]
    : []
  addAccidentals(model.treble, trebleNotes, model.keySignature)
  addAccidentals(model.bass, bassNotes, model.keySignature)
  model.treble.forEach((ev, i) => addLessonMarks(ev, trebleNotes[i]))
  model.bass.forEach((ev, i) => addLessonMarks(ev, bassNotes[i]))
  new Formatter().joinVoices([trebleVoice]).joinVoices([bassVoice]).formatToStave([trebleVoice, bassVoice], treble)
  trebleVoice.draw(ctx, treble)
  bassVoice.draw(ctx, bass)
  for (const beam of beams) beam.setContext(ctx).draw()
  if (!lessonStyle) return
  // Labels share one line between the staves.
  ctx.save()
  ctx.setFont('system-ui', 11)
  model.treble.forEach((ev, i) => {
    if (!ev.label) return
    const x = (trebleNotes[i].getNoteHeadBeginX() + trebleNotes[i].getNoteHeadEndX()) / 2
    ctx.fillText(ev.label, x - ctx.measureText(ev.label).width / 2, (treble.getYForLine(4) + bass.getYForLine(0)) / 2 + 8)
  })
  ctx.restore()
  renderer.resize(width, Math.max(bass.getYForLine(4), ...bassNotes.flatMap((n) => n.getYs())) + 40)
}

/** One octave up and down, with fingering. LH is rendered an octave lower in bass clef. */
export function scoreFromScale(scale: ScaleInfo, hand: Hand, fingering: ScaleFingering): ScoreModel {
  const names =
    hand === 'R' ? scale.noteNames : scale.noteNames.map((n) => Note.transpose(n, '-8P'))
  const fingers = hand === 'R' ? fingering.rh : fingering.lh
  const upDownNames = [...names, ...names.slice(0, -1).reverse()]
  const upDownFingers = [...fingers, ...fingers.slice(0, -1).reverse()]
  return {
    clef: hand === 'R' ? 'treble' : 'bass',
    keySignature: scale.keySignature,
    fingeringPosition: hand === 'R' ? 'above' : 'below',
    events: upDownNames.map((name, i) => ({
      keys: [noteNameToVexKey(name)],
      duration: i === upDownNames.length - 1 ? 'q' : '8',
      fingerings: [upDownFingers[i]],
    })),
  }
}

export function scoreFromChord(chord: ChordInfo, hand: Hand, fingering: ChordFingering): ScoreModel {
  const names =
    hand === 'R' ? chord.noteNames : chord.noteNames.map((n) => Note.transpose(n, '-8P'))
  const fingers = hand === 'R' ? fingering.rh : fingering.lh
  return {
    clef: hand === 'R' ? 'treble' : 'bass',
    keySignature: 'C',
    fingeringPosition: 'left',
    events: [
      {
        keys: names.map(noteNameToVexKey),
        duration: 'w',
        fingerings: fingers,
      },
    ],
  }
}

interface StepLike {
  midis: number[]
  fingers: (Finger | null)[]
  hands?: (Hand | null)[]
  durationBeats?: number
}

function stepEvent(midis: number[], fingers: (Finger | null)[], keySignature: string, beats: number): ScoreEvent {
  const { duration, dots } = durationFromBeats(beats)
  if (midis.length === 0) return { keys: [], duration, dots, rest: true }
  const order = midis.map((m, i) => ({ m, f: fingers[i] })).sort((a, b) => a.m - b.m)
  return {
    keys: order.map((x) => midiToVexKeyInKey(x.m, keySignature)),
    duration,
    dots,
    fingerings: order.map((x) => x.f),
  }
}

/** Lesson segment: each step is one or more midis with fingering. */
export function scoreFromSteps(
  steps: StepLike[],
  keySignature: string,
  clef: 'treble' | 'bass' | 'grand',
): ScoreModel | GrandScoreModel {
  if (clef !== 'grand') {
    return {
      clef,
      keySignature,
      fingeringPosition: clef === 'treble' ? 'above' : 'below',
      events: steps.map((s) => stepEvent(s.midis, s.fingers, keySignature, s.durationBeats ?? 1)),
    }
  }
  // Route each midi to a stave: explicit hand wins, else split at middle C.
  const treble: ScoreEvent[] = []
  const bass: ScoreEvent[] = []
  for (const s of steps) {
    const t: { m: number; f: Finger | null }[] = []
    const b: { m: number; f: Finger | null }[] = []
    s.midis.forEach((m, i) => {
      const hand = s.hands?.[i] ?? (m >= 60 ? 'R' : 'L')
      ;(hand === 'L' ? b : t).push({ m, f: s.fingers[i] ?? null })
    })
    const beats = s.durationBeats ?? 1
    treble.push(stepEvent(t.map((x) => x.m), t.map((x) => x.f), keySignature, beats))
    bass.push(stepEvent(b.map((x) => x.m), b.map((x) => x.f), keySignature, beats))
  }
  return { grand: true, keySignature, treble, bass }
}

/** Transcription output: each event is one or more midis sounding together (empty = rest). */
export function scoreFromSequence(
  events: { midis: number[]; duration?: string; endsBar?: boolean }[],
): ScoreModel {
  const allMidis = events.flatMap((e) => e.midis)
  const avg = allMidis.length ? allMidis.reduce((a, b) => a + b, 0) / allMidis.length : 60
  return {
    clef: avg >= 57 ? 'treble' : 'bass',
    keySignature: 'C',
    events: events.map((e) => ({
      keys: [...e.midis].sort((a, b) => a - b).map(midiToVexKey),
      duration: e.duration ?? 'q',
      rest: e.midis.length === 0,
      endsBar: e.endsBar,
    })),
  }
}
