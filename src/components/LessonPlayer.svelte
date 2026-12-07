<script lang="ts">
  import GlossText from './GlossText.svelte'
  import InputPicker from './InputPicker.svelte'
  import PianoKeyboard from './PianoKeyboard.svelte'
  import SheetMusic from './SheetMusic.svelte'
  import SpotWorkout from './SpotWorkout.svelte'
  import { untrack } from 'svelte'
  import { setMetronomeBpm, startMetronome, stopMetronome } from '../lib/audio/metronome'
  import { playChord, playChordSequence, playSequence } from '../lib/audio/playback'
  import { noteInput, onInput } from '../lib/input/noteInput.svelte'
  import type { Lesson } from '../lib/data/lessons'
  import { midiToNameInKey, scoreFromSteps, type HighlightState } from '../lib/notation/vexScore'
  import { shouldGradeOnset, timingGradable } from '../lib/practice/grading'
  import { describeSpot, gradeEvenness, type EvennessResult, type TroubleSpot } from '../lib/practice/evenness'
  import { GHOST_HOLD_MS, GhostGate } from '../lib/practice/ghostGate'
  import { addRecord, practiceHistory } from '../lib/practice/history.svelte'
  import { ATTEMPT_STEPS, HINT_STAGES, partKey, RUNS_TO_MOVE, testResult, type TestResult } from '../lib/practice/mastery'
  import { mastery } from '../lib/practice/mastery.svelte'
  import { StepMatcher } from '../lib/practice/matcher'
  import { parseSpotParam, spotParam, spotRange } from '../lib/practice/spotWorkout'
  import { evennessGradable, isTechnique, runOutcome } from '../lib/practice/technique'
  import { gradeTiming } from '../lib/practice/timingGrader'
  import type { Finger } from '../lib/theory/types'
  import { SCOPE_PHRASES } from '../lib/voice/phrases'
  import { registerVoiceCommands } from '../lib/voice/voice.svelte'
  import { currentParams, currentRoute, navigate } from '../router.svelte'

  let {
    lesson,
    onexit,
    oncomplete,
    nextLesson,
  }: {
    lesson: Lesson
    onexit?: () => void
    oncomplete?: (info: { mistakes: number }) => void
    /** Offered after the final segment: the natural next lesson to open. */
    nextLesson?: { title: string; onopen: () => void }
  } = $props()

  // ?part=2 opens a specific part (cold-test links); read once, then mirrored.
  // svelte-ignore state_referenced_locally
  let segIndex = $state(Math.max(0, lesson.segments.findIndex((_, i) => String(i + 1) === currentParams().part)))
  const segment = $derived(lesson.segments[segIndex])
  // Reading-focused lessons hide the keyboard (and its expected-key/finger
  // hints) so the score can't be shortcut by watching for the lit key.
  const reading = $derived(lesson.hints === 'reading')
  let showKeyboard = $state(false)
  // Hands-together segments override to chord detection when on the mic.
  const effectiveMode = $derived(segment.detectionMode ?? lesson.detectionMode)
  const chordal = $derived(segment.steps.some((s) => s.midis.length > 1))

  let version = $state(0) // bumped on every matcher mutation to drive reactivity
  let resetKey = $state(0)
  let wrongFlash = $state(new Set<number>())
  let demoPlaying = $state(false)
  let metronomeOn = $state(false)
  // The player is keyed per lesson, so capturing the initial tempo is intended.
  // svelte-ignore state_referenced_locally
  let bpm = $state(lesson.tempoBpm)

  // Recreated whenever the lesson, segment, or resetKey changes. Chordal
  // segments carry held common tones ("keep that finger down") — a held key
  // never re-onsets, on mic or MIDI.
  const matcher = $derived.by(() => {
    void resetKey
    return new StepMatcher(lesson.segments[segIndex].steps, { lookahead: 2, carryHeldTones: chordal })
  })

  // Wall-clock times of each step advance — graded against the beat grid
  // when the metronome is on and the material carries startBeats.
  let advanceTimes: number[] = []
  let timingPct = $state<number | null>(null)
  let timingUngraded = $state<string | null>(null)
  $effect(() => {
    void matcher
    advanceTimes = []
    timingPct = null
    timingUngraded = null
    gate.reset()
    stepTimes = []
    attemptMarked = false
    hinted = false
    evenness = null
    lastEvenness = null
    progressNote = ''
  })

  // --- Technique drills: evenness, fading hints, cold tests ---
  const technique = $derived(isTechnique(lesson))
  const timedPart = $derived(evennessGradable(lesson, segment))
  const key = $derived(partKey(lesson.id, segment.label))
  const gate = new GhostGate()
  /** Onset time per step index; holes are steps never heard. */
  let stepTimes: (number | undefined)[] = []
  let attemptMarked = false
  let hinted = $state(false)
  let evenness = $state<EvennessResult | null>(null)
  let lastEvenness = $state<number | null>(null)
  let progressNote = $state('')
  /** The spot last worked on, so the next full run can say whether it held. */
  let focus: { segIndex: number; index: number } | null = null

  // Fixed when a run starts: finishing it updates the saved stage, but must
  // not change what is on screen until the next run.
  const run = $derived.by(() => {
    void matcher
    const part = key
    return untrack(() => {
      const saved = mastery.get(part)
      return { stage: saved.stage, testing: technique && mastery.testDue(part), previousDay: saved.lastDay }
    })
  })
  const stage = $derived(!technique || hinted ? 0 : run.stage)

  const TEST_NOTES: Record<TestResult, string> = {
    pass: '🏅 Cold test passed. This part is learned.',
    fail: 'Cold test not passed yet. The score is back; play it clean from memory again to earn another test.',
    slow: `Clean, but slower than this drill's tempo. Try the test again another day.`,
    unclear: 'I missed a note, so this test does not count. Try it again now.',
  }

  function finishTechniqueRun() {
    if (timedPart) {
      evenness = gradeEvenness(segment.steps, stepTimes, segment.hand as 'L' | 'R')
      lastEvenness =
        practiceHistory.records.find(
          (r) => r.lessonId === lesson.id && r.segment === segment.label && r.evenness !== undefined,
        )?.evenness ?? null
    }
    const notes: string[] = []
    if (focus?.segIndex === segIndex && evenness) {
      const at = focus.index
      notes.push(
        evenness.spots.some((s) => Math.abs(s.index - at) <= 1)
          ? 'The spot you worked on is still uneven here. Give it another round.'
          : 'The spot you worked on held up in the whole part.',
      )
      focus = null
    }
    if (noteInput.viaKeyboard) {
      notes.push('Computer keyboard runs do not count towards removing hints.')
    } else {
      const outcome = runOutcome({
        mistakes: matcher.mistakes,
        skips: matcher.skips,
        hinted,
        mic: noteInput.activeSource !== 'midi',
        evenness,
        needsEvenness: timedPart,
      })
      if (run.testing) {
        const result = testResult(outcome, evenness?.notesPerMinute ?? null, lesson.tempoBpm)
        mastery.recordTest(key, result, run.previousDay)
        notes.push(TEST_NOTES[result])
      } else {
        const before = mastery.get(key)
        const after = mastery.recordRun(key, outcome)
        if (after.ready && !before.ready) {
          notes.push('You know this from memory. Come back another day for the cold test: your first try counts.')
        } else if (after.stage > before.stage) {
          notes.push(`Next run has fewer hints: ${HINT_STAGES[after.stage].toLowerCase()}.`)
        } else if (after.stage < before.stage) {
          notes.push(`Next run brings a hint back: ${HINT_STAGES[after.stage].toLowerCase()}.`)
        } else if (outcome === 'clean' && after.stage < 3) {
          notes.push(`Clean run ${after.clean} of ${RUNS_TO_MOVE} before a hint goes away.`)
        } else if (outcome === 'clean' && !after.ready && !after.learnedOn) {
          notes.push(`Clean run ${after.clean} of ${RUNS_TO_MOVE} from memory.`)
        }
      }
    }
    progressNote = notes.join(' ')
  }

  function giveUpTest() {
    mastery.recordTest(key, 'fail', run.previousDay)
    restartSegment()
  }

  // --- Weak-spot workout, URL-backed so Back returns to the drill ---
  const spot = $derived(timedPart ? parseSpotParam(currentParams().spot, segment.steps.length) : null)
  const spotPace = $derived(Math.min(240, Math.max(30, Number(currentParams().pace) || lesson.tempoBpm)))
  let openedSpotHere = false

  function paramsWithoutSpot(): Record<string, string> {
    const { spot: _spot, pace: _pace, ...rest } = currentParams()
    return rest
  }

  function openSpot(s: TroubleSpot) {
    metronomeOn = false
    focus = { segIndex, index: s.index }
    openedSpotHere = true
    navigate(currentRoute(), {
      ...paramsWithoutSpot(),
      part: String(segIndex + 1),
      spot: spotParam(spotRange(segment.steps, s.index)),
      pace: String(Math.round(evenness!.notesPerMinute)),
    })
  }

  function closeSpot() {
    if (openedSpotHere) history.back()
    else navigate(currentRoute(), paramsWithoutSpot(), { replace: true })
    openedSpotHere = false
  }

  function restartSegment(index = segIndex) {
    if (index !== segIndex) {
      navigate(currentRoute(), { ...paramsWithoutSpot(), part: String(index + 1) }, { replace: true })
    }
    segIndex = index
    resetKey++
    version++
  }

  // Wrong-note flash lasts one beat at the current tempo, clamped so it
  // stays visible but snappy.
  const flashMs = $derived(Math.max(200, Math.min(600, 60000 / bpm)))

  $effect(() => {
    // Grading hears the hub's active source: MIDI when a keyboard is
    // connected, otherwise the lesson's designated mic detector.
    if (spot) return // the workout is listening instead
    let ghostTimer = 0
    const stop = onInput((ev) => {
      if (ev.kind !== 'on' || matcher.done) return
      if (!shouldGradeOnset(ev, matcher.current, noteInput.activeSource)) return
      const tMs = ev.tMs ?? performance.now()
      if (!timedPart || ev.source !== 'mono') return grade(ev.midi, tMs)
      // Legato overlaps can read as a brief wrong pitch — see ghostGate.ts.
      gate.expire(tMs).forEach((m) => grade(m, tMs))
      const struckMs = gate.offer(ev.midi, tMs, matcher.recognises(ev.midi))
      if (struckMs !== null) return grade(ev.midi, struckMs)
      clearTimeout(ghostTimer)
      ghostTimer = window.setTimeout(() => {
        const now = performance.now()
        gate.expire(now).forEach((m) => grade(m, now))
      }, GHOST_HOLD_MS + 5)
    })
    return () => {
      clearTimeout(ghostTimer)
      stop()
    }
  })

  function grade(midi: number, tMs: number) {
    if (matcher.done) return
    const outcome = matcher.onOnset(midi)
    version++
    if (outcome.advanced) {
      advanceTimes.push(tMs)
      stepTimes[matcher.cursor - 1] = tMs
      if (technique && !attemptMarked && matcher.cursor >= ATTEMPT_STEPS && !noteInput.viaKeyboard) {
        attemptMarked = true
        mastery.markAttempt(key)
      }
    }
    if (outcome.wrong) {
      wrongFlash = new Set([...wrongFlash, midi])
      setTimeout(() => {
        wrongFlash = new Set([...wrongFlash].filter((m) => m !== midi))
      }, flashMs)
    }
  }

  // If the segment's detection needs change while listening on the mic
  // (e.g. moving to a hands-together segment), restart with the right detector.
  $effect(() => {
    void noteInput.activeSource
    noteInput.ensureDetector(effectiveMode)
  })

  $effect(() => {
    if (metronomeOn) {
      void startMetronome(bpm)
      return () => stopMetronome()
    }
  })
  $effect(() => {
    if (metronomeOn) setMetronomeBpm(bpm)
  })

  const score = $derived.by(() => {
    void version
    const steps =
      stage >= 2 && !done ? segment.steps.map((s) => ({ ...s, fingers: s.fingers.map(() => null) })) : segment.steps
    return scoreFromSteps(steps, lesson.keySignature, segment.clef)
  })

  const highlights = $derived.by(() => {
    void version
    const map = new Map<number, HighlightState>()
    matcher.results.forEach((r, i) => {
      if (r === 'correct') map.set(i, 'correct')
      else if (r === 'corrected') map.set(i, 'played')
      else if (r === 'skipped') map.set(i, 'missed')
    })
    if (!matcher.done) map.set(matcher.cursor, 'next')
    return map
  })

  const expected = $derived.by(() => {
    void version
    return matcher.done ? new Set<number>() : matcher.remaining
  })

  const fingerMap = $derived.by(() => {
    void version
    const map = new Map<number, Finger>()
    const cur = matcher.current
    cur?.midis.forEach((m, i) => {
      const f = cur.fingers[i]
      if (f) map.set(m, f)
    })
    return map
  })

  // Keyboard shows everything the active input hears; grading uses only the
  // hub-forwarded events.
  const pressed = $derived(noteInput.activeNotes)
  const done = $derived.by(() => {
    void version
    return matcher.done
  })
  const testInProgress = $derived(run.testing && !done)
  const mistakes = $derived.by(() => {
    void version
    return matcher.mistakes
  })
  const skips = $derived.by(() => {
    void version
    return matcher.skips
  })
  const missedNames = $derived.by(() => {
    void version
    return [...new Set(matcher.skippedMidis.map((m) => midiToNameInKey(m, lesson.keySignature)))]
  })
  const missedLabel = $derived(
    missedNames.length > 8 ? `${missedNames.slice(0, 8).join(', ')}…` : missedNames.join(', '),
  )
  const progress = $derived.by(() => {
    void version
    return matcher.cursor
  })

  // Log each completed segment to practice history exactly once.
  let loggedDone = false
  $effect(() => {
    if (done && !loggedDone) {
      loggedDone = true
      // Rhythm read-through grade, relative to the player's own first note.
      // A lookahead-skipped step advances the cursor twice on one onset, so
      // the length check fails and the run simply isn't timing-graded.
      const steps = segment.steps
      if (metronomeOn && steps.length > 1 && steps.every((s) => s.startBeat !== undefined)) {
        if (!timingGradable(steps, noteInput.activeSource)) {
          timingUngraded = 'mic chord detection is too slow to time — connect a MIDI keyboard for a rhythm score.'
        } else if (advanceTimes.length === steps.length) {
          const beatMs = 60000 / bpm
          const anchor = advanceTimes[0] - steps[0].startBeat! * beatMs
          const result = gradeTiming(
            steps.map((s) => ({ startBeat: s.startBeat! })),
            advanceTimes.map((tMs) => ({ tMs })),
            bpm,
            anchor,
          )
          timingPct = Math.round(result.accuracy * 100)
        } else if (matcher.skips > 0) {
          timingUngraded = 'some notes slipped by; play it again for a rhythm score.'
        }
      }
      if (technique) untrack(finishTechniqueRun)
      addRecord({
        ...(technique && untrack(() => evenness) ? { evenness: untrack(() => evenness!.score) } : {}),
        lessonId: lesson.id,
        title: lesson.title,
        segment: segment.label,
        mistakes: matcher.mistakes,
        steps: segment.steps.length,
        skips: matcher.skips,
      })
      oncomplete?.({ mistakes: matcher.mistakes })
    } else if (!done) {
      loggedDone = false
    }
  })

  const allMidis = $derived(segment.steps.flatMap((s) => s.midis))
  const kbFrom = $derived(Math.floor((Math.min(...allMidis) - 2) / 12) * 12)
  const kbTo = $derived(Math.ceil((Math.max(...allMidis) + 2) / 12) * 12)

  async function demo() {
    if (demoPlaying || testInProgress) return
    demoPlaying = true
    try {
      const chordal = segment.steps.some((s) => s.midis.length > 1)
      if (segment.hand === 'both') {
        // Parallel-motion lines: play the pairs in tempo, not as slow chords.
        await playChordSequence(segment.steps.map((s) => s.midis), bpm)
      } else if (chordal) {
        for (const step of segment.steps) {
          await playChord(step.midis, { duration: 1.1 })
        }
      } else {
        await playSequence(segment.steps.map((s) => s.midis[0]), bpm)
      }
    } finally {
      demoPlaying = false
    }
  }

  const clampBpm = (n: number) => Math.max(40, Math.min(160, n))

  $effect(() =>
    registerVoiceCommands({
      name: 'Lesson',
      phrases: SCOPE_PHRASES['Lesson'],
      handle(intent) {
        if (spot) return null // the workout's own commands apply
        switch (intent.kind) {
          case 'play-demo':
            if (testInProgress) return { say: 'No demo during the cold test.' }
            void demo()
            return { say: '' }
          case 'lesson':
            if (intent.action === 'restart') {
              restartSegment()
              return { say: 'From the top.' }
            }
            if (intent.action === 'next') {
              if (segIndex >= lesson.segments.length - 1) return { say: 'This is the last part.' }
              restartSegment(segIndex + 1)
              return { say: lesson.segments[segIndex].label }
            }
            if (intent.action === 'previous') {
              if (segIndex === 0) return { say: 'Already at the first part.' }
              restartSegment(segIndex - 1)
              return { say: lesson.segments[segIndex].label }
            }
            return null // exit / new-melody belong to the Practice screen beneath
          case 'metronome':
            if (intent.action === 'stop') {
              metronomeOn = false
              return { say: '' }
            }
            if (intent.bpm !== undefined) bpm = clampBpm(intent.bpm)
            metronomeOn = true
            return { say: '' }
          case 'set-bpm': {
            const next = intent.bpm !== undefined ? intent.bpm : bpm + (intent.delta ?? 0)
            bpm = clampBpm(next)
            return { say: `${bpm}.` }
          }
          case 'mic':
            if (intent.action === 'start') {
              void noteInput.start(effectiveMode)
              return { say: 'Listening.' }
            }
            noteInput.stop()
            return { say: 'Stopped.' }
          default:
            return null
        }
      },
    }),
  )
