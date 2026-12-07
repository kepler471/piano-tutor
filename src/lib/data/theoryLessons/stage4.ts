import type { TheorySection } from '../guide'
import { hutchinson, more, mtNet, omt, OMT_FORM, SJ_TIME } from './sources'
import { ask, hear, play, read, see } from './types'

export const SIX_EIGHT: TheorySection = {
  title: '6/8 time',
  body:
    'A bar of 6/8 has six eighth notes but usually only two beats. Each beat divides into three, which gives the music a ' +
    'rolling, rocking feel. It holds the same number of eighths as 3/4 and sounds quite different.',
  links: [
    { kind: 'song', songId: 'schumann-wild-rider', label: 'Schumann: The Wild Horseman, in 6/8' },
    { kind: 'song', songId: 'burgmuller-la-pastorale-opening', label: 'Burgmüller: La Pastorale, in 6/8' },
  ],
  lesson: {
    minutes: 12,
    blocks: [
      read(
        'Six notes, two beats',
        'Until now the top number of the time signature has told you how many beats are in the bar, and the bottom number which note gets one beat. Take 6/8 at its word and you would expect six beats, each an eighth note long. Sometimes, when the music is very slow, it is counted like that. Most of the time it is felt in **two** [1].',
        'Say "ONE two three FOUR five six" at a comfortable speed and tap your foot only on the capitals. You are tapping twice in each bar, and each tap holds three eighth notes. That is how 6/8 nearly always feels: two broad beats that each roll along in threes.',
        'If each beat contains three eighths, then the beat itself is as long as a quarter plus an eighth. That is a **dotted quarter**. No plain note divides evenly into three, and this is the reason the time signature looks so odd. There is no tidy number that stands for a dotted quarter, so the bottom figure names the eighth note instead.',
        'This also changes how you read a tempo marking. A metronome mark in 6/8 is usually given for the dotted quarter, so "dotted quarter = 60" means 60 big beats a minute, with three eighths in each. If you set the click to the eighth note by mistake, you will play three times too slowly.',
      ),
      see(
        'A bar of 6/8. The heavy lines show the two beats, and each one holds three eighth notes.',
        'A bar divided into six counts with main beats at one and four. The top row has two blocks labelled beat, each three counts wide. The bottom row has six eighth notes.',
        {
          type: 'beats',
          counts: ['1', '2', '3', '4', '5', '6'],
          strong: [0, 3],
          rows: [
            {
              label: 'You tap',
              blocks: [
                { at: 0, len: 3, label: 'beat 1 (dotted quarter)' },
                { at: 3, len: 3, label: 'beat 2 (dotted quarter)' },
              ],
            },
            { label: 'Eighths', blocks: [0, 1, 2, 3, 4, 5].map((at) => ({ at, len: 1, label: 'eighth', tone: 2 as const })) },
          ],
        },
      ),
      read(
        'Simple and compound',
        'Musicians sort time signatures by how the beat divides. When each beat splits into two, the metre is **simple**. That covers 2/4, 3/4 and 4/4. When each beat splits into three, the metre is **compound**. That covers 6/8, 9/8 and 12/8 [2].',
        'For the compound ones, divide the top number by three to find the number of beats. So 6/8 has two, 9/8 has three and 12/8 has four. In this sense 6/8 is the rolling cousin of 2/4, and 12/8 is the rolling cousin of 4/4. Slow blues and 1950s ballads are often in 12/8.',
        'A piece in simple time can also borrow the compound feel for a moment. If three notes are squeezed into one ordinary beat, they are marked with a small 3 and called a **triplet** [1]. One bar of 4/4 filled with eighth-note triplets sounds just like one bar of 12/8. When a whole piece would need triplets on every beat, it is tidier to choose the compound time signature and leave out all the little 3s.',
      ),
      hear('two even, then two rolling', 'First, beats that divide into two, in 2/4. The next example has beats that divide into three.', {
        notes: 'C4:8> D4:8 E4:8> D4:8 | C4:8> D4:8 E4:8> D4:8 | C4:h',
        time: [2, 4],
        bpm: 69,
      }),
      hear('the rolling version, in 6/8', 'The beats come at the same speed as before, but now each one holds three notes.', {
        notes: 'C4:8> D4:8 E4:8 F4:8> E4:8 D4:8 | C4:8> D4:8 E4:8 F4:8> E4:8 D4:8 | C4:h.',
        time: [6, 8],
        bpm: 103.5,
      }),
      read(
        'Why 6/8 is not the same as 3/4',
        'Six eighth notes make three quarter notes, so a bar of 3/4 and a bar of 6/8 contain the same amount of music. People reasonably ask why we need both. The answer is in the grouping. In 3/4 there are three beats that split into twos: ONE and TWO and THREE and. In 6/8 there are two beats that split into threes: ONE two three FOUR five six.',
        'The beams show you which is which before you play a note. In 3/4, eighths are usually beamed in pairs or all six together. In 6/8 they are beamed in two groups of three. If you find yourself playing a 6/8 piece like a waltz, look at the beams again.',
        'Some composers enjoy switching between the two. "America" from West Side Story alternates a bar felt in two with a bar felt in three, and Spanish and Latin American music has done the same for centuries. The name for this is hemiola.',
      ),
      see(
        'The same six eighth notes grouped in two ways. Colour marks the first note of each beat.',
        'Two rows of six eighth notes. In the 3/4 row the first, third and fifth are marked as beats. In the 6/8 row the first and fourth are marked as beats.',
        {
          type: 'beats',
          counts: ['1st', '2nd', '3rd', '4th', '5th', '6th'],
          strong: [0],
          rows: [
            {
              label: '3/4',
              blocks: [0, 1, 2, 3, 4, 5].map((at) => ({ at, len: 1, label: at % 2 ? 'and' : `BEAT ${at / 2 + 1}`, tone: at % 2 ? (1 as const) : (2 as const) })),
            },
            {
              label: '6/8',
              blocks: [0, 1, 2, 3, 4, 5].map((at) => ({ at, len: 1, label: at % 3 ? '·' : `BEAT ${at / 3 + 1}`, tone: at % 3 ? (1 as const) : (2 as const) })),
            },
          ],
        },
      ),
      hear('six notes as 3/4', 'Three beats, with the eighths beamed in pairs.', { notes: 'C4:8> E4:8 G4:8> E4:8 G4:8> E4:8 | C4:h.', time: [3, 4], bpm: 96 }),
      hear('the same six notes as 6/8', 'Two beats. The notes are exactly the same, and only the accents have moved.', {
        notes: 'C4:8> E4:8 G4:8 E4:8> G4:8 E4:8 | C4:h.',
        time: [6, 8],
        bpm: 96,
      }),
      read(
        'The rhythms you will meet',
        'Three patterns cover most of what you will see. The first is three even eighths. The second is a dotted quarter, which fills a whole beat. The third is a quarter followed by an eighth, long-short, long-short, and it gives the lilt of jigs, lullabies and nursery rhymes.',
        '"Row, Row, Row Your Boat" uses them all. "Row, row" is two dotted quarters. "Row your boat" is long-short-long. "Gently down the" is long-short, long-short, and "stream" lasts for a whole bar. Sing it while you tap two beats to the bar and you have already understood 6/8.',
        'Watch the long-short figure. The quarter is exactly twice as long as the eighth. When players get tense, the eighth comes too late and too quickly, and the rhythm turns into a stiff dotted one. Think of three equal pulses, with the first two joined together.',
        'Rests follow the grouping too. A silence that lasts one whole beat is written as a dotted quarter rest, or as a quarter rest and an eighth rest. Whenever a bar looks crowded, find the fourth eighth note first. It is the second beat, and everything else fits around it.',
      ),
      hear('"Row, Row, Row Your Boat" (traditional)', 'The counts are printed below the notes. Tap on 1 and 4.', {
        notes: 'C4:q.@1 C4:q.@4 | C4:q@1 D4:8@3 E4:q.@4 | E4:q@1 D4:8@3 E4:q@4 F4:8@6 | G4:h.@1',
        time: [6, 8],
        bpm: 108,
      }),
      play('row it yourself', 'Keep two steady taps in each bar. The app checks the notes and leaves the lilt to you.', {
        notes: 'C4:q. C4:q. | C4:q D4:8 E4:q. | E4:q D4:8 E4:q F4:8 | G4:h.',
        time: [6, 8],
        bpm: 96,
      }),
      play('a rolling left-hand pattern', 'A broken chord for the left hand, with fingers 5-3-1 and then 5-2-1. Lean a little on the first note of each group of three.', {
        notes: 'C3:8 E3:8 G3:8 C3:8 E3:8 G3:8 | C3:8 F3:8 A3:8 C3:8 F3:8 A3:8 | C3:h.',
        clef: 'bass',
        time: [6, 8],
        bpm: 84,
      }),
      read(
        'How to practise it',
        'At first, count all six slowly, so that every note has its place. As soon as that is secure, change to counting only the two big beats. If you stay with six for too long, the music plods. Set the metronome to click twice in a bar, on 1 and 4, starting at about 50 clicks a minute. Walking helps too: one step per beat, with three light syllables to each step.',
      ),
    ],
    questions: [
      ask('How many beats do you usually feel in a bar of 6/8?', ['2', '6', '3'], 'There are two main beats, each made of three eighths.'),
      ask('Which note lasts for one full beat in 6/8?', ['A dotted quarter', 'A quarter', 'An eighth'], 'Three eighths add up to a dotted quarter.'),
      ask('How are eighth notes beamed in 6/8?', ['In threes', 'In twos', 'In fours'], 'The beams show the two beats.'),
      ask('What makes a metre compound?', ['Each beat divides into three', 'It has more than four beats', 'It changes during the piece'], 'In a simple metre each beat divides into two.'),
      ask('How many beats does 12/8 have?', ['4', '12', '3'], 'Divide the top number by three.'),
      ask('What is the difference between 3/4 and 6/8?', ['The grouping', 'The length of the bar', 'The speed'], 'Both hold six eighths. One has three beats of two, and the other two beats of three.'),
      ask('In the long-short rhythm of 6/8, how long is the quarter compared with the eighth?', ['Twice as long', 'Three times as long', 'The same'], 'Two pulses joined together, then one.'),
    ],
    sources: [SJ_TIME, hutchinson('meter', '4.4 Meter')],
    furtherReading: [
      mtNet(15, 'Simple and Compound Meter', 'An animated comparison of all the common time signatures.'),
      mtNet(16, 'Odd Meter', 'The next step: 5/8 and 7/8, where beats of two and three are mixed.'),
    ],
  },
}

