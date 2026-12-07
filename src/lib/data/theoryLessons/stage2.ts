import type { TheorySection } from '../guide'
import { hutchinson, more, mtNet, omt, OMT_NOTATION, SJ_PITCH, SJ_STYLE, SJ_TIME } from './sources'
import { ask, hear, play, read, see } from './types'

export const MAJOR_SCALE: TheorySection = {
  title: 'How a major scale is built',
  body:
    'Every major scale is the same pattern of steps started on a different key: whole, whole, half, whole, whole, ' +
    'whole, half. Sharps and flats are simply what it takes to keep that pattern in place.',
  links: [
    { kind: 'lesson', lessonId: 'scale-C-major', label: 'Practise the C major scale' },
    { kind: 'lesson', lessonId: 'scale-G-major', label: 'Practise the G major scale' },
    { kind: 'scale', root: 'D', type: 'major', label: 'D major in the scale library' },
  ],
  lesson: {
    minutes: 14,
    blocks: [
      read(
        'A scale is a pattern, not a list of notes',
        'Play the white keys from one C up to the next. It sounds complete and familiar, and the last note feels like arriving home. Now play the white keys from D up to the next D. You used the same keys, yet it no longer sounds like a major scale. Something about the starting place matters.',
        'What changed is the order of the steps. The white keys are not evenly spaced: E to F and B to C are half steps, and all the other neighbours are whole steps. Starting on C puts those two half steps in one position, and starting on D puts them somewhere else. Your ear notices the position of the half steps far more than it notices the actual notes.',
        'Going up from C, the distances are whole, whole, half, whole, whole, whole, half. That order **is** the major scale. Any key on the piano can be the starting note, and as long as you keep those distances in that order, the result will sound major.',
      ),
      see(
        'C major. The two half steps fall between notes 3 and 4 and between notes 7 and 8.',
        'Piano keys from C to C numbered one to eight. The arcs read whole, whole, half, whole, whole, whole, half.',
        {
          type: 'keyboard',
          from: 'C4',
          to: 'C5',
          marks: [
            { note: 'C4', label: 'C/1', tone: 3 },
            { note: 'D4', label: 'D/2' },
            { note: 'E4', label: 'E/3' },
            { note: 'F4', label: 'F/4' },
            { note: 'G4', label: 'G/5' },
            { note: 'A4', label: 'A/6' },
            { note: 'B4', label: 'B/7' },
            { note: 'C5', label: 'C/8', tone: 3 },
          ],
          arcs: [
            { from: 'C4', to: 'D4', label: 'W' },
            { from: 'D4', to: 'E4', label: 'W' },
            { from: 'E4', to: 'F4', label: 'H' },
            { from: 'F4', to: 'G4', label: 'W' },
            { from: 'G4', to: 'A4', label: 'W' },
            { from: 'A4', to: 'B4', label: 'W' },
            { from: 'B4', to: 'C5', label: 'H' },
          ],
        },
      ),
      read(
        'Two matching halves',
        'Seven steps in a row are awkward to remember, but there is a shortcut. Split the eight notes into two groups of four. The lower group is C, D, E, F, and its steps are whole, whole, half. The upper group is G, A, B, C, and its steps are whole, whole, half as well. A whole step joins the two groups. A four-note group like this is called a **tetrachord** [1].',
        'So there is only one small pattern to learn, whole, whole, half. You play it, move up a whole step, and play it again. Try it with your left hand on the lower four notes and your right hand on the upper four. You can feel that both hands are doing the same thing in a different place.',
      ),
      hear(
        'the two halves of C major',
        'Each bar is whole, whole, half. The second bar sounds like an answer to the first, at a higher pitch.',
        { notes: 'C4:q D4:q E4:q F4:q | G4:q A4:q B4:q C5:q', bpm: 92 },
      ),
      read(
        'Why G major needs F sharp',
        'Now build the scale on G by following the recipe. The lower group is G, then a whole step to A, a whole step to B and a half step to C. All of those are white keys, so nothing needs adjusting. A whole step up from C gives D, where the second group begins.',
        'From D, a whole step gives E. The next whole step is the interesting one. One half step above E is F, so a whole step above E is F sharp. Then a half step takes you to G, and you are home. The sharp was not a decoration or a rule to memorise. It was the only way to keep the pattern going.',
        'You can hear what happens without it. Play the G scale with an ordinary F and the ending goes slack, because F is a whole step below G and does not pull towards it. The seventh note of a major scale sits just a half step below the top, close enough that the ear wants it to move. It is called the **leading tone** because it leads you home.',
      ),
      see(
        'G major. The last group needs F sharp, because F natural would be only a half step above E.',
        'Piano keys from G to G. G, A, B, C, D, E, F sharp and G are marked. F sharp is highlighted.',
        {
          type: 'keyboard',
          from: 'G4',
          to: 'G5',
          marks: [
            { note: 'G4', label: 'G', tone: 3 },
            { note: 'A4', label: 'A' },
            { note: 'B4', label: 'B' },
            { note: 'C5', label: 'C' },
            { note: 'D5', label: 'D' },
            { note: 'E5', label: 'E' },
            { note: 'F#5', label: 'F♯', tone: 2 },
            { note: 'G5', label: 'G', tone: 3 },
          ],
          arcs: [
            { from: 'G4', to: 'A4', label: 'W' },
            { from: 'A4', to: 'B4', label: 'W' },
            { from: 'B4', to: 'C5', label: 'H' },
            { from: 'C5', to: 'D5', label: 'W' },
            { from: 'D5', to: 'E5', label: 'W' },
            { from: 'E5', to: 'F#5', label: 'W' },
            { from: 'F#5', to: 'G5', label: 'H' },
          ],
        },
      ),
      hear(
        'G to G without the sharp, then with it',
        'In the first version the end of the scale sags. In the second, F sharp leans into the top G.',
        { notes: 'G4:8 A4:8 B4:8 C5:8 D5:8 E5:8 F5:8 G5:8 | G4:8 A4:8 B4:8 C5:8 D5:8 E5:8 F#5:8 G5:8 | G5:w', bpm: 84 },
      ),
      read(
        'Why the note is called F sharp and not G flat',
        'F sharp and G flat are the same key on the piano, so why does it matter which name we use? Because a major scale uses every letter once and never skips one [1]. G, A, B, C, D, E, F sharp, G has one of each letter. If we wrote G flat there would be two kinds of G and no F at all.',
        'This is a practical matter for reading. On the staff, a scale with one of each letter climbs neatly, line, space, line, space. Spelled the other way it would stall on one line and then jump. The one-of-each rule is also a quick way to check your work: if a letter is missing or doubled, the spelling is wrong somewhere.',
        'Some scales need flats for the same reason. Start on F and the lower group should be F, G, A and then a half step up. A half step above A is the black key. We already have an A, so it has to be called B flat.',
      ),
      read(
        'From scale to key signature',
        'If a piece is made from the notes of G major, nearly every F in it will be F sharp. Writing the sharp every time would be tiresome to write and to read, so it goes once at the start of each line, as a **key signature** [2]. A key signature is really a summary of the scale the piece is built from.',
        'When a piece is "in G major", it means two things. It mostly uses the notes of that scale, and G is the note that feels like home. The next section in this stage, on key signatures, gives the order in which sharps and flats arrive.',
        'There is a pleasant pattern hidden in what you have just done. The upper half of C major is G, A, B, C, and that is exactly the lower half of G major. The upper half of G major, D, E, F sharp, G, is in turn the lower half of D major. Each new scale keeps half of the previous one and adds one sharp. Keep going and you travel right round the **circle of fifths**.',
      ),
      play('build G major yourself', 'Say "whole, whole, half" for the first four notes, "whole" to cross over, and "whole, whole, half" again. Right-hand fingers: 1 2 3 1 2 3 4 5.', {
        notes: 'G4:q A4:q B4:q C5:q | D5:q E5:q F#5:q G5:q',
        key: 'G',
        bpm: 80,
      }),
      play(
        'now D major',
        'Try to work this one out from the pattern before you read it. It needs two sharps, one in each half. The fingering is the same as for G.',
        { notes: 'D4:q E4:q F#4:q G4:q | A4:q B4:q C#5:q D5:q', key: 'D', bpm: 80 },
      ),
      read(
        'What to do next',
        'Choose one new starting note a week and work the scale out from the pattern, without looking it up. It is slow at first, and that is fine, because working it out is what makes it stick. Then check yourself in the scale library. After four or five scales you will find that you know the answer before you have finished counting.',
      ),
    ],
    questions: [
      ask(
        'What is the pattern of a major scale?',
        ['W W H W W W H', 'W H W W H W W', 'W W W H W W H'],
        'Whole, whole, half, then a whole step across, then whole, whole, half.',
      ),
      ask('Between which notes of a major scale are the half steps?', ['3 and 4, 7 and 8', '2 and 3, 5 and 6', '4 and 5, 7 and 8'], 'Each four-note half ends with a half step.'),
      ask('Why does G major contain F sharp?', ['A whole step above E is F♯', 'G major needs one black key', 'F does not fit on the staff'], 'The pattern asks for a whole step after E, and F natural is only a half step away.'),
      ask('Which is the fourth note of F major?', ['B♭', 'B', 'A♯'], 'A half step above A is needed, and the letter A has been used, so it is written B flat.'),
      ask('What is the seventh note of D major?', ['C♯', 'C', 'D♭'], 'The seventh note sits a half step below the top D and uses the letter C.'),
      ask('Why is the seventh note called the leading tone?', ['It pulls up to the home note', 'It comes first in the scale', 'It is the loudest note'], 'It is only a half step below home, so the ear expects it to go there.'),
      ask(
        'D, E, G♭, G, A, B, D♭, D. What is wrong with this D major scale?',
        ['Letters are skipped and doubled', 'It starts on the wrong note', 'It has too few notes'],
        'The keys are right, but F and C are missing. It should be spelled with F sharp and C sharp.',
      ),
    ],
    sources: [hutchinson('TheMajorScale', '2.2 The Major Scale'), SJ_PITCH],
    furtherReading: [
      mtNet(21, 'The Major Scale', 'Builds two more scales step by step with animation.'),
      more('MajorKeySignatures', 'Major Key Signatures', 'All fifteen major key signatures and how the circle of fifths organises them.'),
    ],
  },
}

