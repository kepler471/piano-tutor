/**
 * Every screen in the app, in navigation-bar order. App.svelte builds the nav
 * from this list and must supply a component for each route (type-checked), so
 * a screen cannot exist without being listed here.
 *
 * src/tests/guide.test.ts fails when a screen is not reachable from the
 * learning path. Set `inGuide: false` only for screens that aren't something
 * to learn or use at a particular stage.
 */

interface ScreenInfo {
  route: string
  label: string
  inGuide?: false
}

export const SCREENS = [
  { route: '/', label: 'Home', inGuide: false },
  { route: '/path', label: 'Learning Path', inGuide: false },
  { route: '/guide', label: 'Guide', inGuide: false },
  { route: '/theory', label: 'Theory', inGuide: false },
  { route: '/chord-path', label: 'Chord Path' },
  { route: '/scales', label: 'Scales' },
  { route: '/chords', label: 'Chords' },
  { route: '/circle', label: 'Circle of 5ths' },
  { route: '/practice', label: 'Practice' },
  { route: '/quizzes', label: 'Quizzes' },
  { route: '/rhythm', label: 'Rhythm' },
  { route: '/songs', label: 'Songs' },
  { route: '/play', label: 'Free Play' },
  { route: '/tuner', label: 'Note Detector' },
  { route: '/settings', label: '⚙︎' },
] as const satisfies readonly ScreenInfo[]

export type ScreenRoute = (typeof SCREENS)[number]['route']

/** The screen a path opens ('/ear' is an alias), or undefined if there is none. */
export function screenRoute(path: string): ScreenRoute | undefined {
  const target = path === '/ear' ? '/quizzes' : path
  return SCREENS.find((s) => s.route === target)?.route
}
