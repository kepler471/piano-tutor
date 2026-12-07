<script lang="ts">
  import type { Visual } from '../../lib/data/theoryLessons/types'
  import { TONES } from './tones'

  /** A chord progression as boxes, with an arrow to wherever each chord leads. */
  let { visual }: { visual: Extract<Visual, { type: 'chords' }> } = $props()
</script>

<div class="flow" aria-hidden="true">
  {#each visual.steps as s, i (i)}
    {@const tone = TONES[s.tone ?? 0]}
    {#if i > 0}<span class="arrow">→</span>{/if}
    <div class="chord" style="background: {tone.fill}; border-color: {tone.edge}">
      <strong>{s.symbol}</strong>
      <span>{s.numeral}</span>
      {#if s.note}<small>{s.note}</small>{/if}
    </div>
  {/each}
</div>

<style>
  .flow {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
  }
  .arrow {
    font-size: 20px;
    color: #475569;
  }
  .chord {
    display: flex;
    flex-direction: column;
    align-items: center;
    min-width: 62px;
    max-width: 150px;
    padding: 8px 10px;
    border: 2px solid;
    border-radius: 8px;
    color: #0f172a;
    text-align: center;
  }
  .chord strong {
    font-size: 18px;
  }
  .chord span {
    font-size: 13px;
  }
  .chord small {
    font-size: 12px;
    color: #334155;
  }
</style>
