import type { TheorySection } from '../guide'
import { CREVISTON_PEDAL, hutchinson, more, mtNet, omt, OMT_FORM, SJ_TIME, WIKI_PEDAL } from './sources'
import { ask, hear, play, read, see } from './types'

export const INTERVALS: TheorySection = {
  title: 'Major, minor and perfect intervals',
  body:
    'Counting letter names tells you an interval is a 3rd. Counting half steps tells you which kind: four for a major ' +
    '3rd, three for a minor 3rd. That one half step is the difference between major and minor music.',
  links: [
    { kind: 'quiz', mode: 'intervals', level: 2, label: 'Ear quiz: recognise intervals' },
    { kind: 'quiz', mode: 'interval-staff', level: 1, label: 'Quiz: intervals on the staff' },
  ],
  lesson: {
    minutes: 14,
    blocks: [
      read(
        'Two thirds that are not the same size',
        'In stage 2 you measured intervals by counting letter names. C to E is a 3rd, because C, D, E is three letters. D to F is also a 3rd: D, E, F. On the staff they look identical, both notes on lines or both in spaces, with one step skipped. Play them one after the other, though, and you will hear that the second is darker.',
        'The reason is on the keyboard. From C to E there are four half steps. From D to F there are only three, because that stretch includes the narrow gap between E and F. Both are 3rds, but one is wider. The wider one is called a **major 3rd** and the narrower one a **minor 3rd**. In this context, major and minor simply mean larger and smaller.',
        'So a full interval name has two parts. The **number** comes from the letters: 2nd, 3rd, 4th and so on. The **quality** comes from the half steps: major, minor, perfect, augmented or diminished. You always need the number first, because the letters decide it, whatever sharps or flats are attached.',
      ),
      see(
        'Both are 3rds. C to E is four half steps (major), and G to B flat is three (minor).',
        'Piano keys from C to B with an arc from C to E labelled major, four, and an arc from G to B flat labelled minor, three.',
        {
          type: 'keyboard',
          from: 'C4',
          to: 'B4',
          marks: [
            { note: 'C4', label: 'C' },
            { note: 'E4', label: 'E' },
            { note: 'G4', label: 'G', tone: 2 },
            { note: 'A#4', label: 'B♭', tone: 2 },
          ],
          arcs: [
            { from: 'C4', to: 'E4', label: 'major: 4' },
            { from: 'G4', to: 'A#4', label: 'minor: 3' },
          ],
        },
      ),
      hear('major 3rd, then minor 3rd', 'C to E, then C to E flat. One key moves by one half step and the mood changes.', {
        notes: 'C4:q E4:q C4+E4:h | C4:q Eb4:q C4+Eb4:h',
        bpm: 76,
      }),
      read(
        'The major scale as a ruler',
        'You could memorise a number of half steps for every interval, and the table below is there if you want it. Most people find a second method quicker. Pretend the lower note is the first note of a major scale. Every note of that scale measured from the bottom is either **major** or **perfect** [1].',
        'The 2nd, 3rd, 6th and 7th notes of the scale form major intervals with the first note. The 4th, 5th and 8th notes form perfect ones. If the upper note belongs to the scale, you are finished. If it is a half step lower than the scale note, a major interval becomes **minor**.',
        'Here is an example. What is D to B flat? The letters D, E, F, G, A, B make six, so it is some kind of 6th. D major contains B natural, so D to B is a major 6th. B flat is a half step smaller, so D to B flat is a minor 6th. With a little practice this takes a second or two, and it rewards you for knowing your scales.',
        'If the lower note has a sharp or a flat and you do not know its scale, cover up the accidental, name the interval without it, and then put it back. Raising the lower note makes the interval a half step smaller, and lowering it makes the interval a half step larger.',
      ),
      see(
        'Intervals above C, with their size in half steps. The white keys of C major give the major (M) and perfect (P) ones.',
        'One octave of keys from C. Half-step counts and names: D flat one, minor second. D two, major second. E flat three, minor third. E four, major third. F five, perfect fourth. F sharp six, tritone. G seven, perfect fifth. A flat eight, minor sixth. A nine, major sixth. B flat ten, minor seventh. B eleven, major seventh. C twelve, octave.',
        {
          type: 'keyboard',
          from: 'C4',
          to: 'C5',
          marks: [
            { note: 'C4', label: 'C', tone: 3 },
            { note: 'C#4', label: 'm2/1', tone: 2 },
            { note: 'D4', label: 'M2/2' },
            { note: 'D#4', label: 'm3/3', tone: 2 },
            { note: 'E4', label: 'M3/4' },
            { note: 'F4', label: 'P4/5' },
            { note: 'F#4', label: 'TT/6', tone: 2 },
            { note: 'G4', label: 'P5/7' },
            { note: 'G#4', label: 'm6/8', tone: 2 },
            { note: 'A4', label: 'M6/9' },
            { note: 'A#4', label: 'm7/10', tone: 2 },
            { note: 'B4', label: 'M7/11' },
            { note: 'C5', label: 'P8/12' },
          ],
        },
      ),
      read(
        'Why some intervals are called perfect',
        'Unisons, 4ths, 5ths and octaves do not come in a major and a minor size. They have one standard size, called **perfect**. Play a perfect 5th, C and G together, and you will hear how open and stable it is. The two sounds blend so well that there is no happy or sad quality to it at all. That is why a chord without its 3rd sounds hollow.',
        'If you shrink or stretch a perfect interval, it skips major and minor altogether. A half step smaller than perfect is **diminished**, and a half step larger is **augmented**. Major and minor intervals can be pushed further too: a half step larger than major is augmented, and a half step smaller than minor is diminished [2].',
        'The one you will meet most often is the six-half-step interval, exactly half an octave. It is an augmented 4th when spelled C to F sharp and a diminished 5th when spelled C to G flat. Both are nicknamed the **tritone**, because it spans three whole tones. It sounds restless, and that restlessness drives the dominant 7th chord.',
      ),
      hear('perfect 5th, tritone, perfect 4th', 'The outer two are calm. The tritone in the middle wants to move.', {
        notes: 'C4+G4:h C4+F#4:h | C4+F4:h C4+E4:h',
        bpm: 66,
      }),
      read(
        'Turning an interval upside down',
        'Take C to E, a major 3rd, and move the C up an octave so that it is above the E. Now you have E to C, which is a minor 6th. This is called **inverting** the interval, and it follows two neat rules [3].',
        'First, the numbers always add up to nine. A 3rd becomes a 6th, a 2nd becomes a 7th, and a 4th becomes a 5th. Second, the quality swaps over. Major becomes minor, augmented becomes diminished, and perfect stays perfect.',
        'This is a labour-saving device for large intervals, which are tedious to count. To name E up to C sharp, turn it over: C sharp up to E is three letters and three half steps, a minor 3rd. The original is therefore a major 6th. The same idea explains chord inversions, where the notes stay the same while the distances between them change.',
      ),
      hear('an interval and its inversion', 'First C up to E, a major 3rd. Then E up to C, a minor 6th. Same two note names, different distance.', {
        notes: 'C4:q E4:q C4+E4:h | E4:q C5:q E4+C5:h',
        bpm: 76,
      }),
      play('widen it step by step', 'Start each pair on C. Say the name before you play the upper note: major 2nd, minor 3rd, major 3rd, perfect 4th, perfect 5th, major 6th.', {
        notes: 'C4:q D4:q C4:q Eb4:q | C4:q E4:q C4:q F4:q | C4:q G4:q C4:q A4:q',
        bpm: 72,
      }),
      read(
        'Where this pays off',
        'A major chord is a major 3rd with a minor 3rd stacked on top. A minor chord is the same two intervals in the opposite order. Once you can measure 3rds, you can build and check any basic chord without looking it up.',
        'For your ear, attach each interval to a tune you know well. "When the Saints Go Marching In" begins with a rising major 3rd, and "Twinkle, Twinkle, Little Star" leaps up a perfect 5th between its first two words. Your own associations work better than someone else\'s list, so collect them as you notice them.',
      ),
    ],
    questions: [
      ask('How many half steps are in a minor 3rd?', ['3', '4', '2'], 'A major 3rd has four, and the minor one is a half step smaller.'),
      ask('What is the interval from D up to F♯?', ['Major 3rd', 'Minor 3rd', 'Perfect 4th'], 'D, E, F is three letters, and F sharp belongs to D major.'),
      ask('What is the interval from A up to C?', ['Minor 3rd', 'Major 3rd', 'Major 2nd'], 'A major has C sharp. C natural is a half step smaller.'),
      ask('Which of these can never be "major"?', ['A 5th', 'A 6th', 'A 2nd'], 'Unisons, 4ths, 5ths and octaves are perfect, diminished or augmented.'),
      ask('What does a major 3rd become when you invert it?', ['A minor 6th', 'A major 6th', 'A perfect 5th'], 'The numbers add up to nine, and major turns into minor.'),
      ask('What is a perfect 5th made a half step smaller?', ['Diminished 5th', 'Minor 5th', 'Augmented 5th'], 'Perfect intervals skip minor and go straight to diminished.'),
      ask('What do you work out first when naming an interval?', ['The number, from the letters', 'The quality, from the half steps', 'Whether it sounds happy'], 'The letters fix the number. The half steps then give the quality.'),
    ],
    sources: [
      hutchinson('HowToIdentifyIntervals', '5.2 How to Identify Perfect, Major, and Minor Intervals'),
      hutchinson('AugmentedAndDiminishedIntervals', '5.5 Augmented and Diminished Intervals'),
      hutchinson('InversionOfIntervals', '5.4 Inversion of Intervals Explained'),
    ],
    furtherReading: [
      mtNet(31, 'Specific Intervals', 'The same method with animated examples.'),
      mtNet(33, 'Interval Inversion', 'A short visual explanation of turning intervals over.'),
      more('IntervalsPracticeExercises', 'Interval practice exercises', 'Written exercises if you enjoy working on paper.'),
    ],
  },
}

