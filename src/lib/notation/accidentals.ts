import { Key } from 'tonal'
import type { ScoreEvent } from './vexScore'

/** Letter → accidental given by the key signature, e.g. G: { f: '#' } */
function signature(key: string): Record<string, string> {
  const notes = key.endsWith('m') ? Key.minorKey(key.slice(0, -1)).natural.scale : Key.majorKey(key).scale
  return Object.fromEntries(notes.map((n) => [n[0].toLowerCase(), n.slice(1)]))
}

/**
 * Which accidentals to print, per event and key ('n' = natural). One lasts
 * until the barline, for its own line or space only, and is not repeated on a
 * tied note. VexFlow's applyAccidentals can't be used: it ignores barlines.
 */
export function printedAccidentals(
  events: Pick<ScoreEvent, 'keys' | 'rest' | 'endsBar' | 'tie'>[],
  keySignature: string,
): (string | null)[][] {
  const fromKey = signature(keySignature)
  let inBar = new Map<string, string>()
  return events.map((ev, i) => {
    const prev = events[i - 1]
    if (prev?.endsBar) inBar = new Map()
    if (ev.rest) return []
    return ev.keys.map((key) => {
      if (prev?.tie && prev.keys.includes(key)) return null
      const [name, octave] = key.split('/')
      const letter = name[0]
      const acc = name.slice(1)
      const place = letter + octave
      if (acc === (inBar.get(place) ?? fromKey[letter] ?? '')) return null
      inBar.set(place, acc)
      return acc || 'n'
    })
  })
}
