import { describe, expect, it } from 'vitest'
import {
  BASE_C_MIDI,
  CONTROL_KEYS,
  DEFAULT_OCTAVE_OFFSET,
  NOTE_OFFSETS,
  clampOctave,
  clampVelocity,
  noteMidiForKey,
} from '../lib/input/keyboardMap'
import { chooseSource } from '../lib/input/routing'

describe('GarageBand Musical Typing map', () => {
  it('maps the white-key middle row from C through F', () => {
    // A S D F G H J K L ; ' → C D E F G A B C' D' E' F'
    expect(NOTE_OFFSETS['a']).toBe(0)
    expect(NOTE_OFFSETS['s']).toBe(2)
    expect(NOTE_OFFSETS['d']).toBe(4)
    expect(NOTE_OFFSETS['f']).toBe(5)
    expect(NOTE_OFFSETS['g']).toBe(7)
    expect(NOTE_OFFSETS['h']).toBe(9)
    expect(NOTE_OFFSETS['j']).toBe(11)
    expect(NOTE_OFFSETS['k']).toBe(12)
    expect(NOTE_OFFSETS['l']).toBe(14)
    expect(NOTE_OFFSETS[';']).toBe(16)
    expect(NOTE_OFFSETS["'"]).toBe(17)
  })

  it('maps black-key sharps on W E T Y U O P', () => {
    expect(NOTE_OFFSETS['w']).toBe(1)
    expect(NOTE_OFFSETS['e']).toBe(3)
    expect(NOTE_OFFSETS['t']).toBe(6)
    expect(NOTE_OFFSETS['y']).toBe(8)
    expect(NOTE_OFFSETS['u']).toBe(10)
    expect(NOTE_OFFSETS['o']).toBe(13)
    expect(NOTE_OFFSETS['p']).toBe(15)
  })

  it('defaults to C4 for the A key (octave offset 1)', () => {
    expect(noteMidiForKey('a', DEFAULT_OCTAVE_OFFSET)).toBe(BASE_C_MIDI + 12) // 60
    expect(noteMidiForKey('a', 0)).toBe(48) // C3
    expect(noteMidiForKey('k', DEFAULT_OCTAVE_OFFSET)).toBe(72) // C5
  })

  it('returns null for unmapped keys and out-of-range notes', () => {
    expect(noteMidiForKey('q', 0)).toBeNull()
    expect(noteMidiForKey('r', 0)).toBeNull()
    expect(noteMidiForKey('a', -3)).toBeNull() // below A0
    expect(noteMidiForKey("'", 5)).toBeNull() // above C8
  })

  it('exposes Z/X octave, C/V velocity, Tab sustain', () => {
    expect(CONTROL_KEYS['z']).toBe('octave-down')
    expect(CONTROL_KEYS['x']).toBe('octave-up')
    expect(CONTROL_KEYS['c']).toBe('velocity-down')
    expect(CONTROL_KEYS['v']).toBe('velocity-up')
    expect(CONTROL_KEYS['tab']).toBe('sustain')
  })

  it('clamps octave and velocity', () => {
    expect(clampOctave(-99)).toBe(-2)
    expect(clampOctave(99)).toBe(4)
    expect(clampVelocity(0)).toBe(16)
    expect(clampVelocity(200)).toBe(127)
  })
})

describe('keyboard vs mic routing', () => {
  it('prefers computer keyboard over mic when enabled', () => {
    expect(chooseSource(false, 'mono', true, true)).toBe('midi')
    expect(chooseSource(false, 'poly', true, true)).toBe('midi')
  })

  it('still prefers a real MIDI device when both are available', () => {
    expect(chooseSource(true, 'mono', true, true)).toBe('midi')
  })

  it('falls back to mic when keyboard is not requested', () => {
    expect(chooseSource(false, 'mono', true, false)).toBe('mic-mono')
    expect(chooseSource(false, 'poly', true, false)).toBe('mic-fused')
  })
})
