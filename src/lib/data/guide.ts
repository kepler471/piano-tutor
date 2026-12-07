import type { SightLevel } from '../sightread/generator'
import type { ChordQualityId, ScaleTypeId } from '../theory/types'
import type { QuizModeId } from '../quiz/modes'
import { buildHash } from '../routing'
import { GUIDE_MORE } from './guideMore'
import * as lessons from './theoryLessons'
import type { TheoryLesson } from './theoryLessons/types'

/**
 * The learning guide: a staged map from first notes to early intermediate
 * (~ABRSM Grade 3–4), organizing the app's lessons, songs and quizzes into a
 * path and pointing to the outside learning that should supplement it.
 *
 * Deliberately static — the guide never tracks progress. "moveOnWhen" is
 * self-assessment prose, not checkboxes. Every link is validated against the
 * real lesson/song/quiz registries by src/tests/guide.test.ts, which also
 * checks the reverse: everything in the app has a place in some stage. The
 * learning path (learningPath.ts) turns these stages into suggestions.
 */

export type GuideLink =
  | { kind: 'lesson'; lessonId: string; label: string }
  | { kind: 'song'; songId: string; label: string }
  | { kind: 'quiz'; mode: QuizModeId; level: number; label: string }
  | { kind: 'rhythm'; level: 1 | 2 | 3 | 4 | 5; label: string }
  | { kind: 'sight'; level: SightLevel; label: string }
  | { kind: 'scale'; root: string; type: ScaleTypeId; label: string }
  | { kind: 'chord'; root: string; quality: ChordQualityId; label: string }
  | { kind: 'route'; route: string; label: string }

export interface ExternalResource {
  title: string
  url: string
  note: string
}

export interface TheorySection {
  title: string
  /** The whole explanation, or a summary when there is a full lesson. */
  body: string
  links: GuideLink[]
  lesson?: TheoryLesson
}

/**
 * Learning-path id of a theory section. Persisted in saved progress, so
 * renaming a section title loses what the player did with it.
 */
export function theoryItemId(owner: string, title: string): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  return `theory:${owner}:${slug}`
}

/** Where a full lesson is read. */
export const theoryLessonLink = (owner: string, section: TheorySection): GuideLink => ({
  kind: 'route',
  route: `/path?read=${encodeURIComponent(theoryItemId(owner, section.title))}`,
  label: `Open the full lesson (about ${section.lesson?.minutes ?? 5} min)`,
})

export interface GuideLinkGroup {
  label: string
  links: GuideLink[]
}

export interface GuideStage {
  id: string
  title: string
  gradeEquivalent: string
  overview: string
  goals: string[]
  technique: GuideLink[]
  repertoire: GuideLink[]
  /** Chord Path drills that fit this stage (units in order). */
  chords: GuideLink[]
  ear: GuideLink[]
  rhythm: GuideLink[]
  sight: GuideLink[]
  theory: TheorySection[]
  /** Everything else the app offers at this level (see guideMore.ts). */
  more: GuideLinkGroup[]
  weeklyPlan: { totalMinutes: number; items: string[] }
  resources: ExternalResource[]
  moveOnWhen: string[]
}

/** Curricula and lists that link out to material and want a breadcrumb back. */
export type GuideSource = 'guide' | 'chord-path' | 'path' | 'theory'

/**
 * Hash href for a guide link, e.g. '#/practice?lesson=scale-C-major&from=guide'.
 * Every link carries a from= param so target screens can offer a way back.
 */
export function guideHref(link: GuideLink, source: GuideSource = 'guide'): string {
  const from = { from: source }
  switch (link.kind) {
    case 'lesson':
      return '#' + buildHash('/practice', { lesson: link.lessonId, ...from })
    case 'song':
      return '#' + buildHash('/songs', { song: link.songId, ...from })
    case 'quiz':
      return '#' + buildHash('/quizzes', { mode: link.mode, level: String(link.level), ...from })
    case 'rhythm':
      return '#' + buildHash('/rhythm', { level: String(link.level), ...from })
    case 'sight':
      return '#' + buildHash('/practice', { sight: String(link.level), ...from })
    case 'scale':
      return '#' + buildHash('/scales', { root: link.root, type: link.type, ...from })
    case 'chord':
      return '#' + buildHash('/chords', { root: link.root, quality: link.quality, ...from })
    case 'route':
      return '#' + buildHash(...splitRoute(link.route, source))
  }
}

/** '/quizzes?mode=echo' → ['/quizzes', {mode: 'echo', from: 'guide'}] */
function splitRoute(route: string, source: GuideSource): [string, Record<string, string>] {
  const qIndex = route.indexOf('?')
  const path = qIndex === -1 ? route : route.slice(0, qIndex)
  const params: Record<string, string> = { from: source }
  if (qIndex !== -1) {
    for (const pair of route.slice(qIndex + 1).split('&')) {
      const [k, v = ''] = pair.split('=')
      if (k) params[decodeURIComponent(k)] = decodeURIComponent(v)
    }
  }
  return [path, params]
}

/**
 * Where each practice method is introduced in the guide — the Practice screen
 * renders these as "Guide →" chips. Stage ids are integrity-tested against
 * GUIDE_STAGES (and method names against the lesson registry) in guide.test.ts.
 */
export const METHOD_GUIDE_STAGE: Record<string, string> = {
  'Five-finger positions': 'stage-1',
  Hanon: 'stage-1',
  'Sight-reading': 'stage-1',
  'Scale routine': 'stage-2',
  Arpeggios: 'stage-2',
  'Cadence drills': 'stage-2',
  'Broken chords': 'stage-3',
  'Chromatic scale': 'stage-4',
  'Contrary motion': 'stage-4',
  'Jazz & blues': 'stage-5',
}

