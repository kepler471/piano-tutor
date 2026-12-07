<script lang="ts">
  import type { Visual } from '../../lib/data/theoryLessons/types'
  import { TONES } from './tones'

  /** When keys and pedal are down, and how loud it is, from left to right. */
  let { visual }: { visual: Extract<Visual, { type: 'timeline' }> } = $props()

  const LEFT = 90
  const SPAN = 520
  const ROW = 42
  const CURVE = 84
  const x = (t: number) => LEFT + (t / visual.length) * SPAN
  const lanesH = $derived(visual.lanes.length * ROW)
  const height = $derived(lanesH + (visual.loudness ? CURVE + 8 : 0) + 4)
  const curve = $derived(
    visual.loudness?.map(([t, v], i) => `${i ? 'L' : 'M'} ${x(t)} ${lanesH + 6 + (1 - v) * (CURVE - 8)}`).join(' '),
  )
</script>

<svg width={LEFT + SPAN + 4} viewBox="0 0 {LEFT + SPAN + 4} {height}" aria-hidden="true">
  {#each visual.lanes as lane, r (r)}
    <text x="0" y={r * ROW + 25} class="row">{lane.label}</text>
    <line x1={LEFT} x2={LEFT + SPAN} y1={r * ROW + 37} y2={r * ROW + 37} />
    {#each lane.spans as s, i (i)}
      {@const tone = TONES[s.tone ?? 1]}
      <rect x={x(s.from)} y={r * ROW + 5} width={x(s.to) - x(s.from)} height="32" rx="4" fill={tone.fill} stroke={tone.edge} fill-opacity="0.8" />
      <text x={x(s.from) + 7} y={r * ROW + 25}>{s.label}</text>
    {/each}
  {/each}
  {#if curve}
    <text x="0" y={lanesH + CURVE / 2 + 4} class="row">Loudness</text>
    <line x1={LEFT} x2={LEFT + SPAN} y1={height - 4} y2={height - 4} />
    <path d={curve} />
  {/if}
</svg>

<style>
  svg {
    display: block;
    flex-shrink: 0;
  }
  text {
    font: 13px system-ui, sans-serif;
    fill: #0f172a;
  }
  .row {
    font-weight: 700;
  }
  line {
    stroke: #cbd5e1;
  }
  rect {
    stroke-width: 1.5;
  }
  path {
    fill: none;
    stroke: #2563eb;
    stroke-width: 3;
    stroke-linejoin: round;
  }
</style>
