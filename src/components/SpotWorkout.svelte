<script lang="ts">
  import InputPicker from './InputPicker.svelte'
  import PianoKeyboard from './PianoKeyboard.svelte'
  import SheetMusic from './SheetMusic.svelte'
  import { setMetronomeBpm, startMetronome, stopMetronome } from '../lib/audio/metronome'
  import type { LessonSegment, LessonStep } from '../lib/data/lessons'
  import { noteInput, onInput } from '../lib/input/noteInput.svelte'
  import { scoreFromSteps, type HighlightState } from '../lib/notation/vexScore'
  import { gradeEvenness } from '../lib/practice/evenness'
  import { GHOST_HOLD_MS, GhostGate } from '../lib/practice/ghostGate'
  import { StepMatcher } from '../lib/practice/matcher'
  import { gradeRep, REPS_PER_RUNG, RUNGS, SpotLadder, type RepProblem } from '../lib/practice/spotWorkout'
  import type { Finger, Hand } from '../lib/theory/types'
  import { SCOPE_PHRASES } from '../lib/voice/phrases'
  import { registerVoiceCommands } from '../lib/voice/voice.svelte'

  let {
    steps,
    hand,
    clef,
    keySignature,
    pace,
    onback,
    onfinish,
  }: {
    /** The slice being drilled */
    steps: LessonStep[]
    hand: Hand
    clef: LessonSegment['clef']
    keySignature: string
    /** Notes per minute the player stumbled at: the final rung */
    pace: number
    onback: () => void
    onfinish: () => void
  } = $props()

  const PROBLEMS: Record<RepProblem, string> = {
    'wrong-note': 'A wrong note slipped in. Start the count again.',
    'missed-note': 'I missed a note, so that one does not count either way.',
    uneven: 'Right notes, but not even yet. Place every note on a click.',
    'too-fast': 'Too fast. Stay with the click, even if it feels slow.',
    'too-slow': 'A little behind the click. Listen for it and play with it.',
  }

  // The workout is mounted fresh for each spot, so one ladder is intended.
  // svelte-ignore state_referenced_locally
  let ladder = new SpotLadder(pace)
  let matcher = new StepMatcher([], {})
  const gate = new GhostGate()
  let times: (number | null)[] = []
  let version = $state(0) // bumped on every ladder/matcher mutation
  let message = $state('')

  function newRep() {
    matcher = new StepMatcher(steps, { lookahead: 2 })
    gate.reset()
    times = steps.map(() => null)
    version++
  }
  newRep()

  function restart() {
    ladder = new SpotLadder(pace)
    message = ''
    newRep()
  }

  const view = $derived.by(() => {
    void version
    return {
      cursor: matcher.cursor,
      next: matcher.current,
      rung: ladder.rung,
      streak: ladder.streak,
      bpm: ladder.bpm,
      done: ladder.done,
    }
  })
  const done = $derived(view.done)
  const bpm = $derived(view.bpm)

  function finishRep() {
    const mic = noteInput.activeSource !== 'midi'
    const { outcome, problem } = gradeRep({
      mistakes: matcher.mistakes,
      skips: matcher.skips,
      mic,
      evenness: gradeEvenness(steps, times, hand),
      bpm: ladder.bpm,
    })
    const before = ladder.rung
    ladder.record(outcome)
    if (problem) message = PROBLEMS[problem]
    else if (ladder.rung > before && !ladder.done) message = `Three in a row. Now at ${ladder.bpm}.`
    else message = 'Clean and even.'
    if (ladder.rung < before) message += ` Back down to ${ladder.bpm}.`
    newRep()
  }

  function grade(midi: number, struckMs: number) {
    // Sounds before the first correct note are the player settling in.
    if (matcher.cursor === 0 && !matcher.current!.midis.includes(midi)) return
    if (matcher.onOnset(midi).advanced) times[matcher.cursor - 1] = struckMs
    version++
    if (matcher.done) finishRep()
  }

  $effect(() => {
    let timer = 0
    const stop = onInput((ev) => {
      if (ev.kind !== 'on' || ladder.done) return
      const tMs = ev.tMs ?? performance.now()
      if (ev.source !== 'mono') return grade(ev.midi, tMs)
      gate.expire(tMs).forEach((m) => grade(m, tMs))
      const struckMs = gate.offer(ev.midi, tMs, matcher.recognises(ev.midi))
      if (struckMs !== null) grade(ev.midi, struckMs)
      else {
        clearTimeout(timer)
        timer = window.setTimeout(() => {
          const now = performance.now()
          gate.expire(now).forEach((m) => grade(m, now))
        }, GHOST_HOLD_MS + 5)
      }
    })
    return () => {
      clearTimeout(timer)
      stop()
    }
  })

  $effect(() => {
    noteInput.ensureDetector('mono')
  })

  const clicking = $derived(noteInput.listening && !done)
  $effect(() => {
    if (!clicking) return
    void startMetronome(ladder.bpm)
    return () => stopMetronome()
  })
  $effect(() => {
    setMetronomeBpm(bpm)
  })

  const score = $derived(scoreFromSteps(steps, keySignature, clef))
  const highlights = $derived.by(() => {
    const map = new Map<number, HighlightState>()
    for (let i = 0; i < view.cursor; i++) map.set(i, 'correct')
    if (!done) map.set(view.cursor, 'next')
    return map
  })
  const expected = $derived(new Set(done ? [] : (view.next?.midis ?? [])))
  const fingers = $derived.by(() => {
    const map = new Map<number, Finger>()
    const finger = view.next?.fingers[0]
    if (view.next && finger && !done) map.set(view.next.midis[0], finger)
    return map
  })
  const midis = $derived(steps.map((s) => s.midis[0]))
  const kbFrom = $derived(Math.floor((Math.min(...midis) - 2) / 12) * 12)
  const kbTo = $derived(Math.ceil((Math.max(...midis) + 2) / 12) * 12)

  $effect(() =>
    registerVoiceCommands({
      name: 'Workout',
      phrases: SCOPE_PHRASES['Workout'],
      handle(intent) {
        if (intent.kind === 'lesson' && intent.action === 'restart') {
          restart()
          return { say: 'From the slow speed.' }
        }
        if (intent.kind === 'lesson' && intent.action === 'exit') {
          onback()
          return { say: '' }
        }
        if (intent.kind === 'metronome' || intent.kind === 'set-bpm') return { say: 'The workout sets the tempo.' }
        if (intent.kind === 'mic') {
          if (intent.action === 'start') {
            void noteInput.start('mono')
            return { say: 'Listening.' }
          }
          noteInput.stop()
          return { say: 'Stopped.' }
        }
        return null
      },
    }),
  )
</script>

<div class="card-head">
  <h3>Weak-spot workout</h3>
  <button class="ghost" onclick={onback}>← Back to the drill</button>
</div>

<InputPicker preferred="mono" />

{#if done}
  <div class="complete">
    🎉 You played it evenly at full speed. Now see if it holds inside the whole part.
    <button class="primary" onclick={onfinish}>Play the whole part →</button>
  </div>
{:else}
  <p class="hint">
    Play these {steps.length} notes with the click, then lift your hand and play them again.
    {REPS_PER_RUNG} even repetitions in a row move you up a speed. Keep your wrist loose, and stop if anything hurts.
  </p>
  <p class="status">
    Speed {view.rung + 1} of {RUNGS.length} (♩= {bpm}) · {view.streak} of {REPS_PER_RUNG} in a row
  </p>
{/if}
<p class="hint" role="status">{message}</p>

<SheetMusic {score} {highlights} />
<PianoKeyboard from={kbFrom} to={kbTo} pressed={noteInput.activeNotes} {expected} {fingers} />

<style>
  .status {
    font-weight: 600;
    color: #1d4ed8;
  }
</style>