export const BINARY_TERNARY: TheorySection = {
  title: 'Two-part and three-part form',
  body:
    'Most short pieces are built in two parts (AB) or three (ABA). Labelling the sections shows you what repeats, and ' +
    'what repeats does not need to be learned twice.',
  links: [
    { kind: 'song', songId: 'twinkle-twinkle', label: 'Twinkle, Twinkle: a clear ABA' },
    { kind: 'song', songId: 'minuet-in-g', label: 'Minuet in G: look for the sections' },
  ],
  lesson: {
    minutes: 12,
    blocks: [
      read(
        'Naming the parts',
        'In stage 3 you saw phrases pair up as question and answer. The next level is how those groups make a whole piece. The method for describing it is simple. Call the first section A. Every time new material arrives, give it the next letter. If something returns, give it its old letter. If it returns with changes, add a small mark: A′, said "A prime".',
        'Composers have only three choices once a section is over. They can repeat it, vary it or do something different. Repetition gives the listener something to hold on to, and contrast keeps it interesting. Form is the balance between the two, and the letters are just a way of keeping track.',
      ),
      read(
        'Two-part form: AB',
        '**Binary form** has two sections, and usually both are repeated, so you hear AABB. Baroque dances such as minuets, gavottes and marches are nearly all made this way. Look for the repeat sign, a double barline with two dots, somewhere near the middle of the page.',
        'What gives binary form its drive is harmony. Typically the first section travels away from the home key and stops somewhere else, often on the key of V. The second section starts there and works its way back [1]. The first half is a journey out, and the second is the journey home. That is why stopping at the repeat sign feels incomplete even when the bar is full.',
        'The two halves often share material. The second may begin with the same rhythm as the first in a different key. So do not expect B to be a complete contrast. In this form, it is more like the second half of an argument.',
      ),
      hear('a tiny binary piece: the first half', 'It starts in C. The F sharp leads it to G, and it stops there, away from home.', {
        notes: 'C4:q E4:q G4:q E4:q | D4:q F#4:q G4:h',
        bpm: 92,
      }),
      hear('the second half', 'It sets out from G and walks back to C. Now it sounds complete.', { notes: 'G4:q F4:q E4:q D4:q | E4:q D4:q C4:h', bpm: 92 }),
      read(
        'Three-part form: ABA',
        '**Ternary form** has three sections. The first is a complete statement, the second goes somewhere different, and the third brings the first back. A textbook description is "statement, digression, restatement" [2].',
        'The middle section gets its contrast in whatever way suits the piece. It may change key, or go from major to minor, or be smoother, louder, higher or busier. When A comes back it feels like coming home, and it can sound different even when the notes are the same, because of where you have been in between.',
        '"Twinkle, Twinkle, Little Star" is a miniature example. "Twinkle, twinkle, little star, how I wonder what you are" is A, and it ends on the home note. "Up above the world so high, like a diamond in the sky" is B, and it ends in the air both times. Then A returns. Many Romantic piano pieces, including nocturnes and songs without words, use the same plan on a much larger scale [2].',
      ),
      see(
        'The two plans side by side. In binary form the first part usually leaves home. In ternary form the first part is complete by itself.',
        'Two rows. Binary: A, moves away from home, then B, returns home. Ternary: A, home and complete, then B, contrast, then A, the same again.',
        {
          type: 'form',
          rows: [
            {
              label: 'Binary (each part usually repeated)',
              sections: [
                { letter: 'A', label: 'leaves home, stops on V', len: 1 },
                { letter: 'B', label: 'travels back home', len: 1, tone: 2 },
              ],
            },
            {
              label: 'Ternary',
              sections: [
                { letter: 'A', label: 'complete, ends at home', len: 1 },
                { letter: 'B', label: 'something different', len: 1, tone: 2 },
                { letter: 'A', label: 'the same again', len: 1 },
              ],
            },
          ],
        },
      ),
      hear('the A section of "Twinkle, Twinkle" (traditional)', 'It begins and ends on C. You could stop here and it would be finished.', {
        notes: 'C4:q C4:q G4:q G4:q | A4:q A4:q G4:h | F4:q F4:q E4:q E4:q | D4:q D4:q C4:h',
        bpm: 104,
      }),
      hear('the B section', 'The same two bars played twice, ending on D both times. It clearly needs something to follow.', {
        notes: 'G4:q G4:q F4:q F4:q | E4:q E4:q D4:h | G4:q G4:q F4:q F4:q | E4:q E4:q D4:h',
        bpm: 104,
      }),
      read(
        'The one in between',
        'There is a common hybrid called **rounded binary**. It has two repeated halves, like binary, but the opening tune comes back, often shortened, near the end of the second half [3]. Written in letters it looks like A, then B plus A′.',
        'How do you tell it from ternary? Look at the middle. If it is a short passage built from the same ideas that cannot stand by itself, the piece is probably rounded binary. If it is a full section with its own tune, it is probably ternary. Experts disagree about individual pieces, so do not lose sleep over it. For a pianist, the useful question is simply "what comes back, and where?"',
        '**Minuet and trio** combines both levels. The minuet is a small binary piece, and the trio is another. Then you play the minuet again, usually without its repeats. Overall it is one big ABA made of smaller forms. The instruction "da capo", or D.C., means "go back to the beginning", and "fine" marks the place to finish.',
      ),
      read(
        'Learn less by looking first',
        'Before you play a note of a new piece, take a pencil and mark the sections. Then go through again and mark bars that are identical. In a 24-bar ABA piece you may find only 16 bars to learn, and within those you may find pairs that match. People are often surprised to find that half the page is repetition.',
        'Next, mark the places that are almost the same. These are the dangerous ones. Your hands will learn the first version and then play it automatically when the second comes round. Practise the two versions next to each other, and say aloud what is different.',
        'Finally, let the form decide the order in which you work. You might start with B, because it is often harder and gets less attention. You can also begin practice sessions at different letters so that the opening is not the only part you know well. If you get lost while performing, a section letter is a safe place to jump to.',
      ),
      play('play the hardest join', 'The end of B back into A. Joins like this are where players hesitate, because they practise the sections and not the gap between them.', {
        notes: 'G4:q G4:q F4:q F4:q | E4:q E4:q D4:h | C4:q C4:q G4:q G4:q | A4:q A4:q G4:h',
        bpm: 88,
      }),
      read(
        'Giving the form a shape',
        'Once you know the map, you can help the listener to hear it. Take a small breath before a new section. Give B its own character, perhaps a different loudness or touch. When A returns, decide what it means. It can be calmer than before, or more confident. Playing it exactly as you did the first time is a choice too, as long as it is one you made.',
      ),
    ],
    questions: [
      ask('Which letters describe ternary form?', ['ABA', 'AABB', 'ABCD'], 'Statement, contrast, and the statement again.'),
      ask('In a typical binary piece, where does the first section end?', ['Away from the home chord', 'In silence', 'Always on the home chord'], 'It usually travels to V, and the second section comes back.'),
      ask('What does A′ mean?', ['A returns with changes', 'A is played louder', 'A is left out'], 'The mark shows that the section is recognisable but not identical.'),
      ask('What does D.C. tell you to do?', ['Go back to the beginning', 'Get quieter', 'Play with the pedal'], 'It stands for da capo, "from the head".'),
      ask('What comes back near the end of a rounded binary piece?', ['The opening tune', 'The B section', 'The repeat sign'], 'It is often shortened.'),
      ask('Which bars are most likely to trip you up?', ['Nearly identical ones', 'Exactly identical ones', 'The first ones'], 'Your hands learn one version and play it in both places.'),
      ask('Why mark the sections before you play?', ['To see what repeats', 'To find the tempo', 'To choose the pedal'], 'You do not have to learn repeated material twice.'),
    ],
    sources: [
      hutchinson('BinaryPrinciple', '24.6 Binary Principle'),
      hutchinson('TernaryForm', '24.7 Ternary Form'),
      hutchinson('RoundedBinary', '24.4 Rounded Binary'),
    ],
    furtherReading: [
      more('DistinguishingBetweenRoundedBinaryAndTernary', 'Distinguishing between Rounded Binary and Ternary', 'A worked example using a short Beethoven piece.'),
      OMT_FORM,
    ],
  },
}

