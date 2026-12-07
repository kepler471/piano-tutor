/**
 * Legato playing overlaps two notes for a moment, and the mono detector can
 * read that mixture as a third pitch just before the real one. Grading it
 * would mark good legato as a wrong note. So an unexpected mic note is held
 * briefly and dropped if the expected note follows at once; a real slip takes
 * a player longer than this to correct. Pure: the caller supplies the clock.
 */
export const GHOST_HOLD_MS = 150

export class GhostGate {
  private held: { midi: number; tMs: number }[] = []

  /**
   * @param recognised the matcher would accept this note right now
   * @returns when the key was struck, if the note should be graded now: a
   *   ghost is the first sound of the new note, so its time is the true onset.
   *   null while the note is held.
   */
  offer(midi: number, tMs: number, recognised: boolean): number | null {
    if (recognised) {
      const struckMs = this.held[0]?.tMs ?? tMs
      this.held = []
      return struckMs
    }
    this.held.push({ midi, tMs })
    return null
  }

  /** Held notes that outlived the window: genuine wrong notes, grade them now. */
  expire(nowMs: number): number[] {
    const due = this.held.filter((h) => nowMs - h.tMs >= GHOST_HOLD_MS)
    this.held = this.held.filter((h) => nowMs - h.tMs < GHOST_HOLD_MS)
    return due.map((h) => h.midi)
  }

  reset(): void {
    this.held = []
  }
}