export const DOTTED: TheorySection = {
  title: 'Dotted notes and syncopation',
  body:
    'A dot makes a note half as long again, which pushes the next note off the beat. Syncopation goes further and puts ' +
    'the emphasis where you do not expect it. Both work only if you keep feeling the steady beat underneath.',
  links: [
    { kind: 'rhythm', level: 3, label: 'Rhythm trainer, level 3: dotted rhythms and syncopation' },
    { kind: 'song', songId: 'ode-to-joy', label: 'Ode to Joy: listen for a dotted rhythm at the end of the phrases' },
  ],
  lesson: {
    minutes: 13,
    blocks: [
      read(
        'What the dot adds',
        'A dot placed to the right of a note head makes the note half as long again. The note keeps its own length and gains half of that length on top [1]. A half note is worth two beats, so a dotted half is worth two plus one, which is three. A quarter note is worth one beat, so a dotted quarter is worth one and a half.',
        'The common mistake is to think that the dot always adds one beat, or always adds a half. It does neither. It adds half of whatever it is attached to, so you need to know the note first and then work out the dot.',
        'A dot is shorthand for a tie. A dotted quarter is the same as a quarter tied to an eighth, and whenever a dotted rhythm confuses you, rewriting it in your mind as a tie makes the counting plain. Be careful not to confuse this dot with staccato. A dot beside the note lengthens it. A dot above or below shortens it.',
        'Why have both? A dot is quick to read, but it can only add half of the note. A tie can add any length at all and can cross a barline, which a dot cannot. So composers use the dot for everyday cases and keep the tie for the rest. Rests can be dotted as well, and they follow exactly the same arithmetic.',
      ),
      see(
        'The dotted quarter lasts for "1 and 2". The eighth note slips in on the "and" of 2.',
        'A bar of four beats divided into eighths. The top row has even quarters. The bottom row has a block three eighths long, then one eighth, then the same again.',
        {
          type: 'beats',
          counts: ['1', '&', '2', '&', '3', '&', '4', '&'],
          strong: [0, 2, 4, 6],
          rows: [
            { label: 'The beat', blocks: [0, 2, 4, 6].map((at) => ({ at, len: 2, label: 'beat' })) },
            {
              label: 'Dotted',
              blocks: [
                { at: 0, len: 3, label: 'dotted quarter', tone: 2 },
                { at: 3, len: 1, label: 'eighth', tone: 3 },
                { at: 4, len: 3, label: 'dotted quarter', tone: 2 },
                { at: 7, len: 1, label: 'eighth', tone: 3 },
              ],
            },
          ],
        },
      ),
      read(
        'Counting the dotted quarter',
        'The pattern to master is a dotted quarter followed by an eighth. Together they fill two beats. Count "1 and 2 and". Play on "1", hold through "and 2", and play the eighth on the second "and".',
        'The difficult moment is beat 2, where nothing is played. The beat passes silently underneath the held note. Players who do not feel that silent beat tend to play the eighth too early, and the rhythm collapses into something closer to even notes. Tap your foot or say "two" firmly, and the eighth will have something to bounce off.',
        'Sixteenth notes can be dotted partners too. A dotted eighth followed by a sixteenth fits into a single beat, three quarters of it and then one quarter. It is the snappy rhythm of marches and fanfares.',
        'Count that one as "1 e and a", four even parts to the beat. The long note takes "1 e and", and the short one is the "a", right before the next number. Think of the short note as belonging to the beat that follows, like a quick step up onto a kerb. If you think of it as the tail of the long note, it tends to come too early and the rhythm goes soft.',
      ),
      hear('the same rhythm written with a tie and with a dot', 'The two bars sound identical. The second is simply easier to write.', {
        notes: 'E4:q~@1 E4:8@(2) F4:8@& G4:h@3 | E4:q.@1 F4:8@& G4:h@3',
        bpm: 76,
      }),
      hear('a phrase ending from "Ode to Joy" (Beethoven)', 'The dotted quarter and eighth in the last bar hold the line back for a moment before it comes to rest.', {
        notes: 'E4:q E4:q F4:q G4:q | G4:q F4:q E4:q D4:q | C4:q C4:q D4:q E4:q | E4:q.@1 D4:8@& D4:h@3',
        bpm: 100,
      }),
      play('feel the silent beat', 'Count aloud all the way through, and say "two" and "four" extra clearly, because nothing is played on them.', {
        notes: 'C4:q.@1 D4:8@& E4:q.@3 F4:8@& | G4:q.@1 F4:8@& E4:h@3',
        bpm: 69,
      }),
      read(
        'Strong beats and weak beats',
        'To see what syncopation is, you first need to know what it disturbs. In 4/4 the beats are not equal. Beat 1 is the strongest, beat 3 is the next strongest, and beats 2 and 4 are weak. The "ands" are weaker still. Nobody has to play them louder for you to feel this. Your mind supplies the pattern after a bar or two.',
        '**Syncopation** means putting the emphasis on a beat, or a part of a beat, that is not normally emphasised [1]. The emphasis may come from an accent, from a long note that begins in a weak place, from a high note, or from silence where a strong beat should have been.',
        'It is the clash that makes it exciting. The listener feels the regular beat and hears the notes pulling against it. If the regular beat disappears, so does the syncopation. That is why the steadiest player in the room is the one who can play syncopated music.',
        'Ties are often what makes it happen on the page. When a note on the last "and" of a bar is tied over the barline, the strongest beat of the next bar goes by with nothing struck on it. The effect is of a note that arrived early. Say the missing "one" aloud when you practise such a bar, and let the key stay down while you say it.',
      ),
      see(
        'Plain, then syncopated. The long middle note starts between the beats and covers the place where beat 2 should be.',
        'A bar divided into eight eighths. In the top row blocks start on each of the four beats. In the bottom row a short block starts on one, a long block starts on the and of one and runs past beat two, a short one starts on the and of two, and a half note starts on three.',
        {
          type: 'beats',
          counts: ['1', '&', '2', '&', '3', '&', '4', '&'],
          strong: [0, 2, 4, 6],
          rows: [
            {
              label: 'Plain',
              blocks: [
                { at: 0, len: 2, label: 'on 1' },
                { at: 2, len: 2, label: 'on 2' },
                { at: 4, len: 4, label: 'on 3' },
              ],
            },
            {
              label: 'Syncopated',
              blocks: [
                { at: 0, len: 1, label: 'short' },
                { at: 1, len: 2, label: 'long, off beat', tone: 2 },
                { at: 3, len: 1, label: 'short' },
                { at: 4, len: 4, label: 'on 3' },
              ],
            },
          ],
        },
      ),
      hear('plain, then syncopated', 'Tap your foot on every beat. In the second bar your foot comes down on beat 2 in the middle of a note.', {
        notes: 'G4:q@1 E4:q@2 C4:h@3 | G4:8@1 E4:q>@& G4:8@& C4:h@3',
        bpm: 84,
      }),
      read(
        'Where you will meet it',
        'The short, long, short figure in that example is everywhere in ragtime, including the Joplin pieces in the Songs section. In Joplin, the left hand marches along on the beat and the right hand plays across it. Pop songs do something similar when a singer arrives on a word just before the barline, an effect often called an anticipation or a push.',
        'Do not confuse syncopation with **swing**. In swing the off-beat eighths are all played a little late, giving a long-short lilt. How late varies with the player and the tempo: fast tunes are usually played more evenly, and slow ones swing harder [2]. Syncopation is about which notes are emphasised. Jazz happily uses both together, and a lesson in stage 5 is devoted to swing.',
      ),
      play('a ragtime figure', 'Keep your foot going. Lean gently on the long note that starts on the "and", and arrive on 3 exactly with your foot.', {
        notes: 'C4:8@1 E4:q@& G4:8@& A4:h@3 | G4:8@1 E4:q@& D4:8@& C4:h@3',
        bpm: 76,
      }),
      read(
        'Practising a rhythm like this',
        'Use two layers. Tap the steady beat with your left hand on your knee and the written rhythm with your right. When the two fit together without effort, put the right hand on the keys and keep the left hand tapping. Only then add the real left-hand part. If it falls apart, go back one layer. Working on the rhythm away from the notes is quicker than repeating the passage and hoping.',
      ),
    ],
    questions: [
      ask('When is swing usually more even?', ['At fast tempos', 'At slow tempos', 'It never varies'], 'Slow tunes tend to have a more pronounced long-short.'),
      ask('How long is a dotted half note in 4/4?', ['3 beats', '2½ beats', '4 beats'], 'Two beats plus half of two.'),
      ask('How long is a dotted quarter note in 4/4?', ['1½ beats', '2 beats', '1¼ beats'], 'One beat plus half of one.'),
      ask('A dotted quarter starts on beat 1. Where does the eighth after it fall?', ['On the "and" of 2', 'On beat 2', 'On the "and" of 1'], 'The dotted quarter lasts for "1 and 2", so the eighth comes on the next "and".'),
      ask('What does a dot to the right of a note do?', ['Lengthens it by half', 'Makes it staccato', 'Doubles it'], 'A dot above or below the note is the one that means staccato.'),
      ask('Which beats are naturally strong in 4/4?', ['1 and 3', '2 and 4', 'All equally'], 'Beat 1 is strongest and beat 3 comes next.'),
      ask('What is syncopation?', ['Emphasis in an unexpected place', 'Playing faster', 'Playing all off-beats late'], 'The last option describes swing.'),
      ask('What must stay steady for syncopation to work?', ['The underlying beat', 'The loudness', 'The left hand\'s notes'], 'Without a regular beat there is nothing to pull against.'),
    ],
    sources: [SJ_TIME, omt('swing-rhythms', 'Swing Rhythms')],
    furtherReading: [
      mtNet(14, 'Dots and Ties', 'A brief animated lesson, including double dots.'),
      more('DotsAndTies', 'Dots and Ties', 'One page that sets the dot and the tie side by side.'),
    ],
  },
}

