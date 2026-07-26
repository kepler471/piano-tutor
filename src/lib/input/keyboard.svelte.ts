import type { NoteEvent, NoteEventListener } from '../audio/noteEvents'
import { ensurePiano, noteOff, noteOn } from '../audio/playback'
import {
  CONTROL_KEYS,
  DEFAULT_OCTAVE_OFFSET,
  DEFAULT_VELOCITY,
  VELOCITY_STEP,
  clampOctave,
  clampVelocity,
  isTypingTarget,
  noteMidiForKey,
  type KeyboardControl,
} from './keyboardMap'

/**
 * Computer-keyboard Musical Typing (GarageBand layout). Emits the same
 * NoteEvent stream shape as Web MIDI so the note-input hub can treat it as
 * a drop-in MIDI source. Audible via the Salamander sampler on attack/release.
 *
 * Capture is only active while `enable()` has been called (listening session).
 */

const listeners = new Set<NoteEventListener>()

let enabled = $state(false)
let octaveOffset = $state(DEFAULT_OCTAVE_OFFSET)
let velocity = $state(DEFAULT_VELOCITY)
let sustain = $state(false)

/** Physical keys currently held (code → midi). */
const heldKeys = new Map<string, number>()
/** Notes kept ringing by the sustain pedal after their key was released. */
const sustained = new Set<number>()

export function onKeyboardEvent(fn: NoteEventListener): () => void {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

function emit(ev: NoteEvent) {
  listeners.forEach((fn) => fn(ev))
}

function makeEvent(kind: 'on' | 'off', midi: number): NoteEvent {
  const tMs = performance.now()
  if (kind === 'on') {
    return {
      kind: 'on',
      midi,
      t: tMs / 1000,
      tMs,
      confidence: 1,
      velocity: velocity / 127,
      source: 'midi',
    }
  }
  return { kind: 'off', midi, t: tMs / 1000, tMs, confidence: 1, source: 'midi' }
}

function attack(midi: number) {
  emit(makeEvent('on', midi))
  void noteOn(midi, velocity / 127)
}

function release(midi: number) {
  emit(makeEvent('off', midi))
  noteOff(midi)
}

function stillHeld(midi: number): boolean {
  for (const m of heldKeys.values()) if (m === midi) return true
  return false
}

function handleControl(ctrl: KeyboardControl, down: boolean) {
  switch (ctrl) {
    case 'octave-down':
      if (down) octaveOffset = clampOctave(octaveOffset - 1)
      break
    case 'octave-up':
      if (down) octaveOffset = clampOctave(octaveOffset + 1)
      break
    case 'velocity-down':
      if (down) velocity = clampVelocity(velocity - VELOCITY_STEP)
      break
    case 'velocity-up':
      if (down) velocity = clampVelocity(velocity + VELOCITY_STEP)
      break
    case 'sustain':
      if (down) {
        sustain = true
      } else {
        sustain = false
        for (const midi of [...sustained]) {
          sustained.delete(midi)
          if (!stillHeld(midi)) release(midi)
        }
      }
      break
  }
}

function onKeyDown(e: KeyboardEvent) {
  if (!enabled || e.repeat || isTypingTarget(e.target)) return
  const key = e.key.toLowerCase()

  const ctrl = CONTROL_KEYS[key]
  if (ctrl) {
    e.preventDefault()
    handleControl(ctrl, true)
    return
  }

  const midi = noteMidiForKey(key, octaveOffset)
  if (midi === null) return
  e.preventDefault()
  if (heldKeys.has(key)) return
  heldKeys.set(key, midi)
  sustained.delete(midi) // re-strike takes it out of the sustain set
  attack(midi)
}

function onKeyUp(e: KeyboardEvent) {
  if (!enabled || isTypingTarget(e.target)) return
  const key = e.key.toLowerCase()

  const ctrl = CONTROL_KEYS[key]
  if (ctrl) {
    e.preventDefault()
    handleControl(ctrl, false)
    return
  }

  const midi = heldKeys.get(key)
  if (midi === undefined) return
  e.preventDefault()
  heldKeys.delete(key)
  if (sustain) {
    sustained.add(midi)
    return
  }
  if (!stillHeld(midi)) release(midi)
}

function releaseAll() {
  for (const midi of new Set([...heldKeys.values(), ...sustained])) release(midi)
  heldKeys.clear()
  sustained.clear()
  sustain = false
}

function onBlur() {
  if (enabled) releaseAll()
}

function enable(): void {
  if (enabled) return
  enabled = true
  void ensurePiano()
  window.addEventListener('keydown', onKeyDown)
  window.addEventListener('keyup', onKeyUp)
  window.addEventListener('blur', onBlur)
}

function disable(): void {
  if (!enabled) return
  releaseAll()
  enabled = false
  window.removeEventListener('keydown', onKeyDown)
  window.removeEventListener('keyup', onKeyUp)
  window.removeEventListener('blur', onBlur)
}

export const computerKeyboard = {
  get enabled() {
    return enabled
  },
  get octaveOffset() {
    return octaveOffset
  },
  get velocity() {
    return velocity
  },
  get sustain() {
    return sustain
  },
  /** Always available — no permission prompt, unlike Web MIDI / mic. */
  get hasInput() {
    return true
  },
  enable,
  disable,
}
