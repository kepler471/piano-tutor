<script lang="ts">
  import { onDestroy, onMount } from 'svelte'
  import { stopAllPlayback } from '../lib/audio/playback'
  import type { TheoryLesson } from '../lib/data/theoryLessons/types'
  import LessonMusic from './theory/LessonMusic.svelte'
  import LessonQuestions from './theory/LessonQuestions.svelte'
  import LessonText from './theory/LessonText.svelte'
  import TheoryVisual from './theory/TheoryVisual.svelte'

  /**
   * A full theory lesson on one page. Nothing is locked or hidden: the reading
   * works on its own. On a review the questions come first.
   */
  let { lesson, summary, review }: { lesson: TheoryLesson; summary: string; review: boolean } = $props()

  // Fixed on arrival, so rating the lesson doesn't rearrange the page.
  // svelte-ignore state_referenced_locally
  const questionsFirst = review

  let openExercise = $state<number | null>(null)
  let busy = $state(false)
  let sourceItems: HTMLLIElement[] = $state([])

  function showSource(n: number) {
    sourceItems[n - 1]?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    sourceItems[n - 1]?.focus({ preventScroll: true })
  }

  // The list it was opened from may have been scrolled a long way down.
  onMount(() => window.scrollTo(0, 0))
  onDestroy(stopAllPlayback)
</script>

<p class="summary">{summary}</p>
<p class="hint">About {lesson.minutes} minutes. Read it straight through, or stop to listen and play as you go.</p>

{#if questionsFirst}
  <LessonQuestions questions={lesson.questions} heading="What do you remember?" />
{/if}

<article>
  {#each lesson.blocks as block, i (i)}
    {#if block.kind === 'read'}
      <h2>{block.heading}</h2>
      {#each block.text as text, p (p)}
        <p class="body"><LessonText {text} gloss={p === 0} onref={showSource} /></p>
      {/each}
    {:else if block.kind === 'visual'}
      <TheoryVisual visual={block.visual} alt={block.alt} caption={block.caption} />
    {:else}
      <section class="music" class:exercise={block.kind === 'play'}>
        <h3>{block.kind === 'play' ? 'Try it: ' : 'Listen: '}{block.title}</h3>
        <p>{block.kind === 'play' ? block.instruction : block.caption}</p>
        <LessonMusic
          music={block.music}
          {busy}
          onbusy={(b) => (busy = b)}
          exercise={block.kind === 'play'}
          open={openExercise === i}
          onopen={(open) => (openExercise = open ? i : null)}
        />
      </section>
    {/if}
  {/each}
</article>

{#if !questionsFirst}
  <LessonQuestions questions={lesson.questions} heading="Check yourself" />
{/if}

<section class="refs">
  <h2>Sources</h2>
  <p class="hint">The numbers in the text point here. The wording and the music examples are this app's own unless a composer is named.</p>
  <ol>
    {#each lesson.sources as s, i (s.url)}
      <li tabindex="-1" bind:this={sourceItems[i]}>
        {s.author}, <a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a>. {s.licence}.
      </li>
    {/each}
  </ol>
  <h2>Further reading</h2>
  <ul>
    {#each lesson.furtherReading as r (r.url)}
      <li><a href={r.url} target="_blank" rel="noopener noreferrer">{r.title}</a>: {r.note}</li>
    {/each}
  </ul>
</section>

<style>
  .summary {
    font-size: 18px;
    line-height: 1.6;
    max-width: 72ch;
  }
  article {
    max-width: 760px;
  }
  article h2 {
    margin: 32px 0 8px;
  }
  .body {
    margin: 0 0 14px;
    font-size: 17px;
    line-height: 1.7;
    color: #1e293b;
  }
  .music {
    margin: 18px 0;
    padding: 14px;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    background: #fff;
  }
  .music.exercise {
    border-color: #93c5fd;
  }
  .music h3 {
    margin: 0 0 4px;
  }
  .music p {
    margin: 0 0 8px;
    line-height: 1.55;
    color: #475569;
  }
  .refs {
    margin-top: 28px;
    max-width: 760px;
    margin-bottom: 24px;
  }
  .refs li {
    margin-bottom: 8px;
    line-height: 1.55;
  }
  .refs a {
    color: #1d4ed8;
  }
</style>