export const EIGHTHS: TheorySection = {
  title: 'Eighth notes, rests and ties',
  body:
    'An eighth note lasts half a beat, so two of them share one count: "1 and". Rests are silences you count just as ' +
    'carefully as notes, and a tie joins two notes into one longer sound.',
  links: [
    { kind: 'rhythm', level: 2, label: 'Rhythm trainer, level 2' },
    { kind: 'quiz', mode: 'rhythm-dictation', level: 2, label: 'Quiz: hear a rhythm, pick its notation' },
  ],
  lesson: {
    minutes: 12,
    blocks: [
      read(
        'Splitting the beat',
        'So far one count has been the smallest unit: a quarter note gets one beat and you say one number. Music soon needs something quicker. An **eighth note** lasts half as long as a quarter note, so two of them fit into one beat.',
        'To count them, keep the numbers exactly where they were and put the word "and" halfway between: "1 and 2 and 3 and 4 and". In books the "and" is usually written as a plus sign or an ampersand. The numbers are where your foot taps down. The "ands" are where your foot is at the top of its movement.',
        'That picture of the foot is useful, because it shows that the beat does not speed up when eighth notes arrive. The foot keeps going at the same pace and you simply play on the way up as well as on the way down. Most rhythm trouble with eighth notes comes from letting the beat itself rush.',
        'There is a simple way to prove it to yourself. Set the metronome to a slow 60 and play one note on every click for a few bars. Then, without touching the metronome, play two notes to each click. If the second note of each pair lands exactly halfway, the clicks feel calm. If it comes early, there is a small wait before the next click, and that wait is the sign of rushing.',
      ),
      see(
        'One bar of 4/4. Both rows take the same time. The eighth notes just fill each beat with two sounds.',
        'A bar divided into eight counts, one and two and three and four and. The top row has four quarter notes, each two counts wide. The bottom row has eight eighth notes, each one count wide.',
        {
          type: 'beats',
          counts: ['1', '&', '2', '&', '3', '&', '4', '&'],
          strong: [0, 2, 4, 6],
          rows: [
            { label: 'Quarters', blocks: [0, 2, 4, 6].map((at) => ({ at, len: 2, label: 'quarter' })) },
            { label: 'Eighths', blocks: [0, 1, 2, 3, 4, 5, 6, 7].map((at) => ({ at, len: 1, label: 'eighth', tone: 2 as const })) },
          ],
        },
      ),
      read(
        'What eighth notes look like',
        'A single eighth note looks like a quarter note with a small **flag** on its stem. When two or more come together, the flags are usually replaced by a thick bar called a **beam** that joins the stems.',
        'Beams are not just tidier. They group the notes so that you can see where the beats are. Two beamed eighths normally make one beat, and you can read them as a single shape, "1 and", in the same way that you read a short word without spelling it. Sometimes four are beamed together across two beats. It is worth training your eye to look for beats and not to count individual notes.',
      ),
      hear('quarters and eighths mixed', 'Count the numbers and "ands" printed below the notes. Keep your foot steady while the notes change speed.', {
        notes: 'C4:q@1 C4:q@2 D4:8@3 E4:8@& F4:q@4 | G4:8@1 F4:8@& E4:8@2 D4:8@& C4:h@3',
        bpm: 76,
      }),
      read(
        'Silence is counted too',
        'A **rest** is a measured silence. Every note length has a matching rest that lasts exactly as long [1]. The quarter rest is a zigzag, worth one beat. The eighth rest is a slanted stroke with one small knob at the top, worth half a beat.',
        'The half rest and the whole rest are both small black rectangles, and they are easy to mix up. The half rest sits on top of the middle line of the staff. The whole rest hangs below the line above it. The whole rest has a special extra job: it can mean "silent for this entire bar" in any time signature.',
        'On the piano a rest is something you do. A key that is still held down is still sounding, so a rest means lifting your finger at the right moment. Try saying "off" or "rest" aloud on that count until the lift becomes as definite as a note. Piano music has two hands on two staves, and a rest may apply to one hand only while the other carries on [1].',
      ),
      hear('notes answered by rests', 'The silences fall on beats 2 and 4 in the first bar. In the second bar, a short rest takes the place of the "and" after 1.', {
        notes: 'C4:q@1 r:q E4:q@3 r:q | G4:8@1 r:8 G4:8@2 F4:8@& E4:q@3 C4:q@4',
        bpm: 80,
      }),
      read(
        'Ties: two notes, one sound',
        'A **tie** is a curved line that joins two note heads of the same pitch. You play the first one and keep holding through the second. The two lengths are added together, and the second note is not struck again [1].',
        'Why not just write a longer note? One reason is the barline. If a sound begins on beat 4 and lasts for two beats, half of it belongs to the next bar, and no single note can cross a barline. So it is written as two notes tied together. The other reason is clarity inside the bar. A tie can make it easier to see where the beats fall.',
        'When you count a tie, keep saying the numbers while the key is down. "Four, one" is spoken in full, though only "four" is played. A slight pulse of the voice on the silent "one" helps you feel where the new bar starts.',
        'Watch for ties in the middle of a chord as well. Sometimes only one note of a chord is tied, and the others are played again. Each tie belongs to one note head, so look at which heads the curve actually joins.',
      ),
      see(
        'The G starts on beat 4 and is tied over the barline, so it sounds for two beats but is struck only once.',
        'Two bars. Notes on beats one, two and three of the first bar. A long block starts on beat four and continues through beat one of the second bar. The last notes fall on beats two and three, and the final one lasts two beats.',
        {
          type: 'beats',
          counts: ['1', '2', '3', '4', '1', '2', '3', '4'],
          strong: [0, 4],
          rows: [
            {
              label: 'You hear',
              blocks: [
                { at: 0, len: 1, label: 'C' },
                { at: 1, len: 1, label: 'D' },
                { at: 2, len: 1, label: 'E' },
                { at: 3, len: 2, label: 'G (tied)', tone: 2 },
                { at: 5, len: 1, label: 'E' },
                { at: 6, len: 2, label: 'C' },
              ],
            },
          ],
        },
      ),
      hear('a tie across the barline', 'This is the music from the diagram. Count aloud and notice that nothing is struck on the first beat of bar 2.', {
        notes: 'C4:q@1 D4:q@2 E4:q@3 G4:q~@4 | G4:q@(1) E4:q@2 C4:h@3',
        bpm: 84,
      }),
      play('eighths and a tie', 'Clap it once while counting, then play. The app waits for you and checks only the notes, so keep the count going yourself.', {
        notes: 'E4:8@1 E4:8@& F4:q@2 G4:q@3 G4:q~@4 | G4:q@(1) F4:8@2 E4:8@& D4:q@3 C4:q@4',
        bpm: 72,
      }),
      read(
        'How to practise rhythm',
        'When a rhythm will not settle, take the pitches away. Tap it on the closed lid or on your knee while counting aloud, and bring the notes back only when the tapping is easy. Counting aloud feels childish and works extremely well, because your voice cannot skip a beat without your noticing.',
        'Choose a tempo at which the quickest notes are comfortable, and start everything at that speed. It is tempting to begin at a pace that suits the long notes and then stumble when the eighths appear.',
      ),
    ],
    questions: [
      ask('How many eighth notes fill one bar of 4/4?', ['8', '4', '16'], 'There are four beats with two eighth notes in each.'),
      ask('What do you say on the second eighth note of beat 3?', ['"and"', '"three"', '"four"'], 'The number is on the beat and "and" is halfway to the next one.'),
      ask('What should happen to the beat when eighth notes begin?', ['It stays the same', 'It doubles in speed', 'It slows down'], 'You play more notes per beat. The beat itself does not change.'),
      ask('A quarter note is tied to a half note. How long is the sound?', ['3 beats', '2 beats', '1 beat'], 'Add them together: one plus two.'),
      ask('What do you do at the second note of a tie?', ['Keep holding', 'Play it again', 'Let go'], 'Only the first note is struck.'),
      ask('Which rest hangs below a line?', ['The whole rest', 'The half rest', 'The quarter rest'], 'The whole rest hangs down, and the half rest sits on top of its line.'),
      ask('Why does a rest need an action from a pianist?', ['The key must be released', 'The pedal must go down', 'The next note gets louder'], 'A key that is still down is still sounding.'),
    ],
    sources: [SJ_TIME],
    furtherReading: [
      mtNet(11, 'Note Duration', 'Shows how each kind of note divides into the next, with animation.'),
      mtNet(13, 'Rest Duration', 'The matching rests, side by side with the notes.'),
      mtNet(14, 'Dots and Ties', 'Covers ties again and gives a preview of dotted notes in stage 3.'),
    ],
  },
}

