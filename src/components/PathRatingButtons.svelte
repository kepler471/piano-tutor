<script lang="ts">
  import type { PathItem } from '../lib/data/learningPath'
  import { learningPath } from '../lib/practice/learningPath.svelte'
  import { previewIntervals, RATING_LABELS, type PathRating } from '../lib/practice/pathScheduler'

  /**
   * The player's own verdict on an activity. Always enabled: what the
   * microphone did or didn't hear has no say here.
   */
  let {
    item,
    onrated,
    doneLabel = "Got it — what's next? →",
  }: { item: PathItem; onrated?: () => void; doneLabel?: string } = $props()

  const RATINGS: PathRating[] = [1, 2, 3, 4]
  const days = $derived(item.reviewable ? previewIntervals(learningPath.state, item, new Date()) : null)

  function inWords(n: number): string {
    if (n <= 1) return 'tomorrow'
    if (n < 14) return `in ${n} days`
    if (n < 60) return `in ${Math.round(n / 7)} weeks`
    return `in ${Math.round(n / 30)} months`
  }

  function rate(rating: PathRating) {
    learningPath.rate(item, rating)
    onrated?.()
  }
</script>

<div class="ratings">
  {#if days}
    {#each RATINGS as r (r)}
      <button class="rating r{r}" onclick={() => rate(r)}>
        <strong>{RATING_LABELS[r]}</strong>
        <span>{inWords(days[r])}</span>
      </button>
    {/each}
  {:else}
    <button class="primary" onclick={() => rate(3)}>{doneLabel}</button>
  {/if}
</div>

<style>
  .ratings {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .rating {
    flex: 1 1 110px;
    max-width: 180px;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 6px 10px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    background: #fff;
    color: #0f172a;
    font-size: 14px;
    cursor: pointer;
  }
  .rating span {
    font-size: 12px;
    color: #64748b;
  }
  .rating:hover {
    background: #f8fafc;
    border-color: #64748b;
  }
  .r1 {
    border-bottom: 3px solid #f87171;
  }
  .r2 {
    border-bottom: 3px solid #fbbf24;
  }
  .r3 {
    border-bottom: 3px solid #4ade80;
  }
  .r4 {
    border-bottom: 3px solid #60a5fa;
  }
</style>