</script>

<div class="card">
  <div class="card-head">
    <div>
      <h2>{lesson.title}</h2>
      <p class="hint">{lesson.method}</p>
    </div>
    {#if onexit}
      <button class="ghost" onclick={onexit}>← All lessons</button>
    {/if}
  </div>

  {#if spot}
    {#key currentParams().spot}
      <SpotWorkout
        steps={segment.steps.slice(spot.from, spot.to + 1)}
        hand={segment.hand as 'L' | 'R'}
        clef={segment.clef}
        keySignature={lesson.keySignature}
        pace={spotPace}
        onback={closeSpot}
        onfinish={() => {
          restartSegment()
          closeSpot()
        }}
      />
    {/key}
  {:else}
  <p class="hint"><GlossText text={lesson.description} /></p>

  <div class="controls-row">
    {#each lesson.segments as seg, i (seg.label)}
      <button class="seg" class:active={segIndex === i} onclick={() => restartSegment(i)}>
        {seg.label}
      </button>
    {/each}
    <span class="spacer"></span>
    <button class="primary" onclick={demo} disabled={demoPlaying || testInProgress}>
      {demoPlaying ? 'Playing…' : '▶ Demo'}
    </button>
    <button class="primary" onclick={() => restartSegment()}>↺ Restart</button>
    <label class="metro">
      <input type="checkbox" bind:checked={metronomeOn} /> Metronome
      <input type="number" min="40" max="160" bind:value={bpm} disabled={!metronomeOn} /> BPM
    </label>
  </div>

  <InputPicker preferred={effectiveMode} />
  {#if effectiveMode === 'poly' && noteInput.activeSource !== 'midi'}
    <p class="hint">
      🎹 Chord grading works best with a MIDI keyboard —
      {noteInput.activeSource === 'mic-fused'
        ? 'the mic hears one note instantly, but the remaining chord notes land about a second behind. Give each chord a moment before moving on.'
        : 'mic chord detection runs about a second behind your playing.'}
    </p>
  {/if}

  {#if done}
    <div class="complete">
      🎉 Segment complete — {segment.steps.length} notes,
      {mistakes === 0 ? 'no wrong notes!' : `${mistakes} wrong note${mistakes === 1 ? '' : 's'} along the way.`}
      {#if skips > 0}
        {skips} note{skips === 1 ? '' : 's'} slipped by — missed: {missedLabel} (shown in gray on the score).
      {/if}
      {#if timingPct !== null}
        Timing: {timingPct}% in the pocket.
      {:else if timingUngraded}
        Timing not graded — {timingUngraded}
      {/if}
      {#if evenness}
        <p>
          Evenness: <strong>{evenness.score}%</strong>{lastEvenness !== null ? ` (last time ${lastEvenness}%)` : ''}
          at {Math.round(evenness.notesPerMinute)} notes a minute.
          {#if evenness.drift}
            You gradually {evenness.drift === 'faster' ? 'sped up' : 'slowed down'}.
          {/if}
        </p>
        {#each evenness.spots.slice(0, 3) as s (s.index)}
          <p>
            {describeSpot(s, midiToNameInKey(segment.steps[s.index].midis[0], lesson.keySignature))}
            <button class="ghost" onclick={() => openSpot(s)}>Work on this</button>
          </p>
        {/each}
      {/if}
      {#if progressNote}
        <p>{progressNote}</p>
      {/if}
      {#if technique}
        <button class="primary" onclick={() => restartSegment()}>Play it again</button>
      {/if}
      {#if segIndex < lesson.segments.length - 1}
        <button class="primary" onclick={() => restartSegment(segIndex + 1)}>
          Next: {lesson.segments[segIndex + 1].label} →
        </button>
      {:else}
        <button class="primary" onclick={() => restartSegment(0)}>Practice again</button>
        {#if nextLesson}
          <button class="primary" onclick={nextLesson.onopen}>Next: {nextLesson.title} →</button>
        {/if}
        {#if onexit}
          <button class="ghost" onclick={onexit}>← All lessons</button>
        {/if}
      {/if}
    </div>
  {:else}
    <p class="hint">
      Progress: {progress} / {segment.steps.length} ·
      {#if reading}
        The orange note is next — read it off the staff; eyes on the score, not your hands.
      {:else if stage === 3}
        Play it from memory.
      {:else if stage > 0}
        The orange note is next. The keys no longer light up.
      {:else}
        The orange note is next — green keys show where it is and which finger to use.
      {/if}
      {#if mistakes > 0}
        Wrong notes so far: {mistakes}.{/if}
      {#if skips > 0}
        Missed so far: {skips}.{/if}
    </p>
  {/if}

  {#if technique && !done}
    {#if run.testing}
      <p class="stage">
        🧊 Cold test: one try, from memory, at ♩= {lesson.tempoBpm} or close to it.
        <button class="ghost" onclick={giveUpTest}>I can't remember it</button>
      </p>
    {:else}
      <p class="stage">
        Hints: {HINT_STAGES[stage]}{hinted ? ' (this run will not count)' : ''}
        {#if stage > 0}
          <button class="ghost" onclick={() => (hinted = true)}>Show hints</button>
        {/if}
      </p>
    {/if}
  {/if}

  {#if stage < 3 || done}
    <SheetMusic {score} {highlights} />
  {/if}
  {#if reading}
    <label class="metro">
      <input type="checkbox" bind:checked={showKeyboard} /> Show keyboard (played notes only — no hints)
    </label>
    {#if showKeyboard}
      <PianoKeyboard from={kbFrom} to={kbTo} {pressed} wrong={wrongFlash} />
    {/if}
  {:else if stage > 0}
    <PianoKeyboard from={kbFrom} to={kbTo} {pressed} wrong={wrongFlash} />
  {:else}
    <PianoKeyboard from={kbFrom} to={kbTo} {pressed} {expected} wrong={wrongFlash} fingers={fingerMap} />
  {/if}

  {#if lesson.tips.length}
    <details open>
      <summary>Practice tips</summary>
      <ul>
        {#each lesson.tips as tip (tip)}
          <li><GlossText text={tip} /></li>
        {/each}
      </ul>
    </details>
  {/if}
  {/if}
</div>

<style>
  .controls-row {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  .complete p {
    flex-basis: 100%;
    margin: 0;
  }
  .stage {
    font-size: 14px;
    font-weight: 600;
    color: #475569;
  }
  .spacer {
    flex: 1;
  }
  .metro {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    color: #475569;
  }
  .metro input[type='number'] {
    width: 60px;
    padding: 4px 6px;
    border: 1px solid #e2e8f0;
    border-radius: 6px;
  }
  details {
    font-size: 14px;
    color: #475569;
  }
  summary {
    cursor: pointer;
    font-weight: 600;
  }
</style>
