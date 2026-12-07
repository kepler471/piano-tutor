<script lang="ts">
  import type { Visual } from '../../lib/data/theoryLessons/types'
  import CircleOfFifthsWheel from '../CircleOfFifthsWheel.svelte'
  import BeatGrid from './BeatGrid.svelte'
  import ChordFlow from './ChordFlow.svelte'
  import FormMap from './FormMap.svelte'
  import MarkedKeyboard from './MarkedKeyboard.svelte'
  import TouchTimeline from './TouchTimeline.svelte'

  let { visual, alt, caption }: { visual: Visual; alt: string; caption: string } = $props()
</script>

<figure>
  <div class="drawing" role="img" aria-label={alt}>
    {#if visual.type === 'keyboard'}
      <MarkedKeyboard {visual} />
    {:else if visual.type === 'beats'}
      <BeatGrid {visual} />
    {:else if visual.type === 'timeline'}
      <TouchTimeline {visual} />
    {:else if visual.type === 'form'}
      <FormMap {visual} />
    {:else if visual.type === 'chords'}
      <ChordFlow {visual} />
    {:else}
      <div class="wheel" inert>
        <CircleOfFifthsWheel selected={visual.home} related={visual.related} size={320} />
      </div>
    {/if}
  </div>
  <figcaption>{caption}</figcaption>
</figure>

<style>
  figure {
    margin: 18px 0;
    padding: 14px;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    background: #fff;
  }
  .drawing {
    display: flex;
    overflow-x: auto;
  }
  .wheel {
    max-width: 100%;
  }
  figcaption {
    margin-top: 10px;
    font-size: 14px;
    line-height: 1.5;
    color: #475569;
  }
</style>