const lesson = (lessonId: string, label: string): GuideLink => ({ kind: 'lesson', lessonId, label })
const song = (songId: string, label: string): GuideLink => ({ kind: 'song', songId, label })
const quiz = (mode: QuizModeId, level: number, label: string): GuideLink => ({ kind: 'quiz', mode, level, label })
const rhythm = (level: 1 | 2 | 3 | 4 | 5, label: string): GuideLink => ({ kind: 'rhythm', level, label })
const sight = (level: SightLevel, label: string): GuideLink => ({ kind: 'sight', level, label })

// Resources that recur across stages.
const FABER_1: ExternalResource = {
  title: 'Faber — Adult Piano Adventures Book 1',
  url: 'https://pianoadventures.com/products/adult-piano-adventures-all-in-one-course-book-1/',
  note: 'The best-structured adult method book. Work through it alongside this app — it teaches reading and musicality the app can only drill.',
}
const FABER_2: ExternalResource = {
  title: 'Faber — Adult Piano Adventures Book 2',
  url: 'https://pianoadventures.com/products/adult-piano-adventures-all-in-one-course-book-2/',
  note: 'Continues where Book 1 ends — roughly the Grade 1–2 span of this guide.',
}
const ALFRED_ADULT: ExternalResource = {
  title: "Alfred's Basic Adult All-in-One Course",
  url: 'https://www.alfred.com/alfreds-basic-adult-all-in-one-course-book-1/p/00-5753/',
  note: 'The main alternative to Faber; pick one method book and stick with it.',
}
const BILL_HILTON: ExternalResource = {
  title: 'Bill Hilton (YouTube)',
  url: 'https://www.youtube.com/@BillHilton',
  note: 'Calm, practical piano tutorials — excellent on technique, practice habits and beginner theory.',
}
const PIANO_TV: ExternalResource = {
  title: 'PianoTV (YouTube)',
  url: 'https://www.youtube.com/@PianoTV',
  note: 'Graded repertoire suggestions, theory and practice advice organized by RCM/ABRSM level.',
}
const JOSH_WRIGHT: ExternalResource = {
  title: 'Josh Wright (YouTube)',
  url: 'https://www.youtube.com/@joshwrightpiano',
  note: 'Concert pianist; deep dives on technique problems once you have the basics.',
}
const ABRSM_SYLLABUS: ExternalResource = {
  title: 'ABRSM Piano syllabus',
  url: 'https://www.abrsm.org/en-gb/our-exams/piano-exams',
  note: 'The graded exam repertoire lists this guide is aligned to — browse pieces at your stage even if you never sit an exam.',
}
const RCM_SYLLABUS: ExternalResource = {
  title: 'RCM Piano syllabus',
  url: 'https://www.rcmusic.com/en/learning/academic-programs/certificate-program/piano',
  note: 'The North American equivalent of ABRSM; its repertoire lists are a goldmine of level-appropriate pieces.',
}
const IMSLP: ExternalResource = {
  title: 'IMSLP (Petrucci Music Library)',
  url: 'https://imslp.org',
  note: 'Free public-domain sheet music — every classical piece in this app and thousands more.',
}
const MUSESCORE: ExternalResource = {
  title: 'MuseScore',
  url: 'https://musescore.com',
  note: 'Community sheet music; export MusicXML and import it into the Songs screen to practice with feedback.',
}
const R_PIANOLEARNING: ExternalResource = {
  title: 'r/pianolearning',
  url: 'https://www.reddit.com/r/pianolearning/',
  note: 'Friendly community for feedback, practice questions and motivation.',
}
const PIANOFS_SCALE_ORDER: ExternalResource = {
  title: 'pianofs — The Best Scales to Learn First on Piano',
  url: 'https://pianofs.com/the-best-scales-to-learn-first-on-piano-a-helpful-guide/',
  note: 'The ordering this guide\'s scale path follows: which keys to learn first in each scale family, why, and how much drilling each family actually needs.',
}
const GET_A_TEACHER: ExternalResource = {
  title: 'Consider a human teacher',
  url: 'https://www.abrsm.org/en-gb/find-a-music-teacher',
  note: 'From this stage on, occasional lessons (even monthly) catch technique problems an app cannot hear — posture, tension, tone. Worth it if you can.',
}