export const PEDAL: TheorySection = {
  title: 'The sustain pedal',
  body:
    'The right pedal lifts the dampers so that notes keep ringing after you let go. The skill is in the change: play the ' +
    'new chord first, then let the pedal up and straight down again, so that harmonies connect without blurring.',
  links: [
    { kind: 'lesson', lessonId: 'cadence-C', label: 'Use the C major cadence for pedal practice' },
    { kind: 'song', songId: 'gymnopedie-1', label: 'Hear it in action: Satie, Gymnopédie No. 1' },
  ],
  lesson: {
    minutes: 13,
    blocks: [
      read(
        'What happens inside the piano',
        'Each string in the middle and low part of an acoustic piano has a felt **damper** resting on it. When you press a key, its damper lifts and the string can sound. When you release the key, the damper falls back and the sound stops. The highest strings have no dampers, because their sound dies away quickly by itself.',
        'The right-hand pedal lifts all the dampers at once. Every note you play then goes on ringing until it fades naturally or until the pedal comes up [1]. It has several names: the sustain pedal, the damper pedal, or simply "the pedal". Some people call it the loud pedal, which is misleading, since its purpose is not volume.',
        'There is a second effect. With all the dampers raised, strings you did not play begin to vibrate in sympathy with those you did, and this makes the tone richer [1]. A single pedalled note therefore has a warmer glow than the same note held with a finger. Many digital pianos imitate this, though simple ones only extend the notes.',
      ),
      hear('without pedal, then with pedal', 'The same broken chord twice. First each note stops when its key is released. Then the pedal gathers them into one chord.', {
        notes: 'C4:q E4:q G4:q C5:q | { C4:q E4:q G4:q C5:q }',
        bpm: 88,
      }),
      read(
        'Why you would use it',
        'The first reason is to connect what fingers cannot. If two chords are far apart, your hand has to leave one before it can play the next. The pedal holds the sound while the hand travels.',
        'The second reason is to collect notes into a harmony. A left hand that plays a low bass note and then a chord higher up cannot hold both, but the pedal can, and the result sounds like three hands. The third is colour. A single long melody note may be given pedal purely because it sounds lovelier that way.',
        'What the pedal should not do is hide untidy legato. If your fingers can join the notes, let them, and add pedal for warmth afterwards. A reliable test is to practise the passage without any pedal at all, so that you hear what your fingers are really doing [2].',
      ),
      read(
        'Changing the pedal',
        'The pedal holds everything, including notes that no longer belong. Keep it down while the harmony moves from C to G and you hear both chords smeared together. So whenever the harmony changes, the old sound has to be cleared.',
        'The natural instinct is to lift the foot and press it down together with the hand, like tapping along. This does not work well. If the pedal goes up as you leave the old chord, there is a hole in the sound before the new one arrives.',
        'The solution feels backwards at first. Play the new chord, and **then** let the pedal up and put it straight down again while your fingers are still holding the keys. The up-and-down clears the old harmony, and your fingers keep the new one alive for the instant that the dampers are down. This is called **legato pedalling**, also known as syncopated or overlapping pedalling. Teachers often have students say "play, up-down" as they do it [2].',
      ),
      see(
        'Legato pedalling. The old pedal stays down until the new chord has sounded. Then comes a quick change, just after the beat.',
        'A timeline with two lanes. In the hands lane, chords C, F, G and C follow one another. In the pedal lane, each pedal block begins slightly after its chord and lasts until slightly after the next chord begins.',
        {
          type: 'timeline',
          length: 8,
          lanes: [
            {
              label: 'Hands',
              spans: [
                { from: 0, to: 1.8, label: 'C chord' },
                { from: 2, to: 3.8, label: 'F chord' },
                { from: 4, to: 5.8, label: 'G chord' },
                { from: 6, to: 8, label: 'C chord' },
              ],
            },
            {
              label: 'Pedal',
              spans: [
                { from: 0.3, to: 2.15, label: 'down', tone: 2 },
                { from: 2.35, to: 4.15, label: 'down', tone: 2 },
                { from: 4.35, to: 6.15, label: 'down', tone: 2 },
                { from: 6.35, to: 8, label: 'down', tone: 2 },
              ],
            },
          ],
        },
      ),
      hear('changing cleanly', 'The notches in the line below the staff show each quick up-and-down. Every chord connects to the next and none of them blur.', {
        notes: '{ C4+E4+G4:h ^ C4+F4+A4:h | ^ B3+D4+G4:h ^ C4+E4+G4:h }',
        bpm: 66,
      }),
      hear('not changing at all', 'The same chords with the pedal held down throughout. This is the blur that you are trying to avoid.', {
        notes: '{ C4+E4+G4:h C4+F4+A4:h | B3+D4+G4:h C4+E4+G4:h }',
        bpm: 66,
      }),
      read(
        'How it is written',
        'There are two common styles. The older one prints an ornate "Ped." where the pedal goes down and an asterisk where it comes up [1]. The modern one draws a line under the staff: it begins where the pedal goes down, a small notch shows a change, and an upward hook shows the release. The scores in this lesson use the modern style.',
        'Printed pedal marks are often only approximate. They may show a change exactly on the beat when the foot should really move a moment after it. The words "con pedale" or "con Ped." mean "with pedal" and leave the details to you. In that case, change whenever the harmony changes, and more often if the melody moves by step, because neighbouring notes blur most easily.',
        'Much music has no pedal marks at all. That does not always mean no pedal. Bach\'s instruments did not have one, so his music needs very little. In a Romantic piece by Chopin or Grieg, pedal is usually expected whether or not it is printed.',
      ),
      read(
        'The foot itself',
        'Keep your heel on the floor at all times. Press with the ball of the foot and move only the ankle. Lifting the whole leg takes away control of the timing and of how far the pedal goes down [2]. If you can hear the pedal thump, your foot is leaving it. Keep the sole in contact, even when the pedal is up.',
        'The pedal is not a simple on-off switch either. On an acoustic piano, pressing it only partway gives a lighter effect. Not every digital piano pedal can do this, so do not worry if yours cannot.',
      ),
      play('play, up-down', 'Play slowly and say "play, up-down" for every note. The app can only hear the notes, so listen for two faults yourself: a gap means the foot rose too early, and a blur means it rose too late.', {
        notes: '{ C4:h ^ D4:h | ^ E4:h ^ F4:h | ^ G4:w | ^ C4:w }',
        bpm: 60,
      }),
      read(
        'A five-minute routine',
        'Begin with single notes played by one finger, as in the exercise above. Using one finger forces the pedal to do all the connecting. When the line is seamless, move on to the C major cadence with full chords. Then try a piece you already know well, and add pedal to only two bars of it. Listening is the whole skill here, so leave plenty of attention free for it.',
      ),
    ],
    questions: [
      ask('What does the sustain pedal do?', ['Lifts all the dampers', 'Makes the hammers hit harder', 'Holds only the lowest note'], 'With the dampers up, every note you play keeps ringing.'),
      ask('In legato pedalling, when does the foot come up?', ['Just after the new chord sounds', 'Just before the new chord', 'Exactly halfway between chords'], 'The fingers hold the new chord while the dampers clear the old one.'),
      ask('You hear a gap between two chords. What went wrong?', ['The pedal came up too early', 'The pedal came up too late', 'The chord was too loud'], 'The old sound stopped before the new one began.'),
      ask('You hear the old chord mixed into the new one. What went wrong?', ['The pedal was not cleared properly', 'The pedal came up too early', 'The fingers let go too late'], 'The old harmony has to be damped just after the new chord.'),
      ask('What does an asterisk after "Ped." mean?', ['Release the pedal', 'Press the pedal', 'Repeat the bar'], 'In the older style, the asterisk marks the release.'),
      ask('Which part of the foot stays on the floor?', ['The heel', 'The toes', 'None of it'], 'The heel rests and the ankle moves.'),
      ask('What is the best general guide for when to change the pedal?', ['When the harmony changes', 'On every beat', 'Once a page'], 'A new harmony needs the old one cleared. Stepwise melodies may need more changes.'),
    ],
    sources: [WIKI_PEDAL, CREVISTON_PEDAL],
    furtherReading: [
      {
        title: 'Wikipedia: Piano pedals',
        url: 'https://en.wikipedia.org/wiki/Piano_pedals',
        note: 'Also covers the middle and left pedals, which this lesson leaves out, and their history.',
      },
      {
        title: 'Yamaha: How to Use Keyboard Pedals',
        url: 'https://hub.yamaha.com/keyboards/k-how-to/how-to-use-keyboard-pedals/',
        note: 'About pedals on digital instruments, which is useful if you play an electric piano.',
      },
    ],
  },
}

