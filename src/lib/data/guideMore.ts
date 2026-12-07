import type { QuizModeId } from '../quiz/modes'
import type { ChordQualityId, ScaleTypeId } from '../theory/types'
import type { GuideLink, GuideLinkGroup } from './guide'

/**
 * "More at this stage": everything in the app that is not part of a stage's
 * core list, placed at the stage where it becomes playable. Together with the
 * core lists this must cover every lesson, song, quiz level, scale type, chord
 * quality and screen — src/tests/guide.test.ts fails when something is missing,
 * so new content has to be given a place here (or in guide.ts). The learning
 * path (learningPath.ts) is built from the same lists.
 *
 * Order matters: within a stage the learning path offers items top to bottom.
 */

const lesson = (lessonId: string, label: string): GuideLink => ({ kind: 'lesson', lessonId, label })
const song = (songId: string, label: string): GuideLink => ({ kind: 'song', songId, label })
const quiz = (mode: QuizModeId, level: number, label: string): GuideLink => ({ kind: 'quiz', mode, level, label })
const scale = (root: string, type: ScaleTypeId, label: string): GuideLink => ({ kind: 'scale', root, type, label })
const chord = (root: string, quality: ChordQualityId, label: string): GuideLink => ({ kind: 'chord', root, quality, label })
const route = (to: string, label: string): GuideLink => ({ kind: 'route', route: to, label })