export const NON_CHORD_TONES: TheorySection = {
  title: "Notes that don't belong to the chord",
  body:
    'Melodies constantly use notes that are not in the chord beneath them. Most simply step between chord notes or ' +
    'around them. A few lean on the beat and then resolve, and those are often the most expressive notes in the tune.',
  links: [
    { kind: 'lesson', lessonId: 'broken-C-major', label: 'Broken chords in C: hear the chord notes alone' },
    { kind: 'song', songId: 'ode-to-joy', label: 'Ode to Joy: find the passing notes' },
  ],
  lesson: {
    minutes: 13,
    blocks: [
      read(
        'The puzzle',
        'Suppose the left hand is holding a C chord: C, E and G. The right hand plays C, D, E, F, G above it. Two of those notes, D and F, are not in the chord. By rights they should sound wrong, and they do not. Why?',
        'The answer is that your ear follows the line. D is heard as a step on the way from C to E. It belongs to the journey and not to the harmony. Notes like this are called **non-chord tones**, or embellishing tones, because they decorate the notes that do belong.',
        'There is a pattern to them. Nearly always the decoration is the middle note of three. You leave a chord note, touch something else, and arrive at a chord note [1]. How you get there and how you leave give each kind its name.',
      ),
      read(
        'Passing notes and neighbour notes',
        'The two commonest kinds move only by step. A **passing note** fills the gap between two chord notes and keeps going in the same direction: C, D, E going up, or E, D, C coming down.',
        'A **neighbour note** steps away and comes straight back: G, A, G, or G, F sharp, G. The first is an upper neighbour and the second a lower neighbour. Lower neighbours are often raised so that they sit only a half step away, and this explains a good many of the accidentals you see in fast passages.',
        'These notes usually fall between the beats or on weak beats, so they go by lightly. When you play them, let them be light. Giving them the same weight as the chord notes makes a melody sound like a scale exercise.',
        'Sometimes there are two steps to fill and not one. Between G and the C above it lie A and B, and over a C chord the line can simply run through both. Two passing notes in a row are perfectly normal. Scales in real pieces are mostly this: a few chord notes on the beats, with passing notes strung between them.',
      ),
      hear('passing notes', 'The left hand holds a C chord. D is not in it, but it connects C and E smoothly in both directions.', {
        notes: 'C5:q D5:q@passing E5:q D5:q@passing | C5:w',
        left: 'C3+E3+G3:w | C3+E3+G3:w',
        bpm: 80,
      }),
      hear('neighbour notes', 'The line leaves G and returns to it, first from above and then from below. The lower neighbour is F sharp, a half step away.', {
        notes: 'G4:q A4:q@upper G4:q F#4:q@lower | G4:w',
        left: 'C3+E3+G3:w | C3+E3+G3:w',
        bpm: 80,
      }),
      see(
        'A C chord with its decorations. The chord notes are the stepping stones, and everything else leads to one of them.',
        'Piano keys from C to C. C, E, G and the upper C are marked as chord notes. D and F are marked passing. A is marked neighbour.',
        {
          type: 'keyboard',
          from: 'C4',
          to: 'C5',
          marks: [
            { note: 'C4', label: 'C/chord' },
            { note: 'D4', label: 'D/pass', tone: 2 },
            { note: 'E4', label: 'E/chord' },
            { note: 'F4', label: 'F/pass', tone: 2 },
            { note: 'G4', label: 'G/chord' },
            { note: 'A4', label: 'A/near', tone: 3 },
            { note: 'C5', label: 'C/chord' },
          ],
        },
      ),
      hear('a plain line', 'Only chord notes: C, then G7, then C. It is correct and rather stiff.', {
        notes: 'E4:h G4:h | F4:h D4:h | C4:w',
        left: 'C3+E3+G3:w | B2+F3+G3:w | C3+E3+G3:w',
        bpm: 84,
      }),
      hear('the same line, decorated', 'Passing notes fill the gaps and neighbour notes circle the long notes. The skeleton is still there.', {
        notes: 'E4:q F4:q G4:8 A4:8 G4:q | F4:q E4:q D4:8 E4:8 D4:q | C4:w',
        left: 'C3+E3+G3:w | B2+F3+G3:w | C3+E3+G3:w',
        bpm: 84,
      }),
      read(
        'Leaning notes',
        'Some non-chord tones do not hide between the beats. An **appoggiatura** arrives by a leap, lands on a strong part of the beat, clashes with the chord, and then moves by step to a note that fits [1]. The name comes from the Italian for "to lean".',
        'This is where a great deal of the feeling in Romantic melody comes from. The clash creates a small ache and the resolution relieves it. Play it like the two-note slur from stage 2: weight on the first note and release on the second. If you play the resolution louder, the effect is ruined.',
        'You will meet the related **suspension** in stage 5. There the clashing note is held over from the previous chord and does not arrive by a leap. The lean and the release are the same.',
        'To spot a leaning note in a score, look at the strong beats. Ask of each melody note there whether it belongs to the chord below. When one does not, and the very next note is a step lower or higher and does belong, you have found one. Mark it with a small arrow pointing to its resolution. Those few arrows are often the best guide to phrasing on the page.',
      ),
      hear('a note that leans', 'In the second bar the chord is G. The E does not belong to it, so it presses down and then relaxes to D.', {
        notes: 'E4:h C4:h | E4:h>@lean D4:h@release | C4:w',
        left: 'C3+E3+G3:w | B2+D3+G3:w | C3+E3+G3:w',
        bpm: 72,
      }),
      read(
        'Arriving early, and staying put',
        'An **anticipation** is a note of the next chord that comes too soon. Just before the last chord of a hymn or a minuet, the melody often slips in the home note a moment early, while the left hand is still on V. Then both agree. Pop singers do the same thing all the time.',
        'A **pedal point** is the opposite idea. One note, usually in the bass, stays the same while the chords above it change, whether or not it fits them [1]. It takes its name from the organ, where a foot can hold a low note indefinitely, and has nothing to do with the piano\'s sustain pedal. Over the home note it sounds settled, like a drone. Over the fifth note of the key it builds suspense.',
        'Bagpipe music is built on a pedal point from start to finish, and the long build-up before a big return in a classical piece often stands on one. If the same low note keeps coming back under changing harmonies, do not try to squeeze it into every chord. Name the chords above it and treat the bass separately.',
      ),
      hear('an anticipation', 'The C at the end of the first bar belongs to the chord that has not arrived yet.', {
        notes: 'D4:h. C4:q@early | C4:w',
        left: 'B2+D3+G3:w | C3+E3+G3:w',
        bpm: 76,
      }),
      hear('a pedal point', 'The bass stays on C while the chords change to F and G and back again.', {
        notes: 'C4+E4+G4:h@C C4+F4+A4:h@F | B3+D4+G4:h@G C4+E4+G4:h@C',
        left: 'C3:w | C3:w',
        bpm: 72,
      }),
      play('decorate the skeleton', 'The decorated melody from above. Make the chord notes sing and let the others pass lightly. The chord notes are E and G, then F and D, then C.', {
        notes: 'E4:q F4:q G4:8 A4:8 G4:q | F4:q E4:q D4:8 E4:8 D4:q | C4:w',
        bpm: 76,
      }),
      read(
        'How this helps you',
        'It makes music quicker to learn. When a bar looks crowded, find the chord and circle the notes that belong to it. What is left is usually just steps between them, and your hand can stay in the chord\'s position.',
        'It makes harmony easier to name. If you try to build a chord from every note in the bar, you will get nonsense. Ignore the passing notes first. And it gives you a way to improvise: play the notes of a chord slowly, then start filling the gaps by step. You will sound as if you know exactly what you are doing.',
      ),
    ],
    questions: [
      ask('Over a C chord the melody plays E, F, G. What is the F?', ['A passing note', 'A neighbour note', 'A chord note'], 'It steps through in one direction between two chord notes.'),
      ask('Over a C chord the melody plays G, A, G. What is the A?', ['A neighbour note', 'A passing note', 'A pedal point'], 'It steps away and comes straight back.'),
      ask('How does an appoggiatura arrive?', ['By a leap', 'By a step', 'It is held over'], 'It leaps in, clashes on a strong part of the beat, and resolves by step.'),
      ask('Which note is louder, an appoggiatura or its resolution?', ['The appoggiatura', 'The resolution', 'They are equal'], 'Lean on the clash and release into the resolution.'),
      ask('What is an anticipation?', ['A note of the next chord, early', 'A note held too long', 'A repeated bass note'], 'The melody gets there before the harmony.'),
      ask('What does a pedal point do?', ['Stays the same while chords change', 'Holds the sustain pedal down', 'Steps between chord notes'], 'It is usually in the bass.'),
      ask('What should you do first when naming the chord in a busy bar?', ['Set aside the passing notes', 'Count every note as part of the chord', 'Look only at the highest note'], 'The decorations are not part of the harmony.'),
    ],
    sources: [omt('embellishing-tones', 'Embellishing Tones')],
    furtherReading: [
      mtNet(53, 'Nonharmonic Tones', 'An animated tour of the same notes, including the rarer escape tone.'),
      more('Suspension', 'Suspension', 'A closer look at the held kind of leaning note, with examples.'),
    ],
  },
}

