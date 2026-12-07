import type { Tone } from '../../lib/data/theoryLessons/types'

/** Pale fill with a dark edge, so dark text stays readable on every tone. */
export const TONES: Record<Tone | 0, { fill: string; edge: string }> = {
  0: { fill: '#f1f5f9', edge: '#94a3b8' },
  1: { fill: '#dbeafe', edge: '#2563eb' },
  2: { fill: '#fef3c7', edge: '#d97706' },
  3: { fill: '#dcfce7', edge: '#16a34a' },
}
