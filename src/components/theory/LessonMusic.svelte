<script lang="ts">
  import { onDestroy } from 'svelte'
  import { playSong } from '../../lib/audio/playback'
  import { exampleGrandScore, examplePlayback, exampleScore, exampleSteps } from '../../lib/data/theoryLessons/music'
  import type { MusicExample } from '../../lib/data/theoryLessons/types'
  import { noteInput, onInput } from '../../lib/input/noteInput.svelte'
  import type { HighlightState } from '../../lib/notation/vexScore'
  import { StepMatcher } from '../../lib/practice/matcher'
  import InputPicker from '../InputPicker.svelte'
  import PianoKeyboard from '../PianoKeyboard.svelte'
  import SheetMusic from '../SheetMusic.svelte'

  /**
   * Notated music with a Listen button. With `exercise` it can also be played:
   * only while `open`, so one exercise on the page listens at a time.
   */
  let {
    music,
    busy,
    onbusy,
    exercise = false,
    open = false,
    onopen,
  }: {
    music: MusicExample
    /** Another example is sounding */
    busy: boolean
    onbusy: (busy: boolean) => void
    exercise?: boolean
    open?: boolean
    onopen?: (open: boolean) => void
  } = $props()

  const score = $derived(music.left ? exampleGrandScore(music) : exampleScore(music))
  const target = $derived(exampleSteps(music))
  const preferred = $derived(target.steps.some((s) => s.midis.length > 1) ? 'poly' : 'mono')

  let playing = $state(false)
  async function listen() {
    playing = true
    onbusy(true)
    try {
      await playSong(examplePlayback(music), music.bpm ?? 84, music.swing)
    } catch (err) {
      console.error('Example playback failed', err)
    } finally {
      playing = false
      onbusy(false)
    }
  }

  let attempt = $state(0)
  let version = $state(0)
  let wrong = $state(new Set<number>())
  const matcher = $derived.by(() => {
    void attempt
    return new StepMatcher(target.steps, { carryHeldTones: true })
  })

  $effect(() => {
    if (!open) return
    return onInput((ev) => {
      if (ev.kind !== 'on' || matcher.done) return
      const outcome = matcher.onOnset(ev.midi)
      version++
      if (!outcome.wrong) return
      wrong = new Set([...wrong, ev.midi])
      setTimeout(() => (wrong = new Set([...wrong].filter((m) => m !== ev.midi))), 350)
    })
  })

  const progress = $derived.by(() => {
    void version
    const highlights = new Map<number, HighlightState>()
    // In a repeat, the marks start afresh from where the music jumped back.
    const { events } = target
    let pass = Math.min(matcher.cursor, events.length - 1)
    while (pass > 0 && events[pass] > events[pass - 1]) pass--
    events.forEach((event, i) => {
      if (i < pass) return
      if (i < matcher.cursor) highlights.set(event, 'correct')
      else if (i === matcher.cursor) highlights.set(event, 'next')
    })
    return { done: matcher.done, expected: new Set(matcher.remaining), highlights }
  })

  const midis = $derived(target.steps.flatMap((s) => s.midis))
  const from = $derived(Math.floor((Math.min(...midis) - 1) / 12) * 12)
  const to = $derived(Math.ceil((Math.max(...midis) + 1) / 12) * 12)

  function toggle() {
    noteInput.stop()
    attempt++
    onopen?.(!open)
  }

  onDestroy(() => {
    if (open) noteInput.stop()
  })
</script>

<SheetMusic {score} highlights={open ? progress.highlights : undefined} />
<div class="buttons">
  <button class="ghost" onclick={listen} disabled={busy}>{playing ? 'Playing…' : '🔊 Listen'}</button>
  {#if exercise}
    <button class="primary" onclick={toggle}>{open ? 'Close exercise' : '🎹 Play it yourself'}</button>
  {/if}
</div>
{#if open}
  <div class="exercise">
    <InputPicker {preferred} />
    <PianoKeyboard {from} {to} pressed={noteInput.activeNotes} expected={progress.expected} {wrong} />
    {#if progress.done}
      <p class="done" role="status">
        That's all of it. <button class="ghost" onclick={() => attempt++}>Play it again</button>
      </p>
    {/if}
  </div>
{/if}

<style>
  .buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 8px;
  }
  .exercise {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 12px;
  }
  .done {
    margin: 0;
    font-weight: 600;
    color: #166534;
  }
</style>
