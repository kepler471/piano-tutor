import { mic } from '../audio/mic.svelte'
import { monoPitch, onNoteEvent, startMonoDetection, stopMonoDetection } from '../audio/monoPitch.svelte'
import type { NoteEvent, NoteEventListener } from '../audio/noteEvents'
import { onPolyEvent, polyPitch, startPolyDetection, stopPolyDetection } from '../audio/polyPitch.svelte'
import { settings } from '../settings.svelte'
import { MonoPolyFuser } from './fusion'
import { computerKeyboard, onKeyboardEvent } from './keyboard.svelte'
import { midi, onMidiEvent } from './midi.svelte'
import { chooseSource, expectedMicSource, shouldForward, type ActiveSource } from './routing'

/**
 * Unified note-input hub: one subscription point over MIDI, computer keyboard,
 * mic-mono and mic-poly/fused. Screens call start('mono' | 'poly') with the
 * detector they'd want *if* the mic is used; a connected MIDI device always
 * wins, otherwise the computer keyboard is the default (GarageBand Musical
 * Typing layout) and the mic never starts. Pass `{ mic: true }` to force the
 * microphone path. In 'mic-fused' mode (chord practice with fusion enabled)
 * both mic detectors forward and the fuser drops poly re-reports of notes
 * mono already graded.
 */
let active = $state<ActiveSource>('none')
let viaKeyboard = $state(false)
let midiNotes = $state(new Set<number>())

const fuser = new MonoPolyFuser()
const listeners = new Set<NoteEventListener>()

function emit(ev: NoteEvent) {
  if (!shouldForward(ev.source, active)) return
  if (
    active === 'mic-fused' &&
    !fuser.accept({ source: ev.source, kind: ev.kind, midi: ev.midi, tMs: ev.tMs ?? performance.now() })
  ) {
    return
  }
  listeners.forEach((fn) => fn(ev))
}

function onHardwareEvent(ev: NoteEvent) {
  // Track held keys regardless of routing so the keyboard display is live.
  if (ev.kind === 'on') midiNotes = new Set([...midiNotes, ev.midi])
  else midiNotes = new Set([...midiNotes].filter((m) => m !== ev.midi))
  emit(ev)
}

onMidiEvent(onHardwareEvent)
onKeyboardEvent(onHardwareEvent)
onNoteEvent(emit)
onPolyEvent(emit)

export function onInput(fn: NoteEventListener): () => void {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export type StartOptions = {
  /** Force the microphone path even though the computer keyboard is available. */
  mic?: boolean
}

async function start(preferred: 'mono' | 'poly', opts: StartOptions = {}): Promise<void> {
  computerKeyboard.disable()
  viaKeyboard = false
  const wantKeyboard = !opts.mic && !midi.hasInput
  const source = chooseSource(midi.hasInput, preferred, settings.fusion, wantKeyboard)
  if (source === 'midi') {
    if (wantKeyboard) {
      computerKeyboard.enable()
      viaKeyboard = true
    }
    active = 'midi'
    return
  }
  await startMonoDetection()
  if (mic.status !== 'running') return // denied or errored; stay 'none'
  if (source === 'mic-poly' || source === 'mic-fused') await startPolyDetection()
  fuser.reset()
  active = source
}

function stop(): void {
  computerKeyboard.disable()
  viaKeyboard = false
  if (active === 'mic-poly' || active === 'mic-fused') stopPolyDetection()
  if (active !== 'midi' && active !== 'none') stopMonoDetection()
  fuser.reset()
  active = 'none'
}

/**
 * Restart the mic detector when the material's needs changed mid-session
 * (e.g. moving to a hands-together segment, or a Hands switch making a song
 * chordal). No-op on MIDI/keyboard or when not listening.
 */
function ensureDetector(preferred: 'mono' | 'poly'): void {
  const isMic = active !== 'midi' && active !== 'none'
  if (isMic && active !== expectedMicSource(preferred, settings.fusion)) {
    stop()
    void start(preferred, { mic: true })
  }
}

export const noteInput = {
  get activeSource() {
    return active
  },
  /** True when the active 'midi' source is the computer keyboard, not a device. */
  get viaKeyboard() {
    return viaKeyboard
  },
  get listening() {
    return active !== 'none'
  },
  /** Currently sounding/held notes for keyboard display (union view on mic). */
  get activeNotes(): Set<number> {
    if (active === 'midi') return midiNotes
    const s = new Set<number>()
    if (monoPitch.midi !== null) s.add(monoPitch.midi)
    if (active === 'mic-poly' || active === 'mic-fused') for (const m of polyPitch.activeNotes) s.add(m)
    return s
  },
  start,
  stop,
  ensureDetector,
}
