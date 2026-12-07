import type { TheorySection } from '../guide'
import { hutchinson, mtNet, omt, OMT_NOTATION, SJ_PITCH, SJ_STYLE } from './sources'
import { ask, hear, play, read, see } from './types'

export const HALF_STEPS: TheorySection = {
  title: 'Half steps, whole steps, sharps and flats',
  body:
    'A half step is the distance from any key to the very next key, black or white. Two half steps make a whole ' +
    'step. A sharp moves a note up a half step, a flat moves it down, and a natural sign cancels either one.',
  links: [
    { kind: 'route', route: '/tuner', label: 'Note Detector: play any key and see its name' },
    { kind: 'quiz', mode: 'note-naming', level: 1, label: 'Quiz: name the note on the staff' },
  ],
  lesson: {
    minutes: 12,
    blocks: [
      read(
        'The smallest distance on the piano',
        'Put a finger on any key. Now play the very next key to the right, whatever its colour. You have moved up a **half step**. Nothing on the piano is smaller than that. A **whole step** is two half steps, so there is always exactly one key in between [1].',
        'The word "next" is easy to misread. It means the nearest key of any colour, not the nearest key of the same colour. From C, the next key up is the black key beside it. So C to that black key is a half step, and C to D, with the black key in between, is a whole step.',
        'Most neighbouring white keys have a black key between them, so they are a whole step apart. There are two places where the black key is missing: between E and F, and between B and C. Those white keys touch each other directly, so each pair is only a half step apart.',
        'This is worth finding with your eyes and your fingers today. The black keys come in groups of two and three all the way along the keyboard. The gaps between the groups are where E meets F and where B meets C. Almost everything later in theory, including scales, keys and chords, depends on knowing where those two small gaps are.',
      ),
      see(
        'White keys from C to C. The arcs marked H are the two places with no black key in between.',
        'One octave of piano keys from C to C. C to D, D to E, F to G, G to A and A to B are whole steps. E to F and B to C are half steps.',
        {
          type: 'keyboard',
          from: 'C4',
          to: 'C5',
          marks: [
            { note: 'C4', label: 'C' },
            { note: 'D4', label: 'D' },
            { note: 'E4', label: 'E', tone: 2 },
            { note: 'F4', label: 'F', tone: 2 },
            { note: 'G4', label: 'G' },
            { note: 'A4', label: 'A' },
            { note: 'B4', label: 'B', tone: 2 },
            { note: 'C5', label: 'C', tone: 2 },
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
      hear(
        'a whole step, then a half step',
        'C to D is a whole step and sounds open. E to F is a half step and sounds tighter, as if the second note were leaning on the first.',
        { notes: 'C4:h@whole D4:h@step | E4:h@half F4:h@step', bpm: 72 },
      ),
      read(
        'Sharps, flats and naturals',
        'The seven letter names belong to the white keys. The black keys borrow a name from a white neighbour. A **sharp** (♯) raises a note by a half step, and a **flat** (♭) lowers it by a half step [2]. F sharp is therefore the key just to the right of F, and B flat is the key just to the left of B.',
        'On the page, the sign is written in front of the note, on the same line or space, so you see the warning before you reach the note. In speech and in text we say it the other way round, "F sharp", with the sign after the letter.',
        'A **natural** sign (♮) cancels a sharp or a flat. It tells you to go back to the plain white key. As a group, the signs that appear in front of single notes are called **accidentals**. The name is misleading, because they are put there quite deliberately.',
      ),
      read(
        'How long does an accidental last?',
        'An accidental is not a one-time instruction. It stays in force for the rest of the bar, for every later note on that same line or space. When you cross the next barline it expires and the note goes back to normal.',
        'This causes more wrong notes among beginners than almost any other rule. You see one sharp at the start of a bar, play it correctly, and then forget that the same note near the end of the bar is still sharp. When you meet an accidental in a piece, it helps to glance ahead and find every other note it affects before you play the bar.',
        'Two details are useful later. The accidental applies only to that line or space, so a sharp on the low F does not change the F an octave higher. And composers often print a reminder after the barline, a natural sign you did not strictly need, just to be kind.',
        'There is a second, longer-lasting way to use sharps and flats. If nearly every F in a piece is going to be sharp, the sharp is written once at the beginning of each line, in the **key signature**, and it then applies to every F in the piece [3]. Stage 2 explains where key signatures come from.',
      ),
      hear(
        'one sharp, used twice',
        'Only the first F in bar 1 has a sharp sign, but the second F in that bar is sharp as well. After the barline, F is an ordinary white key again.',
        { notes: 'F#4:q@sharp G4:q F#4:q@still_sharp G4:q | F4:q@natural E4:q D4:h', bpm: 76 },
      ),
      read(
        'One key, two names',
        'The black key between C and D is a half step above C, so it is C sharp. It is also a half step below D, so it is D flat. Both names are correct and both mean the same key. Notes that share a key but are written differently are called **enharmonic** [4].',
        'Why keep two names? Because the name tells you what the note is doing. A melody that goes up from C through the black key to D is easier to read as C, C sharp, D. One coming down from D is easier to read as D, D flat, C. In the next stage you will see that scales use each letter once, and that settles the choice of name.',
        'White keys can have second names too. Since there is no black key between E and F, raising E by a half step lands on F. So E sharp exists, and it is the F key. You will not need it for a long time, but it stops being mysterious once you know that a sharp means "one key to the right" and not "a black key".',
      ),
      see(
        'Each black key has a sharp name from the key on its left and a flat name from the key on its right.',
        'One octave of piano keys with the five black keys labelled C sharp or D flat, D sharp or E flat, F sharp or G flat, G sharp or A flat, and A sharp or B flat.',
        {
          type: 'keyboard',
          from: 'C4',
          to: 'B4',
          marks: [
            { note: 'C#4', label: 'C♯/D♭' },
            { note: 'D#4', label: 'D♯/E♭' },
            { note: 'F#4', label: 'F♯/G♭' },
            { note: 'G#4', label: 'G♯/A♭' },
            { note: 'A#4', label: 'A♯/B♭' },
          ],
        },
      ),
      play(
        'creep up by half steps',
        'Play every key from C up to F without missing any. Notice that after E there is no black key to play. A common fingering is thumb on the white keys and finger 3 on the black keys, with finger 2 on F.',
        { notes: 'C4:q C#4:q D4:q D#4:q | E4:q F4:q r:h', bpm: 72 },
      ),
      play(
        'remember the sharp',
        'The sharp in the first bar lasts until the barline. In the second bar F is natural again.',
        { notes: 'D4:q F#4:q A4:q F#4:q | D4:q F4:q A4:h', bpm: 76 },
      ),
      read(
        'What to take away',
        'Practise seeing distances instead of only names. Pick any key and say aloud, "a half step up is…, a whole step up is…", then play both. Starting on E and on B is the best test, because that is where habit misleads you. A minute of this a day is enough, and within a week or two the keyboard begins to look measured rather than random.',
      ),
    ],
    questions: [
      ask('What is a half step above E?', ['F', 'F♯', 'E♭'], 'There is no black key between E and F, so the next key is F itself.'),
      ask('What is a whole step above E?', ['F♯', 'F', 'G'], 'One half step reaches F, and a second one reaches F sharp.'),
      ask('What is a whole step above B?', ['C♯', 'C', 'D'], 'B to C is already a half step. One more half step gives C sharp.'),
      ask(
        'A sharp is written on the first F of a bar. What about another F on the same line later in that bar?',
        ['It is sharp too', 'It is natural', 'It is flat'],
        'An accidental lasts until the barline.',
      ),
      ask('Which is another name for G sharp?', ['A♭', 'G♭', 'F♯'], 'G sharp is a half step above G, which is the same key as a half step below A.'),
      ask(
        'What does a natural sign do?',
        ['Cancels a sharp or flat', 'Raises the note a half step', 'Makes the note longer'],
        'It sends you back to the plain white key.',
      ),
      ask('Which key is E sharp?', ['The F key', 'The black key above D', 'There is no such note'], 'A sharp means one key to the right, and the key to the right of E is F.'),
    ],
    sources: [
      hutchinson('HalfStepsAndWholeSteps', '2.1 Half Steps and Whole Steps'),
      hutchinson('Accidentals', '1.4 Accidentals'),
      SJ_PITCH,
      hutchinson('EnharmonicNotes', '1.5 Enharmonic Notes'),
    ],
    furtherReading: [
      mtNet(20, 'Steps and Accidentals', 'A short animated lesson on the same topic, good as a second explanation.'),
      mtNet(10, 'The Staff, Clefs, and Ledger Lines', 'Go back to this if finding the notes on the staff still feels slow.'),
    ],
  },
}

export const TOUCH: TheorySection = {
  title: 'Loud and soft, joined and detached',
  body:
    'Notes tell you which keys to play. Two other sets of marks tell you how: dynamics say how loud, and ' +
    'articulation says whether notes are joined together (legato) or separated (staccato).',
  links: [
    { kind: 'song', songId: 'hot-cross-buns', label: 'Hot Cross Buns: play it once legato, once staccato' },
    { kind: 'song', songId: 'mary-had-a-little-lamb', label: 'Mary Had a Little Lamb: try it p, then f' },
  ],
  lesson: {
    minutes: 12,
    blocks: [
      read(
        'The instrument that could play soft and loud',
        'The piano is named after its dynamics. Its full name was the pianoforte, from the Italian words for quiet and loud, because it could do what popular keyboards before it, such as the harpsichord, could not: play softly or strongly depending on the touch [1].',
        'What your finger really controls is the speed of the key. The key throws a small hammer at the strings. A key that goes down quickly throws the hammer fast, and the note is loud. A key that goes down slowly throws it gently, and the note is soft. A digital piano measures the same thing with sensors, which is why its keys are called velocity sensitive.',
        'This matters in practice, because it means loudness is not the same as effort. Pressing harder after the note has sounded does nothing at all. For a loud note, let the weight of your arm fall into the key quickly. For a soft one, stay close to the surface and let the key sink more slowly, still all the way to the bottom.',
      ),
      read(
        'The dynamic marks',
        'Dynamics are written as short Italian abbreviations below the staff or between the two staves. There are two basic words: **piano** (p) means quiet and **forte** (f) means loud. **Mezzo** (m) means "medium", so mp is medium quiet and mf is medium loud. Doubling the letter makes it stronger: pp, pianissimo, is very quiet and ff, fortissimo, is very loud.',
        'A dynamic stays in force until another one replaces it. If you see p at the beginning and nothing else for eight bars, all eight bars are quiet.',
        'One mark looks like a dynamic but works differently. **Sforzando**, written sfz or sf, applies only to the note it is printed beside. It asks for a sudden, strong accent, rather more forceful than an ordinary accent sign [2]. After that note you go straight back to the level you were at.',
        'None of these marks is a fixed volume. They are relative to each other, to the instrument and to the room [1]. Your mf only needs to be clearly louder than your mp. For now, aim for three levels that a listener in the next room could tell apart, and fill in the steps between them later.',
      ),
      hear(
        'the same five notes at three levels',
        'Quiet, medium loud, then very loud. Only the loudness changes. The speed stays the same, which is harder than it sounds: most people rush when they play loudly.',
        { notes: '!p C4:8 D4:8 E4:8 D4:8 C4:h | !mf C4:8 D4:8 E4:8 D4:8 C4:h | !ff C4:8 D4:8 E4:8 D4:8 C4:h', bpm: 80 },
      ),
      read(
        'Changing gradually',
        'Often the loudness should change bit by bit. **Crescendo** means gradually getting louder. **Diminuendo**, or decrescendo, means gradually getting quieter [1]. Either can be written as a word, shortened to cresc. or dim., or drawn as a long thin wedge, which players call a hairpin. The open end of the hairpin is the loud end.',
        'A crescendo is a warning as much as an instruction. At the place where the word appears, you should still be quiet, because you need somewhere to grow from. Many players see "cresc." and immediately play loudly, and then have nothing left for the top.',
        'The same thinking applies to a diminuendo. It starts at the level you have reached and gives it up slowly. It helps to choose the target first. Decide how loud the top note should be and how quiet the last one should be, play just those two notes, and then fill in the notes between them as evenly as you can.',
        'Even when nothing is printed, a melody usually wants to grow a little as it rises and relax as it falls, much as your voice does when you read a sentence aloud. It is a good default when a page has no dynamics.',
      ),
      see(
        'The hairpins and the loudness they ask for: start soft, grow steadily to the top, then come back.',
        'A loudness curve that starts low, rises evenly to a peak in the middle under the word crescendo, and falls evenly under the word diminuendo.',
        {
          type: 'timeline',
          length: 8,
          lanes: [
            {
              label: 'Marking',
              spans: [
                { from: 0, to: 4, label: 'crescendo: p to f' },
                { from: 4, to: 8, label: 'diminuendo: f to p', tone: 2 },
              ],
            },
          ],
          loudness: [
            [0, 0.2],
            [4, 0.95],
            [8, 0.2],
          ],
        },
      ),
      hear('a hairpin up and a hairpin down', 'Listen for an even slope, with no sudden jump.', {
        notes: '!p [< C4:q D4:q E4:q F4:q ] | !f [> G4:q F4:q E4:q D4:q ] | !p C4:w',
        bpm: 88,
      }),
      read(
        'Legato and staccato',
        'Articulation is about the space between notes. **Legato** means joined: each note lasts right up to the moment the next one begins, with no gap. **Staccato** means detached: the notes are short with space between them, and it is shown by a dot directly above or below the note head.',
        'Staccato does not make the music faster. The next note still arrives exactly when it would have. The note is simply let go early, and silence fills the rest of its time [1]. Counting aloud while you play staccato is a good way to check that you are not hurrying.',
        'On the piano, legato is like walking. One foot does not leave the floor until the other has landed. In the same way, keep the first key down until the second key is going down, then release it. If you let go too early there is a gap, and if you let go too late the two notes blur.',
        'For staccato, think of the key as slightly warm. Touch it and let the finger spring away with a small, loose motion from the hand. Avoid stabbing from high above, which makes the notes loud as well as short. Short and loud are two separate things, and you can have quiet staccato.',
      ),
      see(
        'The same four beats played two ways. Each block shows how long a key is held down.',
        'Two rows. In the legato row four blocks touch each other with no gaps. In the staccato row four short blocks start at the same moments, each followed by a gap.',
        {
          type: 'timeline',
          length: 4,
          lanes: [
            {
              label: 'Legato',
              spans: [
                { from: 0, to: 1, label: 'C' },
                { from: 1, to: 2, label: 'D' },
                { from: 2, to: 3, label: 'E' },
                { from: 3, to: 4, label: 'F' },
              ],
            },
            {
              label: 'Staccato',
              spans: [
                { from: 0, to: 0.4, label: 'C', tone: 2 },
                { from: 1, to: 1.4, label: 'D', tone: 2 },
                { from: 2, to: 2.4, label: 'E', tone: 2 },
                { from: 3, to: 3.4, label: 'F', tone: 2 },
              ],
            },
          ],
        },
      ),
      hear('legato, then staccato', 'Same notes, same speed, same start times. The curved line is a slur, which means "join these".', {
        notes: "( C4:q D4:q E4:q F4:q | G4:w ) | C4:q' D4:q' E4:q' F4:q' | G4:q' r:q r:h",
        bpm: 92,
      }),
      play(
        'two touches in one line',
        'Join the first bar and detach the second. The app checks only the notes, so let your own ear judge the touch. Then play it again quietly, and once more loudly.',
        { notes: "( C4:q D4:q E4:q C4:q ) | E4:q' F4:q' G4:h", bpm: 84 },
      ),
      read(
        'A way to practise it',
        'Take something you can already play without thinking, even just five notes in a row. Play it four ways: quiet and joined, loud and joined, quiet and detached, loud and detached. The two awkward ones are usually loud legato and quiet staccato, and those teach you the most. Doing this with an old, easy piece is far more useful than struggling to add dynamics to a new one.',
      ),
    ],
    questions: [
      ask('How many notes does sfz apply to?', ['Just the one it is next to', 'All notes until the next mark', 'The whole bar'], 'It is a strong accent on a single note, not a new dynamic level.'),
      ask('Which of these is the quietest?', ['pp', 'p', 'mp'], 'Doubling the letter makes it stronger, so pp is very quiet.'),
      ask('What does mf mean?', ['Medium loud', 'Very loud', 'Medium quiet'], 'Mezzo forte: medium, and on the loud side.'),
      ask(
        'You see "cresc." while playing quietly. How loud should you be at that spot?',
        ['Still quiet', 'Suddenly loud', 'Medium loud'],
        'A crescendo starts from where you are and grows gradually.',
      ),
      ask(
        'A dot above or below a note head means…',
        ['Play it short and detached', 'Make it half as long again', 'Play it louder'],
        'That is staccato. A dot to the right of the note is different: it makes the note longer.',
      ),
      ask(
        'What happens to the beat when you play staccato?',
        ['It stays the same', 'It gets faster', 'It gets slower'],
        'Each note is released early, but the next one still starts on time.',
      ),
      ask(
        'What makes a piano note louder?',
        ['The key going down faster', 'Holding the key down longer', 'Pressing hard after the note sounds'],
        'The speed of the key sets the speed of the hammer. After that, nothing you do to the key makes it louder.',
      ),
      ask('Which end of a hairpin is the loud end?', ['The open end', 'The closed point', 'Always the left end'], 'The wider the hairpin, the louder the music.'),
    ],
    sources: [SJ_STYLE, omt('other-aspects-of-notation', 'Other Aspects of Notation')],
    furtherReading: [
      OMT_NOTATION,
      {
        title: 'Dolmetsch Music Theory Online: Phrasing and Articulation',
        url: 'https://www.dolmetsch.com/musictheory21.htm',
        note: 'A long reference page on touch marks. Look things up in it rather than reading it through.',
      },
    ],
  },
}
