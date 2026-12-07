<script lang="ts">
  import { Note } from 'tonal'
  import type { Visual } from '../../lib/data/theoryLessons/types'
  import { TONES } from './tones'

  /** Keys with names on them, and arcs that measure the distance between keys. */
  let { visual }: { visual: Extract<Visual, { type: 'keyboard' }> } = $props()

  const W = 40
  const H = 120
  const BW = 26
  const BH = 74
  const isBlack = (m: number) => [1, 3, 6, 8, 10].includes(m % 12)

  const keys = $derived.by(() => {
    const out: { midi: number; black: boolean; x: number }[] = []
    let white = 0
    for (let m = Note.midi(visual.from)!; m <= Note.midi(visual.to)!; m++) {
      if (isBlack(m)) out.push({ midi: m, black: true, x: white * W - BW / 2 })
      else out.push({ midi: m, black: false, x: white++ * W })
    }
    return out
  })
  const width = $derived(keys.filter((k) => !k.black).length * W)
  const marks = $derived(new Map(visual.marks.map((m) => [Note.midi(m.note)!, m])))
  const centre = (note: string) => {
    const k = keys.find((key) => key.midi === Note.midi(note))!
    return k.x + (k.black ? BW : W) / 2
  }
  const arcs = $derived(
    (visual.arcs ?? []).map((a) => {
      const [x1, x2] = [centre(a.from), centre(a.to)]
      const rise = Math.min(44, 16 + Math.abs(x2 - x1) * 0.14)
      return { label: a.label, d: `M ${x1} 0 Q ${(x1 + x2) / 2} ${-rise * 1.5} ${x2} 0`, x: (x1 + x2) / 2, y: -rise * 0.75 - 5 }
    }),
  )
  const top = $derived(arcs.length ? Math.max(...arcs.map((a) => -a.y)) + 14 : 2)
</script>

<svg width={width + 2} viewBox="-1 {-top} {width + 2} {top + H + 2}" aria-hidden="true">
  {#each [...keys.filter((k) => !k.black), ...keys.filter((k) => k.black)] as k (k.midi)}
    {@const mark = marks.get(k.midi)}
    {@const tone = mark && TONES[mark.tone ?? 1]}
    <rect
      x={k.x}
      y="0"
      width={k.black ? BW : W}
      height={k.black ? BH : H}
      rx="3"
      fill={tone?.fill ?? (k.black ? '#1f2937' : '#fff')}
      stroke={tone?.edge ?? '#64748b'}
      stroke-width={mark ? 2 : 1}
    />
    {#if mark}
      {#each mark.label.split('/') as line, i (i)}
        <text x={k.x + (k.black ? BW : W) / 2} y={(k.black ? BH : H) - 10 - (mark.label.split('/').length - 1 - i) * 15}>{line}</text>
      {/each}
    {/if}
  {/each}
  {#each arcs as a, i (i)}
    <path d={a.d} />
    <text class="arc" x={a.x} y={a.y}>{a.label}</text>
  {/each}
</svg>

<style>
  svg {
    max-width: 100%;
    height: auto;
    display: block;
  }
  text {
    font: 600 13px system-ui, sans-serif;
    text-anchor: middle;
    fill: #0f172a;
  }
  .arc {
    font-size: 12px;
    fill: #334155;
  }
  path {
    fill: none;
    stroke: #475569;
    stroke-width: 1.5;
  }
</style>
