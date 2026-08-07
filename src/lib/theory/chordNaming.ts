import { Chord } from 'tonal'

/**
 * GarageBand's chord strips combine a triad quality with a single extension
 * (6, 7, maj7, add9, 9, 11, or 13). These templates cover those symbols and
 * the common minor/major-seventh variants. The perfect fifth is optional for
 * extended chords because real keyboard voicings often omit it.
 */
interface ChordTemplate {
  suffix: string
  intervals: readonly number[]
  required: readonly number[]
  /** Higher values win when two symbols describe the same pitch collection. */
  priority: number
}

const template = (
  suffix: string,
  intervals: readonly number[],
  required: readonly number[] = intervals,
  priority = 0,
): ChordTemplate => ({ suffix, intervals, required, priority })

const TEMPLATES: readonly ChordTemplate[] = [
  // Extensions first: an exact 13 should not be simplified to a 7th.
  template('maj13', [0, 2, 4, 7, 9, 11], [0, 4, 9, 11], 130),
  template('13', [0, 2, 4, 7, 9, 10], [0, 4, 9, 10], 129),
  template('m13', [0, 2, 3, 7, 9, 10], [0, 3, 9, 10], 128),
  template('maj11', [0, 2, 4, 5, 7, 11], [0, 2, 4, 5, 11], 120),
  template('11', [0, 2, 4, 5, 7, 10], [0, 2, 4, 5, 10], 119),
  template('m11', [0, 2, 3, 5, 7, 10], [0, 2, 3, 5, 10], 118),
  template('maj9', [0, 2, 4, 7, 11], [0, 2, 4, 11], 110),
  template('9', [0, 2, 4, 7, 10], [0, 2, 4, 10], 109),
  template('m9', [0, 2, 3, 7, 10], [0, 2, 3, 10], 108),
  template('maj7', [0, 4, 7, 11], [0, 4, 11], 100),
  template('mMaj7', [0, 3, 7, 11], [0, 3, 11], 99),
  template('7', [0, 4, 7, 10], [0, 4, 10], 98),
  template('m7', [0, 3, 7, 10], [0, 3, 10], 97),
  template('7sus4', [0, 5, 7, 10], [0, 5, 10], 96),
  template('6', [0, 4, 7, 9], [0, 4, 9], 90),
  template('m6', [0, 3, 7, 9], [0, 3, 9], 89),
  template('add9', [0, 2, 4, 7], [0, 2, 4], 80),
  template('madd9', [0, 2, 3, 7], [0, 2, 3], 79),
  template('dim7', [0, 3, 6, 9], [0, 3, 6, 9], 70),
  template('m7♭5', [0, 3, 6, 10], [0, 3, 6, 10], 69),
  template('dim', [0, 3, 6], [0, 3, 6], 60),
  template('aug', [0, 4, 8], [0, 4, 8], 59),
  template('sus4', [0, 5, 7], [0, 5, 7], 50),
  template('sus2', [0, 2, 7], [0, 2, 7], 49),
  template('', [0, 4, 7], [0, 4, 7], 40),
  template('m', [0, 3, 7], [0, 3, 7], 39),
  template('5', [0, 7], [0, 7], 20),
]

const PITCH_CLASS_NAMES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B']

interface Candidate {
  root: number
  template: ChordTemplate
  exact: boolean
  missing: number
}

function pitchClass(midi: number): number {
  return ((midi % 12) + 12) % 12
}

function matches(actual: Set<number>, root: number, chord: ChordTemplate): Candidate | null {
  const relative = new Set([...actual].map((pc) => pitchClass(pc - root)))
  const expected = new Set(chord.intervals)
  if (![...chord.required].every((interval) => relative.has(interval))) return null
  if ([...relative].some((interval) => !expected.has(interval))) return null

  const exact = relative.size === expected.size
  return {
    root,
    template: chord,
    exact,
    missing: expected.size - relative.size,
  }
}

function candidateScore(candidate: Candidate, bass: number): number {
  return (
    (candidate.exact ? 10_000 : 0) +
    candidate.template.priority * 10 -
    candidate.missing +
    (candidate.root === bass ? 100 : 0)
  )
}

function normalizeTonalSymbol(symbol: string): string {
  // Tonal uses M/CMadd9 for some major spellings; GarageBand-style symbols
  // conventionally use the clearer maj7/maj9 form and no suffix for a triad.
  return symbol
    .replace(/^([A-G](?:b|#)?)M(?=$|add)/, '$1')
    .replace(/^([A-G](?:b|#)?)M(?=\d)/, '$1maj')
    .replace(/^([A-G](?:b|#)?)Madd/, '$1add')
}

function tonalFallback(actual: Set<number>): string | null {
  const names = [...actual].sort((a, b) => a - b).map((pc) => PITCH_CLASS_NAMES[pc])
  const detected = Chord.detect(names)[0]
  return detected ? normalizeTonalSymbol(detected) : null
}

/**
 * Return a concise GarageBand-like chord symbol for a group of MIDI notes.
 * Inversions retain a slash bass (for example `Cmaj7/E`); duplicated octaves
 * are ignored. Returns null when the notes do not make a recognizable chord.
 */
export function nameChord(midis: readonly number[]): string | null {
  if (!midis.length) return null
  const actual = new Set(midis.map(pitchClass))
  if (actual.size === 1) return PITCH_CLASS_NAMES[[...actual][0]]

  const bass = pitchClass(Math.min(...midis))
  const candidates: Candidate[] = []
  for (let root = 0; root < 12; root++) {
    for (const chord of TEMPLATES) {
      const candidate = matches(actual, root, chord)
      if (candidate) candidates.push(candidate)
    }
  }

  candidates.sort((a, b) => candidateScore(b, bass) - candidateScore(a, bass))
  const best = candidates[0]
  if (best) {
    const rootName = PITCH_CLASS_NAMES[best.root]
    const bassSuffix = best.root === bass ? '' : `/${PITCH_CLASS_NAMES[bass]}`
    return `${rootName}${best.template.suffix}${bassSuffix}`
  }

  // Keep useful names for altered chords outside the GarageBand template
  // combinations rather than falling back to a list of individual notes.
  return tonalFallback(actual)
}
