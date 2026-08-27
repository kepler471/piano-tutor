<script lang="ts">
  import { Note } from 'tonal'
  import InputPicker from './InputPicker.svelte'
  import SheetMusic from './SheetMusic.svelte'
  import { onInput } from '../lib/input/noteInput.svelte'
  import { midiToVexKey, type ScoreModel } from '../lib/notation/vexScore'

  /**
   * Staff-flash drill: one note on the staff, answered either by tapping its
   * letter against a countdown ('name') or by playing it on the real piano
   * ('play', untimed — mic latency makes a clock unfair). All seven letter
   * buttons stay in fixed C–B order so the tapping hand learns positions too.
   * The parent keys this card by question, so every question remounts it and
   * restarts the timer; grading is reported once via onanswer.
   */
  let {
    midi,
    clef,
    answer,
    options,
    timeLimitMs,
    explanation,
    modality,
    selected,
    onanswer,
  }: {
    midi: number
    clef: 'treble' | 'bass'
    answer: string
    options: string[]
    timeLimitMs: number
    explanation: string
    modality: 'name' | 'play'
    selected: string | null
    onanswer: (res: { correct: boolean; label: string }) => void
  } = $props()

  const revealed = $derived(selected !== null)

  const score = $derived<ScoreModel>({
    clef,
    keySignature: 'C',
    events: [{ keys: [midiToVexKey(midi)], duration: 'w' }],
  })

  const pretty = (name: string) => name.replace('#', '♯').replace('b', '♭')
  const answerFull = $derived(pretty(Note.fromMidi(midi)))

  // How the question was graded — drives the verdict wording and freezes the
  // timer. Card-local: the card lives exactly as long as its question.
  let result = $state<{ correct: boolean; label: string; via: 'tap' | 'play' | 'timeout' } | null>(null)

  function fire(correct: boolean, label: string, via: 'tap' | 'play' | 'timeout') {
    if (result) return
    result = { correct, label, via }
    onanswer({ correct, label })
  }

  // Countdown for the name modality: deadline-based so a dropped frame can't
  // stretch the round; expiry grades as wrong with an empty label.
  let frac = $state(1)
  $effect(() => {
    if (modality !== 'name' || result) return
    const deadline = performance.now() + timeLimitMs
    let raf = 0
    const tick = () => {
      const left = deadline - performance.now()
      frac = Math.max(0, left / timeLimitMs)
      if (left <= 0) {
        fire(false, '', 'timeout')
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  })

  // Play modality: the first onset grades the question, octave-strict —
  // mapping the written position to the right key is the whole drill.
  $effect(() => {
    if (modality !== 'play') return
    return onInput((ev) => {
      if (ev.kind !== 'on' || result) return
      fire(ev.midi === midi, pretty(Note.fromMidi(ev.midi)), 'play')
    })
  })

  function choose(letter: string) {
    if (revealed) return
    fire(letter === answer, letter, 'tap')
  }
</script>

<div class="flash">
  <div class="staff">
    <SheetMusic {score} minWidth={260} />
  </div>

  {#if modality === 'name'}
    {#if !revealed}
      <div class="timer" role="timer" aria-label="Time remaining">
        <div class="bar" class:urgent={frac < 0.25} style:width="{frac * 100}%"></div>
      </div>
    {/if}
    <div class="letters">
      {#each options as letter (letter)}
        <button
          class="seg"
          class:correct={revealed && letter === answer}
          class:wrong={revealed && result?.via === 'tap' && letter === result.label && letter !== answer}
          disabled={revealed}
          onclick={() => choose(letter)}
        >
          {letter}
        </button>
      {/each}
    </div>
  {:else}
    <div class="controls">
      <InputPicker preferred="mono" />
    </div>
    <p class="hint">Read the note and play it — look at the staff, not your hands.</p>
  {/if}

  {#if revealed}
    <p class="verdict" class:good={result?.correct}>
      {#if result?.correct}
        Correct!
      {:else if result?.via === 'timeout'}
        ⏱ Time's up — it was {answer}.
      {:else if result?.via === 'play'}
        You played {result.label} — it was {answerFull}.
      {:else}
        It was {answer}.
      {/if}
    </p>
    <p class="why">{explanation}</p>
  {/if}
</div>

<style>
  .flash {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .staff {
    max-width: 420px;
  }
  .timer {
    max-width: 420px;
    height: 6px;
    border-radius: 3px;
    background: #e2e8f0;
    overflow: hidden;
  }
  .bar {
    height: 100%;
    border-radius: 3px;
    background: #3b82f6;
  }
  .bar.urgent {
    background: #dc2626;
  }
  .letters {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .seg {
    min-width: 44px;
    padding: 10px 12px;
    font-size: 16px;
    font-weight: 600;
  }
  .seg.correct {
    background: #dcfce7;
    border-color: #22c55e;
    color: #166534;
  }
  .seg.wrong {
    background: #fee2e2;
    border-color: #dc2626;
    color: #991b1b;
  }
  .controls {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
  }
  .hint {
    margin: 0;
    font-size: 13px;
    color: #64748b;
  }
  .verdict {
    margin: 0;
    font-weight: 600;
    color: #991b1b;
  }
  .verdict.good {
    color: #166534;
  }
  .why {
    margin: -6px 0 0;
    color: #64748b;
    font-size: 13px;
    line-height: 1.55;
    max-width: 560px;
  }
</style>
