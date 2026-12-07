<script lang="ts">
  import type { Visual } from '../../lib/data/theoryLessons/types'
  import { TONES } from './tones'

  /** A bar cut into counts, with a block for as long as each note sounds. */
  let { visual }: { visual: Extract<Visual, { type: 'beats' }> } = $props()

  const CELL = 62
  const LEFT = 96
  const ROW = 44
  const width = $derived(LEFT + visual.counts.length * CELL + 2)
  const height = $derived(30 + visual.rows.length * ROW)
</script>

<svg {width} viewBox="0 0 {width} {height}" aria-hidden="true">
  {#each visual.counts as c, i (i)}
    {@const strong = visual.strong.includes(i)}
    <line x1={LEFT + i * CELL} x2={LEFT + i * CELL} y1="24" y2={height} class:strong />
    <text x={LEFT + i * CELL + 6} y="17" class:strong>{c}</text>
  {/each}
  <line x1={width - 2} x2={width - 2} y1="24" y2={height} class="strong" />
  {#each visual.rows as row, r (r)}
    <text x="0" y={30 + r * ROW + 23} class="row">{row.label}</text>
    {#each row.blocks as b, i (i)}
      {@const tone = TONES[b.tone ?? 1]}
      <rect x={LEFT + b.at * CELL + 2} y={32 + r * ROW} width={b.len * CELL - 5} height={ROW - 12} rx="6" fill={tone.fill} stroke={tone.edge} />
      <text x={LEFT + b.at * CELL + 9} y={30 + r * ROW + 23}>{b.label}</text>
    {/each}
  {/each}
</svg>

<style>
  svg {
    display: block;
    /* Labels must stay readable: wide grids scroll instead of shrinking. */
    flex-shrink: 0;
  }
  text {
    font: 13px system-ui, sans-serif;
    fill: #0f172a;
  }
  text.strong,
  .row {
    font-weight: 700;
  }
  line {
    stroke: #cbd5e1;
  }
  line.strong {
    stroke: #475569;
    stroke-width: 2;
  }
  rect {
    stroke-width: 1.5;
  }
</style>