export const SLURS: TheorySection = {
  title: 'Slurs, accents and phrase marks',
  body:
    'A slur joins different notes into one smooth gesture, and a long one marks a whole musical sentence. Accents and ' +
    'tenuto lines pick out single notes. Together they show where the music breathes.',
  links: [
    { kind: 'song', songId: 'ode-to-joy', label: 'Ode to Joy: shape each four-bar phrase' },
    { kind: 'song', songId: 'jingle-bells', label: 'Jingle Bells: try gentle accents on beat 1' },
  ],
  lesson: {
    minutes: 12,
    blocks: [
      read(
        'A curved line can mean two things',
        'You have met the tie, a curve between two notes of the same pitch that turns them into one long note. A **slur** looks almost the same but joins notes of different pitches, and it means "play these smoothly connected" [1].',
        'To tell them apart, look at what is at each end of the curve. If the two notes are neighbours on the same line or space, it is a tie, and you hold. If the pitch changes anywhere under the curve, it is a slur, and you play every note. A curve that covers three or more notes is always a slur.',
      ),
      hear('a tie, then a slur', 'Bar 1 has a tie, so you hear one long G. Bar 2 has a slur over two different notes, so you hear both, joined.', {
        notes: 'G4:h~ G4:h | ( G4:h E4:h ) ',
        bpm: 76,
      }),
      read(
        'What a slur asks your hand to do',
        'A singer takes one breath and sings several notes on it. A violinist draws one bow stroke through several notes. Under a slur, only the first note has a clear start of its own, and the rest flow out of it [2]. A slur on the piano imitates that. Since every piano note is a separate hammer blow, we create the impression by joining the notes and grading their loudness.',
        'A slur therefore tells you about three moments. At the start, the hand drops in and gives the first note a little weight. In the middle, the keys overlap as in any legato. At the end, the last note is light and the hand lifts, leaving a tiny gap before whatever comes next. That lift is as much a part of the slur as the smoothness.',
        'The gap takes its time from the end of the last note. It must not delay the next one. This is the same idea as staccato: release early, arrive on time.',
        'Slurs do not have to start on a strong beat. When one starts on a weak beat and runs over the barline, the little weight at its beginning moves the emphasis to an unusual place. This is a favourite trick of Classical composers, and it is lost if you put the weight back on beat 1 from habit.',
      ),
      read(
        'The two-note slur',
        'The shortest slur, over just two notes, is one of the most common figures in piano music. Mozart, Haydn and Bach are full of them. Teachers often describe it as "drop, lift" or as a sigh. The first note is heavier and the second is lighter and slightly shorter.',
        'It is an excellent exercise because it trains the whole gesture in the smallest possible space. Let the wrist sink a little as the first finger plays, then let it rise as the second finger plays, so that the hand floats off the key. If both notes come out equally loud, it will sound like someone saying "ha-HA" in place of a sigh.',
      ),
      see(
        'Two-note slurs. The first key is held until the second sounds. The second is lighter and is released early.',
        'A timeline with two pairs of notes. In each pair the first block touches the second, and the second block ends early, leaving a gap. The loudness line is high on each first note and low on each second note.',
        {
          type: 'timeline',
          length: 4,
          lanes: [
            {
              label: 'Keys',
              spans: [
                { from: 0, to: 1, label: 'G drop' },
                { from: 1, to: 1.65, label: 'F lift', tone: 2 },
                { from: 2, to: 3, label: 'E drop' },
                { from: 3, to: 3.65, label: 'D lift', tone: 2 },
              ],
            },
          ],
          loudness: [
            [0, 0.8],
            [0.9, 0.7],
            [1, 0.35],
            [1.9, 0.25],
            [2, 0.8],
            [2.9, 0.7],
            [3, 0.35],
            [4, 0.2],
          ],
        },
      ),
      hear('sighing pairs', 'Each pair leans and then releases. Listen for the small breath between one pair and the next.', {
        notes: '!mf ( G4:q !p F4:q ) !mf ( E4:q !p D4:q ) | !mf ( F4:q !p E4:q ) !mf ( D4:q !p C4:q )',
        bpm: 80,
      }),
      play('drop and lift', 'Use fingers 5-4, 3-2, 4-3, 2-1. Let the wrist sink on the first note of each pair and rise on the second.', {
        notes: '( G4:q F4:q ) ( E4:q D4:q ) | ( F4:q E4:q ) ( D4:q C4:q )',
        bpm: 72,
      }),
      read(
        'Accents and tenuto',
        'An **accent** is a small sideways V over or under a note head, with the point to the right. It asks that note to stand out from the notes around it, usually by being played louder and with a more definite beginning [2]. How much louder depends on the surroundings. An accent in a quiet passage is a gentle nudge, not a bang.',
        'A short horizontal line over or under a note is a **tenuto** mark. It means "hold this for its full value", and it often suggests a slight lean as well. Think of it as giving the note importance by length, where an accent gives importance by force.',
        'These marks can be combined. A dot and a line together ask for notes that are weighty but separated. A dot under a slur asks for soft, gently detached notes. When you meet a combination, ask what each sign means by itself and then look for a sound that satisfies both.',
      ),
      hear('plain, tenuto, accented', 'The same note is marked three ways: first plain, then with tenuto lines, then with accents.', {
        notes: '!mp E4:q E4:q E4:h | E4:q_ E4:q_ E4:h_ | E4:q> E4:q> E4:h>',
        bpm: 80,
      }),
      read(
        'Phrase marks: the long curves',
        'Sometimes a curve stretches over four bars or more. It is drawn just like a slur, but its main job is to show a **phrase**, which is a complete musical thought, like a clause or a sentence. It tells you where to breathe.',
        'Within a long phrase, notes are usually connected, though there may be staccato dots or shorter slurs inside it. What matters most is the shape. Phrases tend to grow towards one important note and relax after it. Often that note is the highest one, or the one on the first beat of the third bar, but your ear is a better judge than any rule. Try singing the line. The place where your voice naturally swells is the goal.',
        'When no phrase marks are printed, which is common in older music and in simple songs, look for long notes and rests. If the piece has words, the phrases usually match the lines of the lyric.',
      ),
      hear('one phrase with a goal', 'The line grows to the G in the second bar and then relaxes. A single curve covers the whole thought.', {
        notes: '!p ( [< C4:q D4:q E4:q F4:q ] | !mf [> G4:h E4:h | D4:q E4:q D4:h ] | !p C4:w )',
        bpm: 88,
      }),
      play('shape a phrase', 'Play it in one breath. Decide where the goal is before you begin, and let the last note be the quietest.', {
        notes: '( E4:q F4:q G4:h | F4:q E4:q D4:h | C4:q D4:q E4:q D4:q | C4:w )',
        bpm: 84,
      }),
      read(
        'Reading the marks in a new piece',
        'When you start a new piece, spend a minute with a pencil before you play. Find the long phrases and mark where each one ends. Then look for two-note slurs and accents. It is far easier to learn the gestures along with the notes than to add them a month later, because by then your hands have practised playing without them.',
      ),
    ],
    questions: [
      ask('A curve joins two notes on the same line, side by side. What is it?', ['A tie', 'A slur', 'An accent'], 'Same pitch means a tie, so you hold the first note through the second.'),
      ask('In a two-note slur, which note is lighter?', ['The second', 'The first', 'They are equal'], 'Drop into the first and lift off the second.'),
      ask('What does the end of a slur ask for?', ['A small lift', 'A loud note', 'A slower tempo'], 'The last note is released slightly early, and the next one still arrives on time.'),
      ask('What does a short horizontal line over a note mean?', ['Hold it full length', 'Play it short', 'Skip it'], 'That is tenuto: full value, often with a slight lean.'),
      ask('How loud is an accented note in a quiet passage?', ['A little louder than its neighbours', 'As loud as possible', 'The same as its neighbours'], 'Accents are relative to what is around them.'),
      ask('What does a curve over four whole bars mainly show?', ['A phrase', 'A tie', 'A repeat'], 'It marks one musical thought and shows you where to breathe.'),
      ask('A curve covers three notes: C, D, E. Is it a tie or a slur?', ['A slur', 'A tie', 'It could be either'], 'The pitches differ, so every note is played and all are joined.'),
    ],
    sources: [hutchinson('DotsAndTies', '4.3 Dots and Ties'), SJ_STYLE],
    furtherReading: [
      OMT_NOTATION,
      {
        title: 'Dolmetsch Music Theory Online: Phrasing and Articulation',
        url: 'https://www.dolmetsch.com/musictheory21.htm',
        note: 'Useful for looking up an unusual mark that you meet in a score.',
      },
    ],
  },
}

