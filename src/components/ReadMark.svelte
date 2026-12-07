<script lang="ts">
  import { theoryItemId, type TheorySection } from '../lib/data/guide'
  import { learningPath } from '../lib/practice/learningPath.svelte'

  /**
   * "✓ Read" beside a theory heading in the guide or chord path. A short text
   * can be marked on the spot; a full lesson is rated on its own page.
   */
  let { owner, section }: { owner: string; section: TheorySection } = $props()

  const item = $derived(learningPath.item(theoryItemId(owner, section.title)))
  const read = $derived(item !== null && learningPath.state.entries[item.id]?.last !== undefined)
</script>

{#if read}
  <span class="read">✓ Read</span>
{:else if item && !section.lesson}
  <button class="ghost" aria-label={`Mark as read: ${section.title}`} onclick={() => learningPath.rate(item, 3)}>
    Mark as read
  </button>
{/if}

<style>
  .read,
  button.ghost {
    margin-left: 8px;
    padding: 0;
    font-size: 13px;
    font-weight: 400;
  }
  .read {
    color: #15803d;
    font-weight: 600;
  }
</style>