export const PERIODS: TheorySection = {
  title: 'Musical questions and answers',
  body:
    'Melodies come in phrases, like spoken sentences. Very often the first phrase ends in the air, like a question, and ' +
    'the second starts the same way but comes home, like an answer.',
  links: [
    { kind: 'song', songId: 'ode-to-joy', label: 'Ode to Joy: find the question and the answer' },
    { kind: 'quiz', mode: 'cadence', level: 1, label: 'Ear quiz: how did the phrase end?' },
  ],
  lesson: {
    minutes: 12,
    blocks: [
      read(
        'Music speaks in phrases',
        'Read a paragraph aloud and you will naturally pause at the commas and stop at the full stops. Music is organised in the same way. A **phrase** is a musical thought that feels complete enough to pause after, and it is the smallest section of a piece that does. Most phrases you meet will be four bars long, though other lengths exist [1].',
        'How do you find where a phrase ends? Look for a longer note, a rest, or a place where a singer would breathe. In songs, phrases nearly always match the lines of the words. In piano music, a long curved line may show them, and a melody that stops and starts again is a strong hint.',
        'Finding phrases is not just analysis. It tells you where to breathe, where to aim and, most usefully, how to divide a piece for practice. Stopping at the end of a phrase makes musical sense. Stopping at the end of a printed line often cuts a thought in half.',
      ),
      read(
        'How a phrase ends',
        'The harmony at the end of a phrase is called a **cadence**. It works like punctuation, giving the ear a moment to take in what it has heard [2]. Two kinds matter here.',
        'A **half cadence** stops on the V chord. In C major that is G. The music pauses, but you can tell that it is not finished, just as your voice stays up at the end of a question. An **authentic cadence** goes from V to I, for example from G to C. It sounds closed, like a full stop.',
        'You can often tell from the melody alone. If the phrase comes to rest on the home note of the key, it probably sounds finished. If it rests on the second or the seventh note of the scale, which both belong to the V chord, it probably sounds open.',
        'There is also a trick ending, the deceptive cadence, in which V leads to vi. It sounds as if the speaker was about to finish and then suddenly thought of something else.',
      ),
      hear('open, then closed', 'The first pair of bars ends on G, the V chord, and leaves you waiting. The second pair ends on C, and the waiting is over.', {
        notes: 'C4+E4+G4:h C4+F4+A4:h | B3+D4+G4:w | C4+F4+A4:h B3+D4+G4:h | C4+E4+G4:w',
        bpm: 80,
      }),
      read(
        'The period: a question and its answer',
        'Put two phrases together, the first ending less conclusively than the second, and you have a **period** [3]. The first phrase is called the **antecedent** and the second the **consequent**. Question and answer are perfectly good everyday names for them.',
        'In the commonest kind, both phrases start in the same way. The listener recognises the opening and expects the same thing again, but this time the ending turns towards home. This is called a parallel period. If the second phrase begins with a different idea, it is a contrasting period.',
        'This design is extremely widespread, from folk songs to Mozart, and it is easy to see why. Repetition makes the tune memorable, and the change at the end makes it satisfying. All that from altering a bar or so.',
      ),
      see(
        'A typical eight-bar period. Both phrases begin alike. Only the endings differ.',
        'Two rows. The question has a block labelled same opening, three bars, then an open ending on V. The answer has the same opening, three bars, then a closed ending on I.',
        {
          type: 'form',
          rows: [
            {
              label: 'Question (bars 1 to 4)',
              sections: [
                { letter: 'a', label: 'opening idea', len: 3 },
                { letter: 'V', label: 'open ending', len: 1, tone: 2 },
              ],
            },
            {
              label: 'Answer (bars 5 to 8)',
              sections: [
                { letter: 'a', label: 'same opening idea', len: 3 },
                { letter: 'I', label: 'closed ending', len: 1, tone: 3 },
              ],
            },
          ],
        },
      ),
      read(
        'A famous example',
        'The main tune of Beethoven\'s "Ode to Joy" is as clear an example as you could wish for. In C major, the first phrase ends on D, over the V chord. It hangs there. The second phrase starts with exactly the same three bars, and then its final bar falls from D to C. Question, answer.',
        'Listen to it below and notice how little changes. In bar 4 the notes are E, D, D. In bar 8 they are D, C, C. The rhythm is identical and everything has moved down a step. That is enough to turn "to be continued" into "the end".',
      ),
      hear('the question (Beethoven)', 'Stop after the last note and notice how strongly you expect something more.', {
        notes: 'E4:q E4:q F4:q G4:q | G4:q F4:q E4:q D4:q | C4:q C4:q D4:q E4:q | E4:q. D4:8 D4:h',
        bpm: 104,
      }),
      hear('the answer (Beethoven)', 'The same three bars, then a different ending.', {
        notes: 'E4:q E4:q F4:q G4:q | G4:q F4:q E4:q D4:q | C4:q C4:q D4:q E4:q | D4:q. C4:8 C4:h',
        bpm: 104,
      }),
      read(
        'Another plan: the sentence',
        'Not every tune is a question and an answer. The other very common design is called a **sentence**. It is a single phrase with two halves [4].',
        'In the first half, a short idea is stated and then repeated, often higher or lower or over a different chord. In the second half, the music presses on. The units get shorter, the notes or the chords often come faster, and it all drives towards a cadence. "Ready, steady, off-we-go-and-home" has the same shape.',
        'The opening of Beethoven\'s first piano sonata is the example every textbook uses. To tell the two plans apart, listen to what follows the first idea. If it is repeated straight away, you are probably in a sentence. If something contrasting comes next, and the opening idea returns only after a pause, it is probably a period.',
      ),
      see(
        'A sentence. The same idea comes twice, then shorter pieces hurry towards the ending.',
        'One row of five blocks: idea, two units long; idea again, two units long; piece, one unit; piece, one unit; cadence, two units.',
        {
          type: 'form',
          rows: [
            {
              label: 'Sentence',
              sections: [
                { letter: 'a', label: 'idea', len: 2 },
                { letter: 'a′', label: 'idea again', len: 2 },
                { letter: 'b', label: 'short', len: 1, tone: 2 },
                { letter: 'b', label: 'short', len: 1, tone: 2 },
                { letter: 'I', label: 'cadence', len: 2, tone: 3 },
              ],
            },
          ],
        },
      ),
      hear('a short sentence', 'Bar 1 is the idea, and bar 2 repeats it a step higher. Bar 3 breaks into two smaller pieces, and bar 4 brings it home.', {
        notes: 'C4:q E4:q G4:h | D4:q F4:q A4:h | G4:8 F4:8 E4:q F4:8 E4:8 D4:q | E4:q D4:q C4:h',
        bpm: 92,
      }),
      read(
        'What this changes in your playing',
        'Once you know that a phrase is a question, you can play it like one. Let the open ending stay slightly alive, without letting it fall away completely, and do not slow down much. Save the real sense of arrival for the end of the answer. If both endings sound the same, the listener loses the thread.',
        'It also saves work. In an eight-bar parallel period, you may have only five or so different bars to learn. Find the bar where the two phrases part company and practise the two endings back to back, because that junction is where the memory slips. Many wrong turns in performance happen when a player takes the answer\'s ending too soon, or plays the question a second time.',
      ),
      play('answer the question', 'Play the question in the first two bars, then the answer in the last two. They start alike. The first ends on D and the second comes home to C.', {
        notes: 'C4:q E4:q G4:q E4:q | F4:q E4:q D4:h | C4:q E4:q G4:q E4:q | F4:q D4:q C4:h',
        bpm: 84,
      }),
      read(
        'Make up your own',
        'This is one of the easiest ways into improvising. Put your right hand on C, D, E, F and G. Play a short idea and stop on D or G. That is your question. Now begin with the same idea, change the ending, and finish on C. There are no wrong answers so long as the first ending feels open and the second feels closed.',
        'Do it for a few minutes in Free Play. Keep the rhythm of the question and change only the last few notes. You will be composing periods in the same way that a great many composers did.',
      ),
    ],
    questions: [
      ask('What usually happens straight after the first idea in a sentence?', ['It is repeated', 'A contrasting idea', 'A full close'], 'Idea, idea again, and then a drive to the cadence.'),
      ask('What is the most common length of a phrase?', ['4 bars', '1 bar', '16 bars'], 'Other lengths exist, but four bars is by far the most usual.'),
      ask('Which chord does a half cadence end on?', ['V', 'I', 'vi'], 'It pauses on the dominant and sounds unfinished.'),
      ask('What makes two phrases a period?', ['The second ends more conclusively', 'They are the same length', 'They are in different keys'], 'A weaker ending is answered by a stronger one.'),
      ask('In a parallel period, what do the two phrases share?', ['Their beginning', 'Their ending', 'Nothing'], 'They start alike and end differently.'),
      ask('In C major, a phrase comes to rest on D over a G chord. How does it sound?', ['Open, like a question', 'Finished', 'Like a new key'], 'D belongs to the V chord, so the ear expects more.'),
      ask('What is another name for the "answer" phrase?', ['Consequent', 'Antecedent', 'Cadence'], 'The question is the antecedent, and the answer is the consequent.'),
      ask('Which bars of a parallel period need the most careful practice?', ['The two different endings', 'The opening', 'The first bar only'], 'It is easy to take the wrong ending from memory.'),
    ],
    sources: [
      hutchinson('PhraseSection', '11.4 Phrase'),
      hutchinson('cadences', '7.4 Cadences'),
      hutchinson('PeriodForm', '13.3 The Period'),
      omt('phrase-archetypes-unique-forms', 'The Phrase, Archetypes, and Unique Forms'),
    ],
    furtherReading: [mtNet(55, 'Phrases and Cadences', 'Plays each kind of cadence so that you can compare them.'), OMT_FORM],
  },
}
