<script lang="ts">
  import { inlineParts } from '../../lib/data/theoryLessons/types'
  import GlossText from '../GlossText.svelte'

  let { text, gloss = false, onref }: { text: string; gloss?: boolean; onref: (n: number) => void } = $props()
</script>

{#each inlineParts(text) as part, i (i)}{#if part.kind === 'strong'}<strong>{part.text}</strong>{:else if part.kind === 'ref'}<button
      class="ref"
      aria-label={`Go to source ${part.n}`}
      onclick={() => onref(part.n)}>[{part.n}]</button
    >{:else if gloss}<GlossText text={part.text} />{:else}{part.text}{/if}{/each}

<style>
  .ref {
    border: none;
    background: none;
    padding: 0 2px;
    font: inherit;
    font-size: 0.8em;
    vertical-align: super;
    line-height: 1;
    color: #1d4ed8;
    cursor: pointer;
  }
</style>
