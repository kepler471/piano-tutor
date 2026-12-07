<script lang="ts">
  import { LEARNING_PATH, pathItemHref, STRAND_LABELS, type PathItem } from '../lib/data/learningPath'
  import { learningPath } from '../lib/practice/learningPath.svelte'
  import { nextItem } from '../lib/practice/pathScheduler'
  import PathRatingButtons from './PathRatingButtons.svelte'

  /**
   * The one thing to do next, shared by Home and the learning path page. An
   * activity that was opened but never rated is asked about first.
   */
  let { showPathLink = false }: { showPathLink?: boolean } = $props()

  learningPath.syncHistory()

  const active = $derived(learningPath.active)
  const suggestion = $derived(active ? null : nextItem(LEARNING_PATH, learningPath.state, new Date()))

  function start(item: PathItem) {
    learningPath.start(item)
    window.location.hash = pathItemHref(item)
  }
</script>

<div class="next-up">
  {#if active}
    <p class="eyebrow">In progress · {STRAND_LABELS[active.strand]}</p>
    <h2>{active.title}</h2>
    <p class="reason">{active.reviewable ? 'How did it go?' : 'Finished with this one?'}</p>
    <PathRatingButtons item={active} />
    <div class="actions">
      <button class="ghost" onclick={() => start(active)}>Continue practicing →</button>
      <button class="ghost" onclick={() => learningPath.snooze(active)}>Not now</button>
    </div>
  {:else if suggestion}
    {@const item = suggestion.item}
    <p class="eyebrow">Next up · {STRAND_LABELS[item.strand]}</p>
    <h2>{item.title}</h2>
    <p class="reason">{suggestion.reason}</p>
    <div class="actions">
      <button class="primary start" onclick={() => start(item)}>Start →</button>
      <button class="ghost" onclick={() => learningPath.snooze(item)}>Not now</button>
      <button class="ghost" onclick={() => learningPath.markKnown(item)}>I know this</button>
      <button class="ghost" onclick={() => learningPath.retire(item)}>Don't suggest this</button>
    </div>
  {:else}
    <h2>Nothing left to suggest</h2>
    <p class="reason">You have removed everything from your path. Restore items from the list on the learning path page.</p>
  {/if}
  {#if showPathLink}
    <a class="path-link" href="#/path">See your learning path (stage {learningPath.state.stage})</a>
  {/if}
</div>

<style>
  .next-up {
    margin-top: 16px;
    padding: 20px;
    border: 1px solid #93c5fd;
    border-radius: 12px;
    background: #eff6ff;
  }
  .eyebrow {
    margin: 0 0 4px;
    font-size: 13px;
    font-weight: 600;
    color: #1d4ed8;
  }
  .reason {
    margin: 6px 0 14px;
    font-size: 14px;
    color: #475569;
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px 10px;
  }
  .start {
    padding: 10px 24px;
    font-size: 16px;
  }
  .path-link {
    display: inline-block;
    margin-top: 14px;
    font-size: 13px;
    color: #1d4ed8;
  }
</style>