export const GUIDE_STAGES: GuideStage[] = [
  {
    id: 'stage-1',
    title: 'Stage 1 — Foundations',
    gradeEquivalent: 'Before Grade 1',
    overview:
      'Get comfortable at the keyboard: find notes by name, play five-finger patterns with curved ' +
      'fingers and a relaxed hand, keep a steady pulse, and read your first notes on the staff. ' +
      'Everything else in this guide builds on these habits, so take your time here.',
    goals: [
      'Play five-finger positions in C, G and F with either hand, evenly and without looking at your hands for every note',
      'Name any white key instantly; find sharps and flats from it',
      'Clap and tap steady quarter and half notes with the metronome',
      'Recognize the treble and bass staff and read notes in the C five-finger range',
      'Hear the difference between two notes moving up and moving down',
    ],
    technique: [
      lesson('five-finger-C', 'Five-finger position in C'),
      lesson('five-finger-G', 'Five-finger position in G'),
      lesson('five-finger-F', 'Five-finger position in F'),
      lesson('hanon-1', 'Hanon No. 1 — first finger exercise'),
    ],
    repertoire: [
      song('twinkle-twinkle', 'Twinkle, Twinkle, Little Star'),
      song('mary-had-a-little-lamb', 'Mary Had a Little Lamb'),
      song('ode-to-joy', 'Ode to Joy (Beethoven)'),
    ],
    chords: [],
    ear: [quiz('intervals', 1, 'Intervals — level 1 (up, down, or the same?)')],
    rhythm: [rhythm(1, 'Rhythm — level 1 (quarters, halves, whole notes)')],
    sight: [sight(1, 'Sight-reading — level 1 (C position, one note at a time)')],
    theory: [
      {
        title: 'The staff, the clefs, and note names',
        body:
          'Music is written on a five-line staff. The treble clef (𝄞) marks the staff your right hand ' +
          'usually reads; the bass clef (𝄢) the left. Middle C sits between them on its own small ledger ' +
          'line. Notes climb line-space-line-space; every eighth note the letter names repeat. Learn a ' +
          'few anchor notes (middle C, treble G, bass F) and count neighbours from them rather than ' +
          'memorizing every line at once.',
        links: [
          quiz('note-naming', 1, 'Quiz: name the note on the staff'),
          quiz('staff-flash', 1, 'Quiz: staff flash — name notes against the clock'),
          { kind: 'route', route: '/tuner', label: 'Note Detector — play a key, see its name and notation' },
          sight(1, 'Practice reading single notes in C position'),
        ],
      },
      {
        title: 'Counting time',
        body:
          'Rhythm is arithmetic you can feel: a whole note lasts four beats, a half note two, a ' +
          'quarter one. The time signature tells you how many beats fill a bar. Count out loud — ' +
          '"1, 2, 3, 4" — while you play; the notes that feel long are the ones you are counting ' +
          'through. The metronome is not a critic, it is a dance partner: put it on 60 and land ' +
          'your quarters exactly with the clicks.',
        links: [
          rhythm(1, 'Tap level-1 rhythms against the metronome'),
          quiz('rhythm-dictation', 1, 'Quiz: hear a rhythm, pick its notation'),
        ],
      },
      lessons.HALF_STEPS,
      lessons.TOUCH,
    ],
    more: GUIDE_MORE['stage-1'],
    weeklyPlan: {
      totalMinutes: 20,
      items: [
        '5 min — five-finger positions (rotate C, G, F; hands separately)',
        '5 min — Hanon No. 1, slowly, watching for tension',
        '5 min — one song, small sections at a time',
        '3 min — rhythm level 1 with the metronome',
        '2 min — interval quiz level 1',
      ],
    },
    resources: [
      FABER_1,
      ALFRED_ADULT,
      BILL_HILTON,
      {
        title: 'musictheory.net — The Staff, Clefs, and Ledger Lines',
        url: 'https://www.musictheory.net/lessons',
        note: 'Free interactive theory lessons; the first few cover exactly this stage.',
      },
    ],
    moveOnWhen: [
      'You can play all three five-finger positions evenly at 70 bpm without watching your hands',
      'You can play Ode to Joy through without stopping',
      'You can read any note in the C five-finger range within a couple of seconds',
    ],
  },
  {
    id: 'stage-2',
    title: 'Stage 2 — First scales and full pieces',
    gradeEquivalent: '≈ ABRSM Grade 1',
    overview:
      'Thumb-under scales, your first arpeggios, and playing hands together. The pieces get longer and ' +
      'use both hands at once — the big skill of this stage is keeping going: steady tempo, eyes ahead, ' +
      'no stopping to fix mistakes.',
    goals: [
      'Play C, G, D and F major scales one octave, hands separately then together',
      'Play root-position arpeggios in C, G and F',
      'Play I–IV–V–I cadences in C — your first chords',
      'Play a complete piece hands together at a steady tempo',
      'Name major 2nds, 3rds, 5ths and octaves by ear',
    ],
    technique: [
      lesson('scale-C-major', 'C major scale (1 & 2 octaves, hands together)'),
      lesson('scale-G-major', 'G major scale'),
      lesson('scale-D-major', 'D major scale'),
      lesson('scale-F-major', 'F major scale'),
      lesson('arpeggio-C-major', 'C major arpeggio'),
      lesson('arpeggio-G-major', 'G major arpeggio'),
      lesson('arpeggio-F-major', 'F major arpeggio'),
      lesson('cadence-C', 'I–IV–V–I cadence in C'),
    ],
    repertoire: [
      song('jingle-bells', 'Jingle Bells'),
      song('when-the-saints', 'When the Saints Go Marching In'),
      song('minuet-in-g', 'Minuet in G (Petzold) — stretch piece'),
    ],
    chords: [
      lesson('triad-blocks-majors', 'Major triads — C, F and G'),
      lesson('triad-blocks-minors', 'Minor triads — Am, Dm and Em'),
    ],
    ear: [
      quiz('intervals', 2, 'Intervals — level 2'),
      quiz('chords', 1, 'Chord qualities — level 1 (major vs minor)'),
      quiz('echo', 1, 'Play it back — level 1'),
    ],
    rhythm: [rhythm(2, 'Rhythm — level 2 (eighth notes, rests, off-beats)')],
    sight: [sight(2, 'Sight-reading — level 2 (G, D and F positions, skips)')],
    theory: [
      lessons.MAJOR_SCALE,
      {
        title: 'Key signatures: your first sharps and flats',
        body:
          'A key signature at the start of each line tells you which notes are always sharp or flat. ' +
          'G major has one sharp (F♯); F major one flat (B♭); D major two sharps (F♯, C♯). Rather than ' +
          'reading each accidental, think "I am in G, so every F is sharp". Scales make key signatures ' +
          'physical: your fingers learn where the black keys live in each key. Learn them in this ' +
          'order: C first (all white keys), then one sharp at a time around the circle of fifths — ' +
          'G, D, A and E even share C major\'s finger numbers, so they come as a family. Flat keys ' +
          'and black-key scales can wait until a piece needs them. The sharps themselves always ' +
          'arrive in a fixed order (F, C, G, D, A, E, B), so a signature is really just a count: the ' +
          'last sharp sits one semitone below the key name, and for flats (the mirror order B, E, A, ' +
          'D, G, C, F) the second-to-last flat names the key.',
        links: [
          quiz('key-signature', 1, 'Quiz: read the key signature'),
          { kind: 'scale', root: 'G', type: 'major', label: 'G major in the scale library' },
          { kind: 'scale', root: 'F', type: 'major', label: 'F major in the scale library' },
          { kind: 'route', route: '/circle', label: 'See it on the circle of fifths' },
        ],
      },
      {
        title: 'Intervals: the distance between notes',
        body:
          'An interval is the distance between two notes, counted in letter names: C to E is a 3rd, ' +
          'C to G a 5th. Reading by interval ("up a 3rd") is faster than naming every note, and hearing ' +
          'intervals is how melodies become predictable. The interval quiz trains your ear; sight-reading ' +
          'trains your eye to see the same distances on the staff.',
        links: [
          quiz('intervals', 2, 'Interval ear quiz'),
          quiz('interval-staff', 1, 'Quiz: intervals on the staff'),
          sight(2, 'Read by interval in sight-reading'),
        ],
      },
      lessons.EIGHTHS,
      lessons.TEMPO_ROADMAP,
      lessons.SLURS,
    ],
    more: GUIDE_MORE['stage-2'],
    weeklyPlan: {
      totalMinutes: 30,
      items: [
        '8 min — scales C/G/D/F (one key per day, hands separate then together); once three or four are secure, start A natural minor alongside them — don\'t wait to finish all twelve majors',
        '4 min — arpeggios and the C cadence',
        '10 min — your current piece, in sections, slow then at tempo',
        '4 min — sight-reading level 2 (one new melody a day)',
        '4 min — ear training (alternate intervals and chords)',
      ],
    },
    resources: [
      FABER_1,
      BILL_HILTON,
      PIANOFS_SCALE_ORDER,
      ABRSM_SYLLABUS,
      {
        title: 'ABRSM Grade 1 piano pieces (current list)',
        url: 'https://www.abrsm.org/en-gb/our-exams/piano-exams/piano-grade-1',
        note: 'Browse real Grade 1 pieces to supplement the app — most are on IMSLP or in the exam book.',
      },
      R_PIANOLEARNING,
    ],
    moveOnWhen: [
      'C, G, D and F major scales are secure hands together at 72 bpm',
      'You can play Jingle Bells or When the Saints start to finish, hands together, without stopping',
      'The I–IV–V–I cadence in C feels like one gesture per chord, not three separate notes',
    ],
  },
  {
    id: 'stage-3',
    title: 'Stage 3 — Minor keys and independence',
    gradeEquivalent: '≈ ABRSM Grade 2',
    overview:
      'Minor scales bring new colours — natural minor first (it is just the key signature), then ' +
      'harmonic minor with its raised 7th; broken chords and two-octave scales stretch your technique; ' +
      'and the repertoire starts demanding real independence between the hands — a melody that sings ' +
      'over an accompaniment that stays out of its way.',
    goals: [
      'Play A and C natural minor, then A, E and D harmonic minor scales, hands separately then together',
      'Play broken chords through all inversions in the common keys',
      'Play cadences in G and F as well as C',
      'Play pieces where the hands do genuinely different things',
      'Recognize major, minor, diminished and augmented chords by ear',
    ],
    technique: [
      lesson('scale-A-natural-minor', 'A natural minor scale'),
      lesson('scale-C-natural-minor', 'C natural minor scale — the flattened notes are the black keys'),
      lesson('scale-A-harmonic-minor', 'A harmonic minor scale'),
      lesson('scale-E-harmonic-minor', 'E harmonic minor scale'),
      lesson('scale-D-harmonic-minor', 'D harmonic minor scale'),
      lesson('broken-C-major', 'C major broken chords'),
      lesson('broken-A-minor', 'A minor broken chords'),
      lesson('broken-G-major', 'G major broken chords'),
      lesson('cadence-G', 'I–IV–V–I cadence in G'),
      lesson('cadence-F', 'I–IV–V–I cadence in F'),
    ],
    repertoire: [
      song('schumann-melodie', 'Melody, Op. 68 No. 1 (Schumann)'),
      song('burgmuller-la-candeur', 'La Candeur, Op. 100 No. 1 (Burgmüller)'),
      song('old-french-song', 'Old French Song (Tchaikovsky)'),
      song('st-james-infirmary', 'St. James Infirmary'),
      song('twelve-bar-blues-c', '12-Bar Blues in C'),
      song('fur-elise', 'Für Elise — theme (Beethoven)'),
      song('the-entertainer-easy', 'The Entertainer — easy arrangement (Joplin)'),
    ],
    chords: [
      lesson('triad-quality-contrast', 'Four triad qualities side by side'),
      lesson('inversion-ladder-C', 'Inversion ladder in C'),
      lesson('inversion-ladder-G', 'Inversion ladder in G'),
      lesson('inversion-ladder-F', 'Inversion ladder in F'),
      lesson('inversion-switch-C', 'Chord switching in C (slash chords)'),
      lesson('inversion-switch-G', 'Chord switching in G'),
      lesson('inversion-switch-F', 'Chord switching in F'),
      lesson('diatonic-triads-C', 'The seven chords of C major'),
    ],
    ear: [
      quiz('chords', 2, 'Chord qualities — level 2 (adds diminished & augmented)'),
      quiz('intervals', 3, 'Intervals — level 3'),
      quiz('echo', 2, 'Play it back — level 2'),
    ],
    rhythm: [
      rhythm(3, 'Rhythm — level 3 (dotted rhythms & syncopation)'),
      quiz('rhythm-dictation', 2, 'Rhythm dictation — hear it, pick the notation'),
    ],
    sight: [sight(3, 'Sight-reading — level 3 (bass clef, accidentals)')],
    theory: [
      lessons.INTERVALS,
      {
        title: 'Relative minors: two keys, one signature',
        body:
          'Every key signature serves two keys: a major and its relative minor, three semitones below ' +
          '(C major / A minor share no sharps or flats). That is also how to find any natural minor ' +
          'scale: play a major scale starting from its 6th note. Start with A minor (all white keys), ' +
          'then C minor — the three notes flattened from C major are all black keys, so they stand ' +
          'out under your fingers. Minor pieces usually raise the 7th note as an accidental in the ' +
          'score — that raised note is why the harmonic minor scale sounds the way it does, and why ' +
          'you practice it.',
        links: [
          { kind: 'scale', root: 'A', type: 'natural minor', label: 'A natural minor in the scale library' },
          { kind: 'scale', root: 'C', type: 'natural minor', label: 'C natural minor — spot the black keys' },
          { kind: 'scale', root: 'A', type: 'harmonic minor', label: 'A harmonic minor for comparison' },
        ],
      },
      {
        title: 'Primary chords: I, IV and V',
        body:
          'Almost every simple piece is built from three chords: the tonic (I), subdominant (IV) and ' +
          'dominant (V), built on the 1st, 4th and 5th notes of the key. The cadence drills teach your ' +
          'hands their shapes; the blues teaches you to hear them go by — a 12-bar blues is nothing but ' +
          'I, IV and V in a fixed order.',
        links: [
          lesson('cadence-G', 'Cadences in G'),
          quiz('chord-function', 1, 'Quiz: which chord is V?'),
          quiz('chord-spelling', 1, 'Quiz: spell the chord'),
          song('twelve-bar-blues-c', 'Hear I–IV–V in the 12-bar blues'),
          { kind: 'route', route: '/chord-path', label: 'Go deeper: the Chord Path course' },
        ],
      },
      lessons.DOTTED,
      lessons.PERIODS,
      lessons.PEDAL,
    ],
    more: GUIDE_MORE['stage-3'],
    weeklyPlan: {
      totalMinutes: 40,
      items: [
        '10 min — scales: rotate the natural and harmonic minors and keep two majors warm',
        '5 min — broken chords and cadences (one key per day)',
        '15 min — repertoire: one classical piece and one blues/jazz piece in parallel',
        '5 min — sight-reading level 3',
        '5 min — ear training (chords level 2 is the priority)',
      ],
    },
    resources: [
      FABER_2,
      PIANO_TV,
      ABRSM_SYLLABUS,
      IMSLP,
      R_PIANOLEARNING,
    ],
    moveOnWhen: [
      'Harmonic minor scales in A, E and D are secure hands together',
      'You can play Für Elise (theme) with the left hand quiet under the melody',
      'You can hear whether a chord is major, minor or diminished most of the time',
    ],
  },
  {
    id: 'stage-4',
    title: 'Stage 4 — Fluency in more keys',
    gradeEquivalent: '≈ ABRSM Grade 3',
    overview:
      'The technique net widens: more minor keys, two-octave playing as the norm, and repertoire with ' +
      'flowing sixteenth-note figuration and walking bass lines. Rhythm work reaches swing. This is ' +
      'where daily technique practice starts to pay off audibly in the pieces.',
    goals: [
      'Play major scales with black-key tonics (B♭, E♭, A major) and more minors',
      'Play the chromatic scale (from a few different starting notes — the fingering transfers instantly) and your first contrary-motion scales',
      'Play melodic minor — different notes up and down',
      'Play arpeggios from black-key roots (B♭, E♭ major)',
      'Keep a walking bass steady under right-hand chords',
      'Identify seventh chords by ear',
    ],
    technique: [
      lesson('scale-Bb-major', 'B♭ major scale'),
      lesson('scale-Eb-major', 'E♭ major scale'),
      lesson('scale-A-major', 'A major scale'),
      lesson('scale-B-harmonic-minor', 'B harmonic minor scale'),
      lesson('scale-A-melodic-minor', 'A melodic minor scale'),
      lesson('scale-D-melodic-minor', 'D melodic minor scale'),
      lesson('chromatic-C', 'Chromatic scale from C'),
      lesson('contrary-C-major', 'C major in contrary motion'),
      lesson('contrary-G-major', 'G major in contrary motion'),
      lesson('arpeggio-Bb-major', 'B♭ major arpeggio (black-key root)'),
      lesson('arpeggio-A-minor', 'A minor arpeggio'),
      lesson('arpeggio-D-minor', 'D minor arpeggio'),
    ],
    repertoire: [
      song('burgmuller-arabesque', 'Arabesque, Op. 100 No. 2 (Burgmüller)'),
      song('schumann-wild-rider', 'The Wild Horseman, Op. 68 No. 8 (Schumann)'),
      song('clementi-sonatina-1', 'Sonatina Op. 36 No. 1, 1st movement (Clementi)'),
      song('bach-prelude-c', 'Prelude in C (Bach, WTC I) — opening'),
      song('jazz-blues-walking-g', 'Jazz Blues in G with walking bass'),
    ],
    chords: [
      lesson('diatonic-triads-G', 'The seven chords of G major'),
      lesson('diatonic-triads-F', 'The seven chords of F major'),
      lesson('cadence-types-C', 'The four cadences in C'),
      lesson('cadence-types-G', 'The four cadences in G'),
      lesson('prog-pop-C', 'Pop progression in C'),
      lesson('prog-pop-G', 'Pop progression in G'),
      lesson('prog-pop-F', 'Pop progression in F'),
      lesson('prog-50s-C', '50s progression in C'),
      lesson('prog-50s-G', '50s progression in G'),
      lesson('prog-blues-triads-C', '12-bar blues with triads'),
      lesson('sevenths-blocks-C', 'The four sevenths as blocks'),
    ],
    ear: [
      quiz('chords', 3, 'Chord qualities — level 3 (adds 7th chords)'),
      quiz('intervals', 4, 'Intervals — level 4 (all twelve)'),
      quiz('cadence', 1, 'Cadences — perfect or plagal?'),
      quiz('echo', 3, 'Play it back — level 3'),
    ],
    rhythm: [rhythm(4, 'Rhythm — level 4 (swing, Charleston, comping)')],
    sight: [sight(4, 'Sight-reading — level 4 (eighths & dotted rhythms)')],
    theory: [
      {
        title: 'Seventh chords',
        body:
          'Add one more third on top of a triad and you get a seventh chord — the sound of jazz and of ' +
          'every dominant that pulls home to its tonic. The dominant 7th is the workhorse: its tritone ' +
          '(the 3rd against the 7th) is what makes V7 lean so strongly onto I.',
        links: [
          { kind: 'chord', root: 'G', quality: 'dominant 7th', label: 'G7 in the chord library' },
          quiz('chords', 3, 'Hear 7th chords in the ear quiz'),
          quiz('chord-spelling', 3, 'Quiz: spell the 7th chords'),
          { kind: 'route', route: '/chord-path?unit=unit-6', label: 'Chord Path unit 6 — sevenths in depth' },
        ],
      },
      {
        title: 'The circle of fifths',
        body:
          'The circle of fifths orders all twelve keys by how many sharps or flats they carry: each ' +
          'clockwise step goes up a fifth and adds exactly one sharp (in the fixed order F, C, G, D, A, ' +
          'E, B), each anticlockwise step adds one flat (the mirror order). The inner ring holds each ' +
          'key\'s relative minor — same signature, tonic three semitones down. Neighbouring keys share ' +
          'six of their seven notes, which is why music modulates to them so smoothly. At six o\'clock ' +
          'the two sides meet: F♯ major and G♭ major are enharmonic spellings of the same keys. ' +
          'Practice scales in circle order (C, G, D, A… / C, F, B♭, E♭…) and the geography becomes ' +
          'second nature.',
        links: [
          { kind: 'route', route: '/circle', label: 'Explore the interactive circle' },
          quiz('circle-of-fifths', 1, 'Quiz: navigate the circle'),
          quiz('key-signature', 3, 'Quiz: key signatures around the circle'),
        ],
      },
      {
        title: 'Three flavours of minor',
        body:
          'Minor is not one scale but a family. Natural minor is what the key signature gives ' +
          'you; harmonic minor raises the 7th so the dominant chord can pull home; melodic minor ' +
          'also raises the 6th on the way up so the line climbs smoothly, then relaxes back to ' +
          'natural on the way down. Composers mix all three freely inside a single minor-key ' +
          'piece — that is why minor pieces are speckled with accidentals. Learn harmonic and ' +
          'melodic minor side by side, starting in C or A where the altered notes are easiest to see.',
        links: [
          lesson('scale-A-melodic-minor', 'A melodic minor — hear both directions'),
          { kind: 'scale', root: 'A', type: 'harmonic minor', label: 'Compare in the scale library' },
        ],
      },
      {
        title: 'Pentatonic: five notes that always work',
        body:
          'Drop the 4th and 7th from a major scale and you get the major pentatonic; drop the 2nd ' +
          'and 6th from natural minor and you get the minor pentatonic. With no semitones left, ' +
          'nothing clashes — which is why these five-note scales power folk, pop, rock and blues. ' +
          'Begin with C and A in both versions, and practice them differently from your majors and ' +
          'minors: learn what the notes are and improvise with them rather than drilling up and down.',
        links: [
          { kind: 'scale', root: 'C', type: 'major pentatonic', label: 'C major pentatonic in the scale library' },
          { kind: 'scale', root: 'A', type: 'minor pentatonic', label: 'A minor pentatonic in the scale library' },
        ],
      },
      lessons.SIX_EIGHT,
      lessons.NON_CHORD_TONES,
      lessons.TEXTURE,
      lessons.BINARY_TERNARY,
    ],
    more: GUIDE_MORE['stage-4'],
    weeklyPlan: {
      totalMinutes: 45,
      items: [
        '12 min — scales & arpeggios in circle-of-fifths order, two octaves hands together',
        '18 min — repertoire: Bach prelude in sections; jazz blues at a slow, dead-steady tempo',
        '5 min — rhythm level 4 (swing feels strange until suddenly it does not)',
        '5 min — sight-reading level 4',
        '5 min — ear training level 3+',
      ],
    },
    resources: [
      GET_A_TEACHER,
      PIANO_TV,
      JOSH_WRIGHT,
      ABRSM_SYLLABUS,
      RCM_SYLLABUS,
      IMSLP,
      {
        title: 'Piano scales poster (gemb0y/piano-scales)',
        url: 'https://github.com/gemb0y/piano-scales',
        note: 'A beautifully drawn circle-of-fifths poster with every major and minor scale — free to view and print for yourself (CC BY-NC-ND: no modified redistribution).',
      },
    ],
    moveOnWhen: [
      'Two-octave hands-together scales feel like the normal way to play a scale',
      'The Bach prelude flows without accents inside the figuration',
      'You can hold the walking bass steady while the right hand comps off the beat',
    ],
  },
  {
    id: 'stage-5',
    title: 'Stage 5 — Early intermediate',
    gradeEquivalent: '≈ ABRSM Grade 4',
    overview:
      'All keys are now in play, jazz harmony enters properly with the ii–V–I, and the repertoire is ' +
      'real intermediate music: Canon in D, a Chopin prelude, stride patterns. From here the path is ' +
      'less about new mechanics and more about sound: voicing, phrasing, and control — which is exactly ' +
      'where a human teacher matters most.',
    goals: [
      'Play every major scale and most harmonic minors, two octaves hands together',
      'Play ii–V–I progressions with guide tones in several keys',
      'Play the blues scale and improvise simple phrases over a 12-bar form',
      'Learn a piece of several pages and keep it in your fingers over weeks',
      'Recognize all common chord qualities and wide intervals by ear',
    ],
    technique: [
      lesson('scale-B-major', 'B major scale'),
      lesson('scale-F#-major', 'F♯ major scale'),
      lesson('scale-Db-major', 'D♭ major scale'),
      lesson('scale-C#-harmonic-minor', 'C♯ harmonic minor scale'),
      lesson('scale-E-melodic-minor', 'E melodic minor scale'),
      lesson('chromatic-A', 'Chromatic scale from A'),
      lesson('contrary-E-major', 'E major in contrary motion'),
      lesson('arpeggio-Db-major', 'D♭ major arpeggio'),
      lesson('arpeggio-F#-minor', 'F♯ minor arpeggio'),
      lesson('jazz-251-C', 'ii–V–I in C with guide tones'),
      lesson('jazz-251-F', 'ii–V–I in F'),
      lesson('jazz-blues-scale-C', 'C blues scale'),
      lesson('jazz-blues-scale-A', 'A blues scale'),
      lesson('jazz-blues-comp-C', '12-bar blues comping in C'),
    ],
    repertoire: [
      song('gymnopedie-1', 'Gymnopédie No. 1 (Satie)'),
      song('burgmuller-ballade', 'Ballade, Op. 100 No. 15 (Burgmüller)'),
      song('canon-in-d', 'Canon in D (Pachelbel)'),
      song('ii-v-i-etude', 'ii–V–I Étude (swing)'),
      song('maple-leaf-rag', 'Maple Leaf Rag — A strain (Joplin)'),
      song('chopin-prelude-e-minor', 'Prelude in E minor, Op. 28 No. 4 (Chopin)'),
      song('when-the-saints-stride', 'When the Saints — stride version'),
    ],
    chords: [
      lesson('v7-resolve-C', 'V7 → I in C'),
      lesson('v7-resolve-G', 'V7 → I in G'),
      lesson('v7-resolve-F', 'V7 → I in F'),
      lesson('accomp-block-C', 'Block-chord accompaniment'),
      lesson('accomp-broken-C', 'Broken-chord accompaniment'),
      lesson('accomp-alberti-C', 'Alberti bass'),
      lesson('accomp-stride-C', 'Root–chord stride'),
      lesson('lead-sheet-capstone', 'Capstone: When the Saints from chord symbols'),
    ],
    ear: [
      quiz('chords', 4, 'Chord qualities — level 4 (all ten qualities)'),
      quiz('chords', 5, 'Chord qualities — level 5 (voiced in inversions)'),
      quiz('intervals', 5, 'Intervals — level 5 (harmonic: both notes at once)'),
      quiz('scale-type', 5, 'Scale types — all the modes by ear'),
      quiz('cadence', 3, 'Cadences — including the deceptive V → vi'),
      quiz('cadence', 4, 'Cadences — the same four, in minor keys'),
      quiz('rhythm-dictation', 4, 'Rhythm dictation — swing patterns'),
      quiz('rhythm-dictation', 5, 'Rhythm dictation — sixteenths and 3/4 time'),
    ],
    rhythm: [
      rhythm(4, 'Rhythm — level 4 (keep swing honest)'),
      rhythm(5, 'Rhythm — level 5 (sixteenths and 3/4)'),
    ],
    sight: [sight(5, 'Sight-reading — level 5 (hands together)')],
    theory: [
      {
        title: 'The ii–V–I: how jazz moves',
        body:
          'Jazz harmony strings dominant motion together: the ii chord leads to V, V resolves to I. The ' +
          'guide tones — each chord’s 3rd and 7th — are the two notes that carry the progression; ' +
          'voice-lead them smoothly and the harmony plays itself. Notice the roots: D to G to C is two ' +
          'falling fifths — one anticlockwise step each on the circle of fifths. That is dominant motion, ' +
          'and it is the engine under almost every jazz standard. Learn the drill in C and F first, then ' +
          'take it around the circle.',
        links: [
          lesson('jazz-251-C', 'ii–V–I drill in C'),
          song('ii-v-i-etude', 'Hear it as music in the étude'),
          { kind: 'route', route: '/circle', label: 'Trace it on the circle' },
          quiz('circle-of-fifths', 4, 'Quiz: circle geometry'),
        ],
      },
      {
        title: 'Modes: old scales, new colours',
        body:
          'Play the white keys from D to D and you get Dorian — a minor scale with a bright 6th, ' +
          'the sound of Scarborough Fair and half of jazz. From G to G is Mixolydian: a major ' +
          'scale with a lowered 7th, the sound of the blues and rock. Learn those two first — they ' +
          'are everywhere in blues, rock, jazz and funk. And you already know more modes than you ' +
          'think: Ionian is just the major scale and Aeolian the natural minor, so Lydian (raised ' +
          '4th), Phrygian (lowered 2nd) and Locrian (lowered 2nd and 5th) complete the set of seven. ' +
          'Modes are not new notes to learn, just familiar keys heard from a different home base — ' +
          'do not drill them for speed; understand them, find them on the keyboard, and adjust the ' +
          'order you learn any scale to the music you are actually playing.',
        links: [
          { kind: 'scale', root: 'D', type: 'dorian', label: 'D Dorian in the scale library' },
          { kind: 'scale', root: 'G', type: 'mixolydian', label: 'G Mixolydian in the scale library' },
          { kind: 'scale', root: 'F', type: 'lydian', label: 'F Lydian — all white keys from F' },
          { kind: 'scale', root: 'E', type: 'phrygian', label: 'E Phrygian — all white keys from E' },
          { kind: 'scale', root: 'B', type: 'locrian', label: 'B Locrian — all white keys from B' },
          quiz('scale-type', 6, 'Quiz: name the scale type by ear — all eleven'),
        ],
      },
      lessons.SWING,
      lessons.SUSPENDED,
      lessons.SECONDARY_DOMINANTS,
      lessons.LONGER_FORMS,
    ],
    more: GUIDE_MORE['stage-5'],
    weeklyPlan: {
      totalMinutes: 60,
      items: [
        '15 min — scales & arpeggios: all keys on rotation, two octaves hands together',
        '10 min — jazz: ii–V–I in two keys, blues scale improvisation over the comping track',
        '25 min — repertoire: one long-term piece (Canon/Chopin) plus one lighter piece',
        '5 min — sight-reading level 5',
        '5 min — ear training level 4',
      ],
    },
    resources: [
      GET_A_TEACHER,
      JOSH_WRIGHT,
      PIANOFS_SCALE_ORDER,
      ABRSM_SYLLABUS,
      RCM_SYLLABUS,
      IMSLP,
      MUSESCORE,
      {
        title: 'Open Studio (YouTube)',
        url: 'https://www.youtube.com/@OpenStudioJazz',
        note: 'When the jazz side hooks you: real jazz piano pedagogy from working musicians.',
      },
    ],
    moveOnWhen: [
      'You can sit down and play two contrasting pieces from memory, musically',
      'ii–V–I voicings come out without thinking in at least four keys',
      'You have kept one longer piece in your fingers for a month or more',
    ],
  },
  {
    id: 'stage-6',
    title: 'Stage 6 — Intermediate and beyond',
    gradeEquivalent: '≈ ABRSM Grade 5 and up',
    overview:
      'The last keys fall into place and the repertoire opens up: Bach inventions, a Mozart sonata, Satie, ' +
      'Grieg and Debussy. These are long-term pieces, so expect to live with one for weeks and to leave the ' +
      'hardest for later. There is no rush here and no finish line.',
    goals: [
      'Play the remaining harmonic minor scales, so that no key feels foreign',
      'Play a two-part invention with both voices equally clear',
      'Comp a blues and play ii–V–I in flat keys',
      'Hear borrowed and chromatic cadences, not just the four basic ones',
      'Keep a small repertoire of finished pieces alive',
    ],
    technique: [
      lesson('scale-G#-harmonic-minor', 'G♯ harmonic minor scale'),
      lesson('scale-Bb-harmonic-minor', 'B♭ harmonic minor scale'),
      lesson('scale-Eb-harmonic-minor', 'E♭ harmonic minor scale'),
      lesson('arpeggio-F#-major', 'F♯ major arpeggio (all black keys)'),
      lesson('arpeggio-Bb-minor', 'B♭ minor arpeggio'),
      lesson('jazz-251-Eb', 'ii–V–I in E♭'),
      lesson('jazz-blues-comp-Bb', '12-bar blues comping in B♭'),
    ],
    repertoire: [
      song('e-satie-gymnop-die-no-3', 'Gymnopédie No. 3 (Satie)'),
      song('e-satie-gnossienne-no-1', 'Gnossienne No. 1 (Satie)'),
      song('j-s-bach-invention-no-1-in-c-major-bwv-772', 'Invention No. 1 in C (Bach)'),
      song('mozart-k545', 'Sonata in C, K. 545 (Mozart)'),
      song('l-van-beethoven-pathetique-2nd-mvt-adagio-cantabile-opening', 'Pathétique — Adagio cantabile (Beethoven)'),
      song('c-debussy-clair-de-lune-suite-bergamasque-l-75', 'Clair de Lune (Debussy) — stretch piece'),
    ],
    chords: [],
    ear: [
      quiz('intervals', 6, 'Intervals — level 6 (melodic and harmonic mixed)'),
      quiz('chords', 6, 'Chord qualities — level 6 (every quality, any inversion)'),
      quiz('cadence', 6, 'Cadences — level 6 (Phrygian and backdoor)'),
      quiz('echo', 5, 'Play it back — level 5 (minor positions)'),
    ],
    rhythm: [rhythm(5, 'Rhythm — level 5 (keep sixteenths and 3/4 sharp)')],
    sight: [sight(5, 'Sight-reading — level 5 (hands together, a little every day)')],
    theory: [
      {
        title: 'Thinking in every key',
        body:
          'By now you know the parts: signatures, scales, chords and how they function. What is left is speed. ' +
          'Take one idea, such as a cadence or a ii–V–I, and name it in a new key each day before you play it. ' +
          'When naming is instant, transposing, accompanying and memorizing all get easier, because you are ' +
          'remembering one idea instead of a page of notes.',
        links: [
          quiz('key-signature', 6, 'Quiz: name the major and minor pair'),
          quiz('circle-of-fifths', 5, 'Quiz: circle leaps — two fifths away, and opposite keys'),
          quiz('circle-of-fifths', 6, 'Quiz: the inner ring — minor keys around the circle'),
          quiz('interval-staff', 6, 'Quiz: stacked intervals on the staff'),
          quiz('chord-spelling', 5, 'Quiz: spell chords on all twelve roots'),
          quiz('chord-function', 6, 'Quiz: chord functions in both modes'),
        ],
      },
      lessons.MODULATION,
      lessons.BORROWED,
      lessons.SUBSTITUTIONS,
      {
        title: 'Where to go from here',
        body:
          'From here the priorities shift to tone, pedalling, dynamics and interpretation — ' +
          'things a microphone-based app cannot fully hear. Keep the daily technique routine, keep ' +
          'sight-reading a level below your pieces, and if you have not already, this is the point where ' +
          'working with a teacher (even occasionally) accelerates everything.',
        links: [],
      },
    ],
    more: GUIDE_MORE['stage-6'],
    weeklyPlan: {
      totalMinutes: 60,
      items: [
        '15 min — technique: one remote key a day, plus one you already know',
        '30 min — repertoire: one long-term piece in sections, then play through a finished one',
        '5 min — sight-reading, easier than your pieces',
        '5 min — ear training: cadences and mixed intervals',
        '5 min — Free Play: improvise over something you learned this week',
      ],
    },
    resources: [GET_A_TEACHER, JOSH_WRIGHT, ABRSM_SYLLABUS, RCM_SYLLABUS, IMSLP, MUSESCORE],
    moveOnWhen: [
      'You can open an unfamiliar score, judge whether it is within reach, and plan how to learn it',
      'You are choosing your own repertoire — at which point you have outgrown this guide 🎉',
    ],
  },
]
