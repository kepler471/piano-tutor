<script lang="ts">
  import type { Visual } from '../../lib/data/theoryLessons/types'
  import { TONES } from './tones'

  /** Sections of a phrase or piece as lettered blocks, wide ones lasting longer. */
  let { visual }: { visual: Extract<Visual, { type: 'form' }> } = $props()
</script>

<div class="form" aria-hidden="true">
  {#each visual.rows as row, r (r)}
    <div class="label">{row.label}</div>
    <div class="row">
      {#each row.sections as s, i (i)}
        {@const tone = TONES[s.tone ?? 1]}
        <div class="section" style="flex-grow: {s.len}; background: {tone.fill}; border-color: {tone.edge}">
          <strong>{s.letter}</strong>
          <span>{s.label}</span>
        </div>
      {/each}
    </div>
  {/each}
</div>

<style>
  .form {
    flex: 1 1 100%;
    min-width: 0;
  }
  .label {
    font-size: 13px;
    font-weight: 600;
    margin: 6px 0 4px;
  }
  .row {
    display: flex;
    gap: 4px;
  }
  .section {
    flex-basis: 0;
    /* Widths show lengths, so a row never wraps: long ones scroll. */
    min-width: 66px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    padding: 8px 6px;
    border: 2px solid;
    border-radius: 8px;
    color: #0f172a;
  }
  .section strong {
    font-size: 18px;
  }
  .section span {
    font-size: 12px;
    line-height: 1.3;
  }
</style>