export const GUIDE_MORE: Record<string, GuideLinkGroup[]> = {
  'stage-1': [
    {
      label: 'More pieces',
      links: [
        song('hot-cross-buns', 'Hot Cross Buns'),
        song('frere-jacques', 'Frère Jacques'),
        song('london-bridge-is-falling-down', 'London Bridge Is Falling Down'),
        song('row-row-row-your-boat', 'Row, Row, Row Your Boat'),
        song('old-macdonald-had-a-farm', 'Old MacDonald Had a Farm'),
        song('this-old-man', 'This Old Man'),
      ],
    },
    {
      label: 'Reading',
      links: [
        quiz('staff-flash', 2, 'Staff flash — level 2 (the whole treble staff)'),
        quiz('read-melody', 1, 'Read a melody — level 1 (three treble notes)'),
        quiz('sight-read', 1, 'Play what you read — level 1 (C position)'),
      ],
    },
    {
      label: 'Explore',
      links: [
        route('/play', 'Free Play — play anything and see it written down'),
        route('/settings', 'Settings — tuning, detection and practice defaults'),
        route('/settings?section=voice', 'Voice control — switch it on in the top bar for hands-free practice'),
        scale('C', 'major', 'Scale library — C major with fingering'),
      ],
    },
  ],
  'stage-2': [
    {
      label: 'More pieces',
      links: [
        song('yankee-doodle', 'Yankee Doodle'),
        song('silent-night', 'Silent Night'),
        song('amazing-grace', 'Amazing Grace (opening phrase)'),
        song('camptown-races', 'Camptown Races'),
      ],
    },
    {
      label: 'Reading',
      links: [
        quiz('note-naming', 2, 'Name the note — level 2 (adds the bass clef)'),
        quiz('staff-flash', 3, 'Staff flash — level 3 (the whole bass staff)'),
        quiz('read-melody', 2, 'Read a melody — level 2 (both clefs)'),
        quiz('sight-read', 2, 'Play what you read — level 2 (new positions)'),
      ],
    },
    {
      label: 'Explore',
      links: [
        chord('C', 'major', 'Chord library — C major in every inversion'),
        chord('A', 'minor', 'Chord library — A minor next to C major'),
        route('/songs?import=1', 'Song import — bring your own MusicXML or MIDI file'),
      ],
    },
  ],
  'stage-3': [
    {
      label: 'More technique',
      links: [
        lesson('scale-E-natural-minor', 'E natural minor scale'),
        lesson('scale-D-natural-minor', 'D natural minor scale'),
        lesson('broken-F-major', 'F major broken chords'),
        lesson('broken-D-major', 'D major broken chords'),
        lesson('broken-D-minor', 'D minor broken chords'),
        lesson('broken-E-minor', 'E minor broken chords'),
        lesson('arpeggio-D-major', 'D major arpeggio'),
      ],
    },
    {
      label: 'More pieces',
      links: [
        song('burgmuller-consolation', 'Consolation, Op. 100 No. 13 (Burgmüller)'),
        song('r-schumann-first-loss-op-68-no-16', 'First Loss, Op. 68 No. 16 (Schumann)'),
        song('j-f-f-burgmuller-tendre-fleur-op-100-no-10', 'Tendre Fleur, Op. 100 No. 10 (Burgmüller)'),
        song('j-f-f-burgm-ller-la-petite-r-union-op-100-no-4', 'La Petite Réunion, Op. 100 No. 4 (Burgmüller)'),
        song('r-schumann-the-happy-farmer-op-68-no-10', 'The Happy Farmer, Op. 68 No. 10 (Schumann)'),
        song('p-i-tchaikovsky-march-of-the-wooden-soldiers-op-39-no-5', 'March of the Wooden Soldiers (Tchaikovsky)'),
        song('burgmuller-innocence-op-100-no-5', 'Innocence, Op. 100 No. 5 (Burgmüller)'),
        song('j-s-bach-minuet-in-b-flat-major-bwv-anh-118', 'Minuet in B♭ major, BWV Anh. 118 (Bach)'),
        song('f-chopin-prelude-in-c-minor-op-28-no-20', 'Prelude in C minor, Op. 28 No. 20 (Chopin)'),
        song('burgmuller-la-bergeronnette-op-100-no-11', 'La Bergeronnette, Op. 100 No. 11 (Burgmüller)'),
      ],
    },
    {
      label: 'Ear',
      links: [quiz('scale-type', 1, 'Scale types — level 1 (major or minor?)')],
    },
    {
      label: 'Reading & theory',
      links: [
        quiz('note-naming', 3, 'Name the note — level 3 (ledger lines)'),
        quiz('note-naming', 4, 'Name the note — level 4 (sharps and flats)'),
        quiz('staff-flash', 4, 'Staff flash — level 4 (switching clefs)'),
        quiz('read-melody', 3, 'Read a melody — level 3 (longer phrases)'),
        quiz('sight-read', 3, 'Play what you read — level 3 (bass clef)'),
        quiz('interval-staff', 2, 'Intervals on the staff — level 2 (adds minor 2nds, minor 3rds and 4ths)'),
        quiz('key-signature', 2, 'Key signatures — level 2 (up to four sharps or flats)'),
        quiz('chord-spelling', 2, 'Spell the chord — level 2 (adds diminished & augmented)'),
      ],
    },
    {
      label: 'Explore',
      links: [
        chord('B', 'diminished', 'Chord library — B diminished'),
        chord('C', 'augmented', 'Chord library — C augmented'),
      ],
    },
  ],
  'stage-4': [
    {
      label: 'More technique',
      links: [
        lesson('scale-E-major', 'E major scale'),
        lesson('scale-Ab-major', 'A♭ major scale'),
        lesson('scale-G-natural-minor', 'G natural minor scale'),
        lesson('scale-B-natural-minor', 'B natural minor scale'),
        lesson('scale-G-harmonic-minor', 'G harmonic minor scale'),
        lesson('scale-C-harmonic-minor', 'C harmonic minor scale'),
        lesson('chromatic-D', 'Chromatic scale from D'),
        lesson('contrary-F-major', 'F major in contrary motion'),
        lesson('arpeggio-A-major', 'A major arpeggio'),
        lesson('arpeggio-E-major', 'E major arpeggio'),
        lesson('arpeggio-Eb-major', 'E♭ major arpeggio'),
        lesson('arpeggio-E-minor', 'E minor arpeggio'),
        lesson('arpeggio-G-minor', 'G minor arpeggio'),
        lesson('arpeggio-C-minor', 'C minor arpeggio'),
      ],
    },
    {
      label: 'More pieces',
      links: [
        song('c-czerny-50-melodische-uebungsstuecke-no-1-op-840', 'Melodic Study No. 1, Op. 840 (Czerny)'),
        song('c-czerny-50-melodische-bungsst-cke-no-2-op-840', 'Melodic Study No. 2, Op. 840 (Czerny)'),
        song('p-i-tchaikovsky-morning-prayer-op-39-no-1', 'Morning Prayer, Op. 39 No. 1 (Tchaikovsky)'),
        song('f-chopin-prelude-op-28-no-7', 'Prelude in A, Op. 28 No. 7 (Chopin)'),
        song('j-s-bach-anna-magdalena-notebook-menuet-bwv-anh-116', 'Menuet, BWV Anh. 116 (Bach)'),
        song('burgmuller-progres-op100-no6', 'Progrès, Op. 100 No. 6 (Burgmüller)'),
        song('burgmuller-le-courant-limpide-op-100-no-7', 'Le Courant Limpide, Op. 100 No. 7 (Burgmüller)'),
        song('r-schumann-kinderszenen-op-15-no-4-bittendes-kind-opening', 'Pleading Child, Op. 15 No. 4 (Schumann)'),
        song('f-kuhlau-sonatine-op-20-no-1-rondo', 'Sonatina Op. 20 No. 1 — Rondo (Kuhlau)'),
        song('f-j-haydn-sonate-hob-xvi-27-ii-menuetto', 'Sonata Hob. XVI:27 — Menuetto (Haydn)'),
      ],
    },
    {
      label: 'Ear',
      links: [
        quiz('scale-type', 2, 'Scale types — level 2 (adds harmonic minor)'),
        quiz('scale-type', 3, 'Scale types — level 3 (adds blues and pentatonic)'),
        quiz('cadence', 2, 'Cadences — level 2 (adds the half cadence)'),
        quiz('rhythm-dictation', 3, 'Rhythm dictation — level 3 (dotted rhythms & syncopation)'),
      ],
    },
    {
      label: 'Reading & theory',
      links: [
        quiz('note-naming', 5, 'Name the note — level 5 (ledger lines and accidentals)'),
        quiz('staff-flash', 5, 'Staff flash — level 5 (ledger lines)'),
        quiz('read-melody', 4, 'Read a melody — level 4 (sharps and flats)'),
        quiz('sight-read', 4, 'Play what you read — level 4 (eighths & dotted rhythms)'),
        quiz('interval-staff', 3, 'Intervals on the staff — level 3 (adds 6ths)'),
        quiz('circle-of-fifths', 2, 'Circle of fifths — level 2 (count the sharps and flats)'),
        quiz('chord-function', 2, 'Chord functions — level 2 (adds ii and vi)'),
        quiz('chord-function', 3, 'Chord functions — level 3 (more keys)'),
      ],
    },
    {
      label: 'Explore',
      links: [
        chord('C', 'major 7th', 'Chord library — Cmaj7'),
        chord('D', 'minor 7th', 'Chord library — Dm7'),
      ],
    },
  ],
  'stage-5': [
    {
      label: 'More technique',
      links: [
        lesson('scale-F-natural-minor', 'F natural minor scale'),
        lesson('scale-F#-natural-minor', 'F♯ natural minor scale'),
        lesson('scale-C#-natural-minor', 'C♯ natural minor scale'),
        lesson('scale-F-harmonic-minor', 'F harmonic minor scale'),
        lesson('scale-F#-harmonic-minor', 'F♯ harmonic minor scale'),
        lesson('scale-G-melodic-minor', 'G melodic minor scale'),
        lesson('scale-C-melodic-minor', 'C melodic minor scale'),
        lesson('arpeggio-B-major', 'B major arpeggio'),
        lesson('arpeggio-Ab-major', 'A♭ major arpeggio'),
        lesson('arpeggio-B-minor', 'B minor arpeggio'),
        lesson('arpeggio-F-minor', 'F minor arpeggio'),
        lesson('arpeggio-C#-minor', 'C♯ minor arpeggio'),
      ],
    },
    {
      label: 'Jazz & blues',
      links: [
        lesson('jazz-blues-scale-F', 'F blues scale'),
        lesson('jazz-blues-scale-G', 'G blues scale'),
        lesson('jazz-251-G', 'ii–V–I in G'),
        lesson('jazz-251-Bb', 'ii–V–I in B♭'),
        lesson('jazz-blues-comp-F', '12-bar blues comping in F'),
      ],
    },
    {
      label: 'More pieces',
      links: [
        song('czerny-melodische-uebungsstuecke-4-op-840', 'Melodic Study No. 4, Op. 840 (Czerny)'),
        song('r-schumann-kinderszenen-wichtige-begebenheit', 'An Important Event, Op. 15 (Schumann)'),
        song('r-schumann-kinderszenen-curiose-geschichte', 'A Curious Story, Op. 15 No. 2 (Schumann)'),
        song('burgmuller-la-pastorale-opening', 'La Pastorale (Burgmüller)'),
        song('burgmuller-la-styrienne', 'La Styrienne, Op. 100 No. 14 (Burgmüller)'),
        song('burgmuller-la-chasse-finale', 'La Chasse — finale (Burgmüller)'),
        song('j-s-bach-polonaise-in-f-major', 'Polonaise in F major (Bach)'),
        song('j-s-bach-little-prelude-in-c-minor-bwv-924a', 'Little Prelude, BWV 924a (Bach)'),
        song('f-kuhlau-sonatine-op-20-no-1-allegro', 'Sonatina Op. 20 No. 1 — Allegro (Kuhlau)'),
        song('j-s-bach-invention-no-8-in-f-major-bwv-779', 'Invention No. 8 in F (Bach)'),
        song('r-schumann-soldier-s-march-soldatenmarsch-op-68-no-2-opening', "Soldier's March, Op. 68 No. 2 (Schumann)"),
        song('j-s-bach-musette-in-d-major', 'Musette in D major (Bach)'),
        song('r-schumann-of-foreign-lands-and-people-op-15-no-1', 'Of Foreign Lands and People, Op. 15 No. 1 (Schumann)'),
        song('r-schumann-kinderszenen-op-15-no-5-gl-ckes-genug', 'Happy Enough, Op. 15 No. 5 (Schumann)'),
        song('r-schumann-tr-umerei-op-15-no-7-kinderszenen', 'Träumerei, Op. 15 No. 7 (Schumann)'),
        song('e-grieg-albumblatt-in-e-minor-op-12-no-7', 'Album Leaf in E minor, Op. 12 No. 7 (Grieg)'),
        song('e-grieg-lualat-mountaineers-song-op-73-no-7', "The Mountaineer's Song, Op. 73 No. 7 (Grieg)"),
        song('e-satie-gnossienne-no-3', 'Gnossienne No. 3 (Satie)'),
        song('s-joplin-solace-a-mexican-serenade-opening', 'Solace (Joplin)'),
        song('s-joplin-eugenia', 'Eugenia (Joplin)'),
        song('s-joplin-a-breeze-from-alabama', 'A Breeze From Alabama (Joplin)'),
      ],
    },
    {
      label: 'Ear',
      links: [
        quiz('scale-type', 4, 'Scale types — level 4 (adds minor pentatonic, Dorian and Mixolydian)'),
        quiz('cadence', 5, 'Cadences — level 5 (major and minor mixed)'),
        quiz('echo', 4, 'Play it back — level 4 (longer phrases)'),
      ],
    },
    {
      label: 'Reading & theory',
      links: [
        quiz('note-naming', 6, 'Name the note — level 6 (which octave?)'),
        quiz('staff-flash', 6, 'Staff flash — level 6 (speed round)'),
        quiz('read-melody', 5, 'Read a melody — level 5 (long chromatic phrases)'),
        quiz('read-melody', 6, 'Read a melody — level 6 (reading in a key)'),
        quiz('interval-staff', 4, 'Intervals on the staff — level 4 (all of them)'),
        quiz('interval-staff', 5, 'Intervals on the staff — level 5 (bass clef and accidentals)'),
        quiz('key-signature', 4, 'Key signatures — level 4 (relative minors)'),
        quiz('key-signature', 5, 'Key signatures — level 5 (major or minor)'),
        quiz('circle-of-fifths', 3, 'Circle of fifths — level 3 (relative minors)'),
        quiz('chord-spelling', 4, 'Spell the chord — level 4 (adds half-diminished & 6ths)'),
        quiz('chord-function', 4, 'Chord functions — level 4 (all seven numerals)'),
        quiz('chord-function', 5, 'Chord functions — level 5 (minor keys)'),
      ],
    },
    {
      label: 'Explore',
      links: [
        scale('C', 'blues', 'Scale library — C blues'),
        chord('B', 'half-diminished', 'Chord library — Bm7♭5, the half-diminished'),
        chord('C', 'major 6th', 'Chord library — C6'),
        chord('B', 'diminished 7th', 'Chord library — B diminished 7th'),
      ],
    },
  ],
  'stage-6': [
    {
      label: 'More technique',
      links: [
        lesson('scale-G#-natural-minor', 'G♯ natural minor scale'),
        lesson('scale-Eb-natural-minor', 'E♭ natural minor scale'),
        lesson('scale-Bb-natural-minor', 'B♭ natural minor scale'),
        lesson('arpeggio-G#-minor', 'G♯ minor arpeggio'),
        lesson('arpeggio-Eb-minor', 'E♭ minor arpeggio'),
      ],
    },
    {
      label: 'More pieces',
      links: [
        song('e-satie-gnossienne-no-2', 'Gnossienne No. 2 (Satie)'),
        song('e-satie-gnossienne-no-5', 'Gnossienne No. 5 (Satie)'),
        song('e-grieg-ases-death-op46-no2-opening', "Åse's Death, Op. 46 No. 2 (Grieg)"),
        song('e-grieg-hjemkomst-homecoming-op-58-no-4', 'Homecoming, Op. 58 No. 4 (Grieg)'),
        song('j-f-f-burgmuller-inquietude-op-100-no-18', 'Inquiétude, Op. 100 No. 18 (Burgmüller)'),
        song('r-schumann-kinderszenen-op-15-no-3-hasche-mann', "Blind Man's Buff, Op. 15 No. 3 (Schumann)"),
        song('f-chopin-mazurka-op-6-no-1', 'Mazurka, Op. 6 No. 1 (Chopin)'),
        song('j-s-bach-invention-no-13-in-a-minor-bwv-784', 'Invention No. 13 in A minor (Bach)'),
        song('s-joplin-pineapple-rag', 'Pineapple Rag (Joplin)'),
        song('s-joplin-elite-syncopations', 'Elite Syncopations (Joplin)'),
        song('s-joplin-bethena-concert-waltz', 'Bethena (Joplin)'),
        song('e-satie-gnossienne-no-4', 'Gnossienne No. 4 (Satie)'),
        song('e-satie-gnossienne-no-6', 'Gnossienne No. 6 (Satie)'),
        song('j-s-bach-invention-no-4-bwv-775-opening', 'Invention No. 4 (Bach)'),
        song(
          'f-mendelssohn-bartholdy-songs-without-words-venetian-boat-song-op-19-no-6',
          'Venetian Boat Song, Op. 19 No. 6 (Mendelssohn)',
        ),
        song('p-i-tchaikovsky-the-seasons-august-harvest-op-37a-no-8', 'The Seasons — August (Tchaikovsky)'),
        song('e-grieg-in-the-hall-of-the-mountain-king', 'In the Hall of the Mountain King (Grieg)'),
        song('e-grieg-march-of-the-dwarfs-troldtog-op-54-no-3', 'March of the Dwarfs, Op. 54 No. 3 (Grieg)'),
        song('the-entertainer-stride', 'The Entertainer — ragtime octaves (Joplin)'),
        song('c-debussy-premi-re-arabesque', 'Première Arabesque (Debussy)'),
        song('c-debussy-deuxieme-arabesque', 'Deuxième Arabesque (Debussy)'),
      ],
    },
    {
      label: 'Ear',
      links: [
        quiz('cadence', 7, 'Cadences — level 7 (Picardy and Neapolitan, in minor)'),
        quiz('cadence', 8, 'Cadences — level 8 (adds the augmented sixth)'),
      ],
    },
  ],
}
