<script lang="ts">
  import { learningPath } from '../lib/practice/learningPath.svelte'
  import { currentParams, navigate } from '../router.svelte'
  import PathRatingButtons from './PathRatingButtons.svelte'

  /**
   * "How did it go?" bar pinned under an activity opened from the learning
   * path. It can be answered at any moment, whatever the microphone heard.
   */
  const item = $derived(currentParams().from === 'path' ? learningPath.active : null)

  // Lets the page padding and the voice HUD make room (see App, VoiceHud).
  let height = $state(0)
  $effect(() => {
    document.documentElement.style.setProperty('--path-bar-height', item ? `${height}px` : '0px')
  })

  // Replace: pressing back should not return to the activity just rated.
  const toPath = () => navigate('/path', undefined, { replace: true })

  function notNow() {
    if (item) learningPath.snooze(item)
    toPath()
  }
</script>

{#if item}
  <aside class="path-bar" aria-label="Learning path" bind:offsetHeight={height}>
    <div class="inner">
      <div class="what">
        <strong>{item.title}</strong>
        <span>
          {item.reviewable ? 'How did it go? You decide, whatever the app heard.' : 'Take your time.'}
          <button class="link" onclick={notNow}>Not now</button>
        </span>
      </div>
      <div class="verdict">
        {#key item.id}
          <PathRatingButtons {item} onrated={toPath} />
        {/key}
      </div>
    </div>
  </aside>
{/if}

<style>
  .path-bar {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 15;
    padding: 10px 20px calc(10px + env(safe-area-inset-bottom, 0px));
    background: #fff;
    border-top: 1px solid #93c5fd;
    box-shadow: 0 -4px 16px rgba(15, 23, 42, 0.08);
  }
  .inner {
    max-width: 960px;
    margin: 0 auto;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 20px;
  }
  .what {
    flex: 1 1 260px;
    display: flex;
    flex-direction: column;
    font-size: 14px;
  }
  .what span {
    font-size: 13px;
    color: #64748b;
  }
  .verdict {
    flex: 2 1 440px;
  }
  .link {
    border: none;
    background: none;
    padding: 0 4px;
    color: #1d4ed8;
    cursor: pointer;
    font-size: 13px;
  }
  @media (max-width: 600px) {
    .path-bar {
      padding: 8px 12px calc(8px + env(safe-area-inset-bottom, 0px));
    }
    .what,
    .verdict {
      flex: 1 1 100%;
    }
    /* Four across, so the bar stays short on a phone. */
    .verdict :global(.rating) {
      flex: 1 1 0;
      min-width: 0;
      padding: 4px 2px;
      font-size: 12px;
    }
    .verdict :global(.ratings) {
      flex-wrap: nowrap;
      gap: 6px;
    }
  }
</style>
