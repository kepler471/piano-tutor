// Must stay first: VexFlow registers its fonts when it is imported.
import 'vexflow'

/**
 * VexFlow measures note heads with its music font. Drawn before the font has
 * loaded, stems and note heads come apart, so score components read
 * `musicFont.ready` in their drawing effect to draw again once it has.
 * Asks for the font by name: `document.fonts.ready` can resolve too early.
 */
let ready = $state(false)
if (typeof document !== 'undefined' && document.fonts) {
  document.fonts.load('30px Bravura').then(
    () => (ready = true),
    (err) => console.error('Music font failed to load', err),
  )
}

export const musicFont = {
  get ready() {
    return ready
  },
}
