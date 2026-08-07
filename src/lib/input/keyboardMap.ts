/**
 * GarageBand Musical Typing layout (Window → Show Musical Typing / ⌘K).
 *
 * Middle row = white keys from C through F (1½ octaves).
 * Top row sharps: W E T Y U O P.
 * Z/X = octave down/up; C/V = velocity down/up; Tab = sustain.
 */

const MIDI_MIN = 21
const MIDI_MAX = 108

/** Semitone offsets from the current octave's C for note-producing keys. */
export const NOTE_OFFSETS: Readonly<Record<string, number>> = {
  a: 0, // C
  w: 1, // C#
  s: 2, // D
  e: 3, // D#
  d: 4, // E
  f: 5, // F
  t: 6, // F#
  g: 7, // G
  y: 8, // G#
  h: 9, // A
  u: 10, // A#
  j: 11, // B
  k: 12, // C'
  o: 13, // C#'
  l: 14, // D'
  p: 15, // D#'
  ';': 16, // E'
  "'": 17, // F'
}

export type KeyboardControl = 'octave-down' | 'octave-up' | 'velocity-down' | 'velocity-up' | 'sustain'

export const CONTROL_KEYS: Readonly<Record<string, KeyboardControl>> = {
  z: 'octave-down',
  x: 'octave-up',
  c: 'velocity-down',
  v: 'velocity-up',
  tab: 'sustain',
}

/** MIDI note for middle-row A when octaveOffset is 0 (C3). Default offset 1 → C4. */
export const BASE_C_MIDI = 48
export const DEFAULT_OCTAVE_OFFSET = 1
export const OCTAVE_MIN = -2
export const OCTAVE_MAX = 4

/** Velocity steps of ~16 MIDI units; GarageBand-style discrete levels. */
export const VELOCITY_STEP = 16
export const DEFAULT_VELOCITY = 100
export const VELOCITY_MIN = 16
export const VELOCITY_MAX = 127

export function noteMidiForKey(key: string, octaveOffset: number): number | null {
  const offset = NOTE_OFFSETS[key]
  if (offset === undefined) return null
  const midi = BASE_C_MIDI + octaveOffset * 12 + offset
  if (midi < MIDI_MIN || midi > MIDI_MAX) return null
  return midi
}

export function clampOctave(offset: number): number {
  return Math.min(OCTAVE_MAX, Math.max(OCTAVE_MIN, offset))
}

export function clampVelocity(v: number): number {
  return Math.min(VELOCITY_MAX, Math.max(VELOCITY_MIN, Math.round(v)))
}

export function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  const tag = target.tagName
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable
}