export const TEMPO_ROADMAP: TheorySection = {
  title: 'Tempo words and the road map of a score',
  body:
    'Italian words at the top of a piece tell you its speed and mood. Repeat signs, numbered endings and letters such ' +
    'as D.C. tell you what order to play it in. Read both before you play the first note.',
  links: [
    { kind: 'song', songId: 'minuet-in-g', label: 'Minuet in G: choose a tempo word for it' },
    { kind: 'song', songId: 'silent-night', label: 'Silent Night: try a ritardando at the end' },
  ],
  lesson: {
    minutes: 13,
    blocks: [
      read(
        'Two ways to say how fast',
        'Above the first bar of most pieces you will find a word, a number or both. The number is a **metronome mark**. It gives the beats per minute, so "quarter note = 60" means one beat every second. It is exact.',
        'The word is looser. It describes how fast the music should feel, and that depends on more than the beat. A piece full of sixteenth notes feels busy even when its beat is slow. The same word also meant somewhat different things to different composers [1]. So treat the numbers printed on a metronome next to words like Allegro as a rough guide and no more.',
        'This is good news for a learner. You are allowed to choose. A sensible tempo is one at which you can play the hardest bar well and the music still has the right character.',
      ),
      read(
        'The words worth knowing',
        'You can get a long way with a handful of words in order of speed. **Largo** is slow and broad, and **adagio** is slow. **Andante** means walking, so it is unhurried but keeps moving. **Moderato** is medium. **Allegretto** is fairly quick, **allegro** is fast, and **presto** is very fast.',
        'Most of these began as ordinary Italian words about mood or movement. Allegro really means cheerful. It helps to keep that in mind, since an allegro that is fast and grim has missed half of the instruction.',
        'Small words adjust the big ones. **Poco** means a little, **molto** means a lot, **più** means more and **meno** means less. So "poco allegro" is a little fast, and "più mosso" means with more movement. Words such as cantabile, singing, or espressivo, expressive, describe the manner and not the speed [2].',
      ),
      see(
        'The common tempo words from slowest to fastest. The borders between them are not fixed.',
        'A row of seven blocks in order: largo, broad; adagio, slow; andante, walking; moderato, medium; allegretto, fairly quick; allegro, fast; presto, very fast.',
        {
          type: 'form',
          rows: [
            {
              label: 'Slow',
              sections: [
                { letter: 'Largo', label: 'broad', len: 1 },
                { letter: 'Adagio', label: 'slow', len: 1 },
              ],
            },
            {
              label: 'Medium',
              sections: [
                { letter: 'Andante', label: 'walking', len: 1, tone: 3 },
                { letter: 'Moderato', label: 'medium', len: 1, tone: 3 },
              ],
            },
            {
              label: 'Fast',
              sections: [
                { letter: 'Allegretto', label: 'fairly quick', len: 1, tone: 2 },
                { letter: 'Allegro', label: 'fast', len: 1, tone: 2 },
                { letter: 'Presto', label: 'very fast', len: 1, tone: 2 },
              ],
            },
          ],
        },
      ),
      hear('a tune played adagio', 'At this speed every note has weight, and the tune sounds thoughtful.', {
        notes: '( E4:q F4:q G4:q E4:q | F4:q D4:q C4:h )',
        bpm: 58,
      }),
      hear('the same tune played allegro', 'The notes have not changed. The character has.', { notes: 'E4:q F4:q G4:q E4:q | F4:q D4:q C4:h', bpm: 144 }),
      read(
        'Bending the tempo',
        '**Ritardando**, shortened to rit., means gradually slowing down. **Accelerando**, accel., means gradually speeding up [2]. **A tempo** means go back to the original speed. You will see rit. most often near the end of a piece, where the music settles like a train coming into a station.',
        'A common mistake is to slow down all at once. Aim for each beat to be a little longer than the one before. Counting aloud and stretching the numbers works well, because your voice naturally does it smoothly.',
        'Plan where the slowing ends as well as where it starts. If you begin too early or slow down too much, the last bars can grind to a halt. Two bars is plenty for a short piece. Afterwards, play the passage once in strict time to check that the rhythm inside it is still correct.',
        'A **fermata** looks like an eyebrow with a dot under it. It tells you to hold that note for longer than its written value. How much longer is up to you. Let the sound begin to fade, take a breath, and then go on.',
      ),
      hear('slowing down to a held note', 'The rit. begins in the second bar. The fermata over the last note lets it ring.', {
        notes: 'E4:q F4:q G4:q E4:q | &rit F4:q@rit. E4:q D4:q D4:q | C4:w^',
        bpm: 92,
      }),
      read(
        'Repeat signs and endings',
        'Music repeats itself a great deal, and printing everything twice would waste paper. A **repeat sign** is a double barline with two dots. Dots on the left of the line mean "go back". Dots on the right of the line mark the place to go back to. If there is no such place, go back to the very beginning. Play the section twice in all unless you are told otherwise [1].',
        'Often the second time round needs a different finish. Then you will see brackets above the music, numbered 1 and 2. The first time, play the bars under bracket 1 and go back. The second time, skip those bars completely and jump straight to bracket 2.',
        'That jump is where people stumble, because the eye has to leap while the hands keep going. Practise the last bar before the brackets followed directly by the second ending, several times, before you play the whole section.',
      ),
      hear('first and second endings', 'Follow the score with your finger. The first bar is written once and you will hear it twice, each time with a different ending.', {
        notes: '|: C4:q E4:q G4:q E4:q | [1 F4:q E4:q D4:h :| [2 F4:q D4:q C4:h',
        bpm: 96,
      }),
      read(
        'Longer jumps: D.C., D.S. and coda',
        'For bigger repeats, scores use a few Italian letters. **D.C.**, da capo, means from the head: go back to the beginning. **D.S.**, dal segno, means from the sign: go back to a symbol that looks like a decorated S with a slash and two dots.',
        'Both usually come with a second half that says where to stop. **Al fine** means "until the word Fine", which marks the end. **Al coda** means play until you reach the instruction "To Coda", and then jump to the **coda**, a closing passage marked with a crossed circle.',
        'So "D.C. al Fine" means: go back to the beginning and play until you see Fine. When you go back, the usual custom is to leave out the small repeats along the way.',
      ),
      see(
        'D.C. al Fine. Two sections are printed, and three are played.',
        'Two rows. Printed: A, ending with Fine, then B, ending with D.C. al Fine. Played: A, then B, then A again, stopping at Fine.',
        {
          type: 'form',
          rows: [
            {
              label: 'What is printed',
              sections: [
                { letter: 'A', label: 'ends with "Fine"', len: 1 },
                { letter: 'B', label: 'ends with "D.C. al Fine"', len: 1, tone: 2 },
              ],
            },
            {
              label: 'What you play',
              sections: [
                { letter: 'A', label: 'go straight past Fine', len: 1 },
                { letter: 'B', label: 'then go back', len: 1, tone: 2 },
                { letter: 'A', label: 'stop at Fine', len: 1 },
              ],
            },
          ],
        },
      ),
      play('take the right ending', 'Play the first bar, then ending 1. Go back, play the first bar again, skip ending 1 and finish with ending 2. The app follows the repeat with you.', {
        notes: '|: E4:q D4:q C4:q D4:q | [1 E4:q E4:q D4:h :| [2 E4:q D4:q C4:h',
        bpm: 84,
      }),
      read(
        'A minute with the map',
        'Before you play a new piece, trace the whole route with a finger, aloud: "first time, back to here, second ending, on to the end". Circle the jumps in pencil. Then look at the tempo word and decide what kind of piece it is. You will save far more than the minute it costs, because you will never again have to stop in the middle and wonder where to go.',
      ),
    ],
    questions: [
      ask('Which is the slowest?', ['Adagio', 'Andante', 'Allegro'], 'Adagio is slow, andante walks and allegro is fast.'),
      ask('What does andante literally mean?', ['Walking', 'Cheerful', 'Singing'], 'It is unhurried but keeps moving.'),
      ask('What does rit. ask for?', ['Gradually slow down', 'Suddenly stop', 'Gradually speed up'], 'Each beat is a little longer than the last.'),
      ask('On the second time through, what do you do at ending 1?', ['Skip it', 'Play it again', 'Play it more slowly'], 'Jump straight to ending 2.'),
      ask('A repeat sign sends you back, but there is no sign to go back to. Where do you go?', ['To the beginning', 'One bar back', 'Nowhere, carry on'], 'With no opening repeat sign, the repeat is from the start.'),
      ask('What does D.C. al Fine mean?', ['Go to the start and play to Fine', 'Play the coda', 'Repeat the last bar'], 'Da capo is "from the head", and fine is "end".'),
      ask('What does a fermata tell you?', ['Hold the note longer', 'Play it short', 'Repeat the note'], 'How much longer is your decision.'),
    ],
    sources: [SJ_TIME, omt('other-aspects-of-notation', 'Other Aspects of Notation')],
    furtherReading: [
      {
        title: 'Wikipedia: Tempo',
        url: 'https://en.wikipedia.org/wiki/Tempo',
        note: 'A long list of tempo words, including the German and French ones that you will meet in Schumann and Debussy.',
      },
      mtNet(12, 'Measures and Time Signature', 'A refresher on bars and beats, if the barlines still feel uncertain.'),
    ],
  },
}