export const TEXTURE: TheorySection = {
  title: 'Texture: who has the tune?',
  body:
    'Texture describes how many lines are sounding and how they relate: one alone, a tune with support, chords moving ' +
    'together, or several tunes at once. Knowing which it is tells you what to bring out.',
  links: [
    { kind: 'song', songId: 'frere-jacques', label: 'Frère Jacques: one line alone' },
    { kind: 'lesson', lessonId: 'accomp-alberti-C', label: 'Practise an Alberti bass accompaniment' },
    { kind: 'song', songId: 'j-s-bach-invention-no-1-in-c-major-bwv-772', label: 'Bach: Invention No. 1, two equal voices' },
  ],
  lesson: {
    minutes: 12,
    blocks: [
      read(
        'The same tune in different clothes',
        'A pianist is a whole ensemble. Ten fingers may be playing one line, or a singer and a guitarist, or a choir, or two people in conversation. The way these layers are put together is called **texture**. It covers how many voices there are and how they interact [1].',
        'The word **voice** here means any single line of music, whoever or whatever plays it. Even when nobody is singing, musicians speak of the top voice or the bass voice.',
        'There are four textures to recognise. To make them easy to compare, most of the examples in this lesson use the opening of "Ode to Joy", slightly shortened. The last one uses a round.',
      ),
      read(
        'One line alone',
        '**Monophony** is a single line with no accompaniment. It may be played by one hand, or by both hands an octave apart, which still counts as one line. Unaccompanied singing is monophonic, however many people sing the same tune.',
        'It is the most exposed texture. There is no harmony to lean on, so the shape of the line has to carry everything. Composers often use it for a striking opening or a moment of quiet.',
        'Practising in this texture is valuable even when the piece is not written that way. Play the melody alone and ask whether it has a direction, a high point and places to breathe. Whatever is missing will not be cured by adding chords underneath.',
      ),
      hear('one line (Beethoven)', 'Nothing but the tune.', { notes: 'E4:q E4:q F4:q G4:q | G4:q F4:q E4:q D4:q | C4:w', bpm: 96 }),
      read(
        'A tune with accompaniment',
        'This is by far the most common texture in piano music. One voice has the melody, and the rest supports it with harmony and rhythm. It is a kind of **homophony**, which means that there is one main line and everything else is in its service.',
        'The accompaniment can take many forms: block chords, broken chords, a waltz bass, or the rocking pattern called an Alberti bass. What they share is that nobody goes home humming them.',
        'Your main job is balance. The melody should be clearly louder than the accompaniment, by more than you think, because low notes on a piano are naturally thick and carry well. A good test is to record yourself. From the bench you know where the tune is. A recording tells you whether anyone else can find it.',
        'Here is an exercise for it. Play the left hand on the surface of the keys without making any sound, while the right hand plays the tune at full strength. Then let the left hand just begin to speak. Most people find that the result is the best balance they have ever produced, and that it feels lopsided. Get used to the lopsided feeling.',
        'It also matters which accompaniment notes you favour. The lowest note of each pattern is the bass line and deserves a little more than the rest. The notes between bass and melody are filling, and they can nearly disappear.',
      ),
      hear('melody and accompaniment', 'The left hand rocks quietly under the tune. Notice how much softer it is.', {
        notes: '!f E5:q E5:q F5:q G5:q | G5:q F5:q E5:q D5:q | C5:w',
        left: '!p C3:8 G3:8 E3:8 G3:8 C3:8 G3:8 E3:8 G3:8 | B2:8 G3:8 D3:8 G3:8 B2:8 G3:8 D3:8 G3:8 | C3+E3+G3:w',
        bpm: 96,
      }),
      read(
        'Chords moving together',
        'In the second kind of homophony, all the voices move at the same time, with a new chord for almost every melody note. It is called **homorhythm**, or chorale texture, after the hymns that use it [1].',
        'The melody is usually the top note of each chord, so it is under your weakest fingers. Lean the hand very slightly towards the little finger and let the inner notes be gentle. Practise by playing the top note firmly and the rest of the chord silently touching the keys, and then let the lower notes sound as quietly as you can.',
        'Keep the chords together, too. If the notes of a chord arrive one after another by accident, the hymn turns into a strum.',
      ),
      hear('block chords', 'Every note of the tune has its own chord. The top notes still have to sing.', {
        notes: 'G4+C5+E5:q G4+C5+E5:q A4+C5+F5:q C5+E5+G5:q | B4+D5+G5:q B4+D5+F5:q G4+C5+E5:q G4+B4+D5:q | E4+G4+C5:w',
        left: 'C3:q C3:q F3:q E3:q | G3:q G3:q C3:q G2:q | C3:w',
        bpm: 88,
      }),
      read(
        'Several tunes at once',
        '**Polyphony** has two or more independent lines, each with its own shape and rhythm, that fit together into harmony. A round is the simplest example: everyone sings the same tune and starts at different times. Bach\'s inventions and fugues are the high point of it.',
        'Here there is no accompaniment. Both hands are soloists. When a new voice enters with the theme, bring it forward so that the listener notices, and then let it step back as the other one answers.',
        'Polyphony is hard to practise as a lump. Learn each voice by itself until you could sing it. Then put them together, and choose one voice to listen to all the way through. Next time, follow the other. Being able to move your attention from one to the other is the skill you are really training.',
      ),
      hear('two tunes at once: "Frère Jacques" as a round (traditional)', 'The left hand enters two bars later with the same tune, while the right hand moves on.', {
        notes: 'C5:q D5:q E5:q C5:q | C5:q D5:q E5:q C5:q | E5:q F5:q G5:h | E5:q F5:q G5:h',
        left: 'r:w | r:w | C3:q D3:q E3:q C3:q | C3:q D3:q E3:q C3:q',
        bpm: 100,
      }),
      see(
        'Who is in front? In accompaniment the roles stay fixed. In a round they change as each voice enters.',
        'Two diagrams in one. With accompaniment, the right hand is labelled tune throughout and the left hand support throughout. In the round, the right hand has the tune first, then continues; the left hand waits, then enters with the tune.',
        {
          type: 'timeline',
          length: 8,
          lanes: [
            { label: 'Tune: RH', spans: [{ from: 0, to: 8, label: 'melody, in front all the way', tone: 2 }] },
            { label: 'Tune: LH', spans: [{ from: 0, to: 8, label: 'accompaniment, always behind' }] },
            {
              label: 'Round: RH',
              spans: [
                { from: 0, to: 4, label: 'enters, in front', tone: 2 },
                { from: 4, to: 8, label: 'continues, steps back' },
              ],
            },
            { label: 'Round: LH', spans: [{ from: 4, to: 8, label: 'enters, now in front', tone: 2 }] },
          ],
        },
      ),
      play('a quiet Alberti bass', 'Left hand alone. Keep the fingers close to the keys and play as softly and evenly as you can. Once it runs by itself, hum the tune over the top.', {
        notes: 'C3:8 G3:8 E3:8 G3:8 C3:8 G3:8 E3:8 G3:8 | B2:8 G3:8 D3:8 G3:8 B2:8 G3:8 D3:8 G3:8 | C3:w',
        clef: 'bass',
        bpm: 66,
      }),
      play('the second voice of the round', 'Play this in the left hand. When it is secure, start the round with your right hand and bring the left hand in after two bars.', {
        notes: 'C3:q D3:q E3:q C3:q | C3:q D3:q E3:q C3:q | E3:q F3:q G3:h | E3:q F3:q G3:h',
        clef: 'bass',
        bpm: 84,
      }),
      read(
        'Reading the texture before you play',
        'Most pieces move between textures, and the change is often the event that marks a new section. When you open a new score, ask of every few bars: where is the tune, and what is everything else doing? The melody is not always on top. In Schumann\'s "The Happy Farmer", it is in the left hand.',
        'Mark the tune in colour if it moves around. Then practise it alone, as if it were a song, before you add anything. You cannot bring out a line that you have never heard by itself.',
      ),
    ],
    questions: [
      ask('What is monophony?', ['A single line alone', 'A tune with chords', 'Two tunes at once'], 'Both hands playing the same tune in octaves still counts as one line.'),
      ask('Which texture is most common in piano music?', ['Melody and accompaniment', 'Monophony', 'Polyphony'], 'One voice leads and the rest support it.'),
      ask('What kind of texture does a round have?', ['Polyphony', 'Monophony', 'Homorhythm'], 'The voices are independent lines that overlap.'),
      ask('In chorale texture, where is the tune usually found?', ['In the top note of each chord', 'In the bass', 'In the middle'], 'It lies under the weaker fingers, so it needs a little help.'),
      ask('Why must the left hand be so much softer in an accompaniment?', ['Low notes carry strongly', 'It has fewer notes', 'It plays more slowly'], 'Without care the bass will cover the tune.'),
      ask('What does "voice" mean in this lesson?', ['Any single line of music', 'A singer', 'The right hand'], 'Instrumental lines are called voices too.'),
      ask('In a piece with two equal voices, which should be brought out?', ['The one entering with the theme', 'Always the right hand', 'Always the lower one'], 'The lead passes from one voice to the other.'),
    ],
    sources: [omt('texture', 'Texture')],
    furtherReading: [
      {
        title: 'Wikipedia: Texture (music)',
        url: 'https://en.wikipedia.org/wiki/Texture_(music)',
        note: 'More kinds of texture, with short score examples.',
      },
      {
        title: 'IMSLP: free scores',
        url: 'https://imslp.org/',
        note: "Look up Schumann's Album for the Young and name the texture of each piece.",
      },
    ],
  },
}
