import { describe, expect, it } from 'vitest'
import { nameChord } from '../lib/theory/chordNaming'

describe('nameChord', () => {
  it('names basic triads and suspensions', () => {
    expect(nameChord([60, 64, 67])).toBe('C')
    expect(nameChord([60, 63, 67])).toBe('Cm')
    expect(nameChord([60, 65, 67])).toBe('Csus4')
    expect(nameChord([60, 62, 67])).toBe('Csus2')
    expect(nameChord([60, 67])).toBe('C5')
  })

  it('names dominant, minor, and major-seventh variants', () => {
    expect(nameChord([60, 64, 67, 70])).toBe('C7')
    expect(nameChord([60, 64, 67, 71])).toBe('Cmaj7')
    expect(nameChord([60, 63, 67, 70])).toBe('Cm7')
    expect(nameChord([60, 63, 67, 71])).toBe('CmMaj7')
  })

  it('names ninth, eleventh, and thirteenth chords', () => {
    expect(nameChord([60, 64, 67, 71, 74])).toBe('Cmaj9')
    expect(nameChord([60, 64, 67, 70, 74])).toBe('C9')
    expect(nameChord([60, 64, 67, 70, 74, 77])).toBe('C11')
    expect(nameChord([60, 64, 67, 71, 74, 77])).toBe('Cmaj11')
    expect(nameChord([60, 64, 67, 70, 74, 81])).toBe('C13')
    expect(nameChord([60, 64, 67, 71, 74, 81])).toBe('Cmaj13')
  })

  it('allows the fifth to be omitted from extended voicings', () => {
    expect(nameChord([60, 64, 70, 74])).toBe('C9')
    expect(nameChord([60, 64, 70, 74, 77])).toBe('C11')
    expect(nameChord([60, 64, 70, 81])).toBe('C13')
  })

  it('uses slash notation for inversions', () => {
    expect(nameChord([64, 67, 72])).toBe('C/E')
    expect(nameChord([70, 72, 76, 79])).toBe('C7/Bb')
  })

  it('returns a note name for a single pitch and null for no pitches', () => {
    expect(nameChord([60])).toBe('C')
    expect(nameChord([])).toBeNull()
  })
})
