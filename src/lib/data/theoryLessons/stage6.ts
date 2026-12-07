import type { TheorySection } from '../guide'
import { hutchinson, more, mtNet, OMT, omt } from './sources'
import { ask, hear, play, read, see } from './types'

export const MODULATION: TheorySection = {
  title: 'Changing key',
  body:
    'When a piece moves its home to a new note and confirms it with a cadence, it has modulated. The smoothest route is a ' +
    'chord that belongs to both keys. The most dramatic is simply to jump.',
  links: [
    { kind: 'route', route: '/circle', label: 'Circle of fifths: find the neighbours of any key' },
    { kind: 'quiz', mode: 'circle-of-fifths', level: 3, label: 'Quiz: circle of fifths' },
  ],
  lesson: {
    minutes: 13,
    blocks: [
      read(
        'Moving house',
        'A key is a set of notes with one of them acting as home. **Modulation** is a change of key within a piece [1]. After it, a different note feels like home, and the old home starts to sound like a place you are visiting.',
        'You have heard it many times. A pop song lifts everything up a step for the final chorus. A minuet ends its first half in a different key from the one it started in. The middle of a nocturne darkens into minor. Without these moves, a long piece in one key would be like a story that never leaves the kitchen.',
        'On the page, look for an accidental that keeps coming back. One F sharp in a C major piece is probably a secondary dominant or a passing note. If every F is sharp for eight bars, the music has most likely moved to G, whether or not the key signature has changed. For short moves it usually does not change.',
      ),
      read(
        'Near neighbours',
        'Some keys are easier to reach than others, and the reason is shared notes. C major and G major have six of their seven notes in common. C major and F sharp major share only two. The more notes are shared, the gentler the move.',
        '**Closely related keys** are those whose signature differs by no more than one sharp or flat. Every key has five [2]. For C major they are A minor, with the same signature, G major and E minor, with one sharp, and F major and D minor, with one flat.',
        'On the circle of 5ths they are easy to see: take your own slice and the slices on either side, with the major and the minor key in each. In the Baroque and Classical periods, major-key pieces typically went to the dominant, and minor-key pieces to the relative major [2]. Romantic composers travelled further, partly for the thrill of it.',
      ),
      see(
        'The close neighbours of C major: the slices on either side, plus the minor key inside each of the three slices.',
        'The circle of fifths with C major selected and its neighbours F major and G major highlighted. The minor keys in those three slices are A minor, D minor and E minor.',
        { type: 'circle', home: 'C', related: ['F', 'G'] },
      ),
      read(
        'The pivot chord',
        'The smoothest modulation uses a chord that belongs to both keys. It is called a **pivot chord**. The listener hears it as part of the old key. Then the next chord makes sense only in the new one, and in hindsight the pivot turns out to have been the doorway.',
        'Between C major and G major there are four shared chords: C, E minor, G and A minor. Each has a different job in each key. A minor is vi in C and ii in G. Since ii leads naturally to V, A minor is an excellent doorway. From there, D7 and G complete the move.',
        'The best pivots are chords that lead up to the dominant in the new key. A chord that is already the dominant of the new key tends to sound abrupt [3]. So the recipe is: establish the old key, play a shared chord, play the V7 of the new key, and arrive.',
        'To find the pivot in a piece you are studying, name the chords in the old key until one of them stops making sense. Then step back one chord and try it in both keys. If it fits both, you have found the doorway. If not, step back one more [5]. It helps to find the cadence in the new key first, so that you know where you are heading.',
      ),
      see(
        'From C to G through A minor. Read the pivot twice: it is vi looking back and ii looking forward.',
        'Chords in order. C is I in C. A minor is vi in C and ii in G, the pivot. D7 is V7 in G. G is I in G.',
        {
          type: 'chords',
          steps: [
            { symbol: 'C', numeral: 'I in C', tone: 1 },
            { symbol: 'F', numeral: 'IV in C', tone: 1 },
            { symbol: 'Am', numeral: 'vi in C = ii in G', note: 'the pivot', tone: 3 },
            { symbol: 'D7', numeral: 'V7 in G', tone: 2 },
            { symbol: 'G', numeral: 'I in G', tone: 2 },
          ],
        },
      ),
      hear('through the doorway', 'It starts firmly in C. By the last bar G feels like home, though you may not be able to say exactly when it happened.', {
        notes: 'C4+E4+G4:h@C C4+F4+A4:h@F | C4+E4+G4:h@C C4+E4+A4:h@Am | C4+D4+F#4+A4:h@D7 B3+D4+G4:h@G | C4+D4+F#4+A4:h@D7 B3+D4+G4:h@G',
        bpm: 80,
      }),
      read(
        'A visit or a move?',
        'In stage 5 you met secondary dominants, which make another chord feel like home for a moment. That is called **tonicization**. How is it different from modulation? The difference is confirmation. A modulation needs a cadence in the new key to establish it [4].',
        'D7 to G, followed straight away by F and C, is a visit. D7 to G, followed by several bars that use F sharp and end with another D7 to G, is a move. Between those extremes there is a grey area, and theorists are content to disagree about it. A practical test is to stop the music and hum the note that feels like home. If you hum the new one, you have moved.',
      ),
      hear('only a visit', 'D7 leads to G here as well, but F and G7 take you straight back. Hum the home note at the end: it is still C.', {
        notes: 'C4+E4+G4:h@C C4+D4+F#4+A4:h@D7 | B3+D4+G4:h@G C4+F4+A4:h@F | B3+D4+F4+G4:h@G7 C4+E4+G4:h@C',
        bpm: 80,
      }),
      read(
        'Jumping straight in',
        'Not every composer wants a smooth join. In a **direct modulation**, one phrase ends in the old key and the next starts in the new one with no shared chord at all. The last-chorus lift in pop songs works like this, usually going up a half step or a whole step. The sudden brightness is the point.',
        'Sometimes a single dominant chord is slipped in to announce it. To go from C up to D, play A7, the V7 of D, at the end of the phrase. It takes one bar and works for any distance, which makes it the most useful trick for accompanying singers who want a song higher or lower.',
      ),
      hear('up a whole step', 'A phrase in C, one bar of A7, and the same phrase in D.', {
        notes: 'E4:q D4:q C4:q D4:q | E4:q E4:q E4:h | C#4+E4+G4+A4:w@A7 | F#4:q E4:q D4:q E4:q | F#4:q F#4:q F#4:h',
        bpm: 96,
      }),
      play('walk from C to G', 'Single notes that outline the harmony. The F in bar 1 belongs to C major. The F sharps in bars 3 and 4 tell you that you have moved.', {
        notes: 'C4:q E4:q G4:q F4:q | E4:q C4:q E4:q A4:q | F#4:q A4:q D5:q C5:q | B4:q A4:q F#4:q A4:q | G4:w',
        bpm: 84,
      }),
      play('the pivot in chords', 'C, A minor, D7, G. As you play the A minor, say "six" and then "two", because it is both.', {
        notes: 'C4+E4+G4:h@C C4+E4+A4:h@Am | C4+D4+F#4+A4:h@D7 B3+D4+G4:h@G',
        bpm: 60,
      }),
      read(
        'What to do with this in your pieces',
        'Find the places in a current piece where the key changes, and write the new key above the bar. Then finger and think in that key. If the music is in G for eight bars, your hand should expect F sharp, just as it would in a G major scale. Many persistent wrong notes happen because the player is still mentally in the old key.',
        'Let the listener hear the move too. The pivot and the first dominant are moments to lean into slightly. The arrival needs a little space. When the original key comes back, treat it as a return.',
      ),
    ],
    questions: [
      ask('You are naming chords in the old key and one stops making sense. Where is the pivot likely to be?', ['One chord earlier', 'One chord later', 'In the first bar'], 'Step back one chord and see whether it fits both keys.'),
      ask('What confirms that a piece has really changed key?', ['A cadence in the new key', 'A single sharp', 'A louder dynamic'], 'Without a cadence, it may be only a passing visit.'),
      ask('Which of these is closely related to C major?', ['E minor', 'E major', 'A♭ major'], 'E minor has one sharp, only one step away from C major.'),
      ask('How many closely related keys does each key have?', ['5', '2', '11'], 'Its relative, plus two major and two minor neighbours in all.'),
      ask('What is a pivot chord?', ['A chord that belongs to both keys', 'The last chord of a piece', 'Any 7th chord'], 'It is heard first in the old key and then understood in the new one.'),
      ask('A minor is vi in C major. What is it in G major?', ['ii', 'V', 'iii'], 'The second note of G major is A.'),
      ask('You want to jump from C to D. Which chord announces it?', ['A7', 'G7', 'D7'], 'A7 is the V7 of D.'),
      ask('Every F in eight bars of a C major piece is sharp. What has probably happened?', ['It has moved to G major', 'It has moved to F major', 'It is a printing error'], 'A repeated F sharp points to G, which has one sharp.'),
    ],
    sources: [
      hutchinson('ModulationIntroduction', '22.1 Modulation'),
      hutchinson('KeyRelationships', '22.3 Key Relationships'),
      hutchinson('ModulationsWithDiatonicPivotChords', '22.4 Modulations with Diatonic Pivot Chords'),
      hutchinson('TonicizationVersusModulation', '22.2 Tonicization versus Modulation'),
      omt('extended-tonicization-and-modulation-to-closely-related-keys', 'Extended Tonicization and Modulation to Closely Related Keys'),
    ],
    furtherReading: [
      more('ModulationsWithoutPivotChords', 'Modulations without Pivot Chords', 'More on direct modulation and other bold moves.'),
      more('HowToRecognizeAKeyAfterAModulation', 'How to Recognize a Key after a Modulation', 'A practical method for working out where a piece has gone.'),
      OMT,
    ],
  },
}

export const BORROWED: TheorySection = {
  title: 'Chords borrowed from the minor',
  body:
    'A piece in a major key can borrow chords from the minor key with the same home note. In C major that gives you F ' +
    'minor, A flat and B flat: a shadow, a surprise and a heroic lift, with no change of key.',
  links: [
    { kind: 'chord', root: 'F', quality: 'minor', label: 'F minor in the chord library' },
    { kind: 'lesson', lessonId: 'cadence-types-C', label: 'Review the four cadences in C' },
  ],
  lesson: {
    minutes: 12,
    blocks: [
      read(
        'One home, two moods',
        'C major and C minor are different scales, but they share the same home note and the same V chord. They are called **parallel** keys. Do not confuse them with relative keys, such as C major and A minor, which share a key signature and have different homes.',
        'Because parallel keys have the same centre, a composer can dip into one from the other without anyone feeling lost. A piece in C major uses a chord from C minor for a bar or two, and C is still home throughout. This is called **mode mixture**, and the chords are called **borrowed chords** [1].',
        'The minor scale has three lowered notes: the 3rd, the 6th and the 7th. In C these are E flat, A flat and B flat. Any chord that uses one of them can be borrowed. The lowered 6th, A flat, is the one you will hear most [1].',
        'Borrowing changes the colour of a chord but not its **function** [5]. F major in the key of C leads away from home and prepares the V chord or the return to C. F minor does exactly the same job in darker clothes. This is why you can swap one for the other without rewriting anything around it.',
      ),
      see(
        'C major, with the three notes that C minor lends to it.',
        'Piano keys from C to C. The white keys of C major are marked. The black keys E flat, A flat and B flat are highlighted as borrowed notes, labelled flat three, flat six and flat seven.',
        {
          type: 'keyboard',
          from: 'C4',
          to: 'C5',
          marks: [
            { note: 'C4', label: 'C', tone: 3 },
            { note: 'D4', label: 'D' },
            { note: 'D#4', label: 'E♭/♭3', tone: 2 },
            { note: 'E4', label: 'E' },
            { note: 'F4', label: 'F' },
            { note: 'G4', label: 'G' },
            { note: 'G#4', label: 'A♭/♭6', tone: 2 },
            { note: 'A4', label: 'A' },
            { note: 'A#4', label: 'B♭/♭7', tone: 2 },
            { note: 'B4', label: 'B' },
            { note: 'C5', label: 'C', tone: 3 },
          ],
        },
      ),
      read(
        'The minor four',
        'The best known borrowed chord is the **minor iv**. In C major the IV chord is F: F, A, C. Lower the A to A flat and it becomes F minor. Going from F to F minor and then to C is one of the most affecting moves in music. It is nostalgic and tender, as if a cloud had passed.',
        'Follow the single voice that does the work. It goes from A to A flat to G, sliding down by half steps into the home chord. Nothing else needs to move much. When you play this progression, let that inner line sing a little above the other notes.',
        'You will find it in Romantic piano music and in many ballads. Radiohead is one modern band that has used exactly this pair, the major IV followed by the minor iv [1].',
      ),
      hear('major four, minor four, home', 'Listen for the top note as it slips from A to A flat to G.', {
        notes: 'C4+E4+G4:w@C | C4+F4+A4:w@F | C4+F4+Ab4:w@Fm | C4+E4+G4:w@C',
        bpm: 96,
      }),
      read(
        'Flat six and flat seven',
        'Two major chords can be borrowed as well. Built on A flat there is A flat major: A flat, C, E flat. Built on B flat there is B flat major: B flat, D, F. In Roman numerals they are **♭VI** and **♭VII**.',
        'The ♭VI is a wonderful surprise. At a deceptive cadence, the V chord goes to vi where you expected I. In C that is A minor, a mild disappointment. Go to A flat major instead, and the floor seems to open into a brighter and stranger room. The note C is in both the expected chord and the surprise, and this makes it feel connected.',
        'The ♭VII is the sound of rock music. It goes straight to I, or by way of IV, and has no leading tone, so it arrives with strength but without the polished pull of a V chord [2]. Put the two together, ♭VI, ♭VII, I, and you have the triumphant climb used for grand endings from anthems to film scores [3].',
      ),
      see('The heroic ending. The roots climb by whole steps to the home note.', 'Chords in order with arrows: A flat, flat six; B flat, flat seven; C, one.', {
        type: 'chords',
        steps: [
          { symbol: 'C', numeral: 'I', tone: 3 },
          { symbol: 'A♭', numeral: '♭VI', note: 'borrowed', tone: 2 },
          { symbol: 'B♭', numeral: '♭VII', note: 'borrowed', tone: 2 },
          { symbol: 'C', numeral: 'I', tone: 3 },
        ],
      }),
      hear('the climb home', 'A flat, B flat, C, all major chords moving up in parallel.', {
        notes: 'C4+E4+G4:w@C | C4+Eb4+Ab4:h@A♭ D4+F4+Bb4:h@B♭ | E4+G4+C5:w@C',
        bpm: 88,
      }),
      hear('the surprise ending', 'The first time, G goes to A minor, the ordinary deceptive cadence. The second time, it goes to A flat.', {
        notes: 'C4+F4+A4:h@F B3+D4+G4:h@G | C4+E4+A4:w@Am | C4+F4+A4:h@F B3+D4+G4:h@G | C4+Eb4+Ab4:w@A♭',
        bpm: 80,
      }),
      read(
        'Reading the numerals correctly',
        'The flat sign in ♭VI does not mean "a chord whose name has a flat in it". It means that the root is a half step lower than it would be in the major scale. In C major the 6th note is A, so ♭VI is A flat. In A major the 6th note is F sharp, so ♭VI is F natural, with no flat in sight [4].',
        'This is a good reason to learn the idea and not only the chords in C. To find ♭VI in any major key, go down a major 3rd from the home note. To find ♭VII, go down a whole step. In G major that gives E flat and F.',
      ),
      read(
        'Borrowing in the other direction',
        'Minor-key pieces can borrow too. The most famous case is ending a piece in minor with a major I chord: a whole prelude in C minor, and then a C major chord at the very end. This is known as a **Picardy third**, since only the 3rd is changed. Bach does it often. It sounds like light coming in at a window.',
        'You have actually been using a borrowed chord in minor from the beginning. The major V chord in a minor key, such as G in C minor, has a B natural that is not in the natural minor scale. It is so common that nobody calls it borrowed, but the idea is the same: take the note you need from the other mode.',
      ),
      play('the sliding voice', 'Bring out the top note as it moves down: A, A flat, G. The lower notes can be quieter.', {
        notes: 'C4+F4+A4:w@F | C4+F4+Ab4:w@Fm | C4+E4+G4:w@C',
        bpm: 66,
      }),
      play('outline the climb', 'The same harmonies as broken chords: A flat, B flat and then C. Start quietly and grow all the way to the top.', {
        notes: 'Ab3:q C4:q Eb4:q Ab4:q | Bb3:q D4:q F4:q Bb4:q | C4:q E4:q G4:q C5:q',
        bpm: 88,
      }),
      read(
        'Using them, and playing them well',
        'In a song you accompany, find a place where IV goes back to I, and slip a minor iv between them. Make sure that the melody is not holding the natural 6th at that moment. Use it once, near the end, where it will mean the most.',
        'When you meet a borrowed chord in a piece, do something about it. The composer has changed the light. A drop in volume, a slightly softer touch or a fraction of extra time will let the listener notice. If it passes by exactly like the chords around it, the most expressive moment on the page is lost.',
      ),
    ],
    questions: [
      ask('What does borrowing change about a chord?', ['Its colour, not its job', 'Its job, not its colour', 'The key of the piece'], 'F minor can do what F major does, with a darker sound.'),
      ask('What is the parallel minor of C major?', ['C minor', 'A minor', 'E minor'], 'Parallel keys share a home note. A minor is the relative minor.'),
      ask('Which note changes when F becomes F minor?', ['A becomes A♭', 'C becomes C♭', 'F becomes F♯'], 'The 3rd of the chord is lowered by a half step.'),
      ask('What is ♭VII in C major?', ['B♭ major', 'B diminished', 'A♭ major'], 'It is a whole step below the home note.'),
      ask('What is ♭VI in A major?', ['F major', 'F♯ minor', 'F♭ major'], 'The 6th note of A major is F sharp, and lowering it gives F natural.'),
      ask('What is a Picardy third?', ['A major final chord in a minor piece', 'A minor chord in a major piece', 'Three chords in a row'], 'Only the 3rd of the last chord is raised.'),
      ask('Has the key changed when a chord is borrowed?', ['No, home is the same', 'Yes, to the minor', 'Yes, to the relative key'], 'The centre stays put. Only the colour changes.'),
      ask('Which progression gives the triumphant ending?', ['♭VI, ♭VII, I', 'ii, V, vi', 'I, IV, ii'], 'Three major chords climb by whole steps to home.'),
    ],
    sources: [
      hutchinson('ModeMixtureSection', '19.1 Mode Mixture'),
      hutchinson('SubtonicVIIinPopMusic', '9.6 The Subtonic VII Chord in Popular Music'),
      hutchinson('TheDeceptiveCadenceWithFlatSix', '19.4 The Deceptive Cadence with ♭VI'),
      hutchinson('AnalyzingAndWritingBorrowedChords', '19.3 Analyzing and Writing Borrowed Chords'),
      omt('modal-mixture', 'Modal Mixture'),
    ],
    furtherReading: [
      mtNet(120, 'Building Neapolitan Chords', 'Another darkly coloured chord, the next one to learn after these.'),
      mtNet(122, 'Analysis: Moonlight Sonata', 'Watch colourful chords at work in a piece you know.'),
      OMT,
    ],
  },
}

export const SUBSTITUTIONS: TheorySection = {
  title: 'Jazz chord substitutions',
  body:
    'Jazz players rarely leave a progression as they found it. They turn plain chords into dominants, borrow darker ' +
    'versions from the minor, and swap a V7 for the one a tritone away, so that the bass slides home by half steps.',
  links: [
    { kind: 'lesson', lessonId: 'jazz-251-C', label: 'Review the ii–V–I in C' },
    { kind: 'song', songId: 'ii-v-i-etude', label: 'ii–V–I étude' },
    { kind: 'song', songId: 'jazz-blues-walking-g', label: 'Jazz blues with a walking bass' },
  ],
  lesson: {
    minutes: 14,
    blocks: [
      read(
        'Same journey, different road',
        'Ask three jazz pianists to play the same song and you will hear three sets of chords. They have not got it wrong. They are using **substitution**: replacing a chord with another that does the same job. The progression still goes where it was going, by a more interesting route.',
        'The key question is always the same. What is this chord for? If it creates tension that leads to the next chord, then anything that creates the same tension can take its place. This lesson covers three kinds, from the simplest to the strangest. You already know most of what you need from the lessons on secondary dominants and borrowed chords.',
        'We will work on the **turnaround**, a short loop that fills the end of a tune and leads back to the beginning. In C major it is C, A minor 7, D minor 7, G7. After the first chord, each root falls by a 5th to the next. That pattern is what makes it so easy to alter.',
      ),
      hear('the plain turnaround', 'Everything here belongs to C major. Roots in the left hand, chords in the right.', {
        notes: 'E4+G4+B4:h@Cmaj7 E4+G4+C5:h@Am7 | F4+A4+C5:h@Dm7 F4+G4+B4:h@G7 | E4+G4+C5:w@C',
        left: 'C3:h A2:h | D3:h G2:h | C3:w',
        bpm: 92,
      }),
      read(
        'First kind: make it a dominant',
        'When a chord\'s root falls a 5th to the next chord, you can turn it into a dominant 7th on the same root [1]. A minor 7 becomes A7, and D minor 7 becomes D7. Each is now the V7 of what follows.',
        'These are secondary dominants, used as a choice and not only as something you find in a score. You need to change just one note: the 3rd goes up by a half step. C becomes C sharp in the A chord, and F becomes F sharp in the D chord.',
        'The mood goes from smooth to bright and bluesy. Because every chord now pushes, the loop gains momentum. You can convert one chord or all of them.',
      ),
      hear('all dominants', 'A minor 7 and D minor 7 have become A7 and D7. Listen for C sharp and F sharp.', {
        notes: 'E4+G4+B4:h@Cmaj7 E4+G4+C#5:h@A7 | F#4+A4+C5:h@D7 F4+G4+B4:h@G7 | E4+G4+C5:w@C',
        left: 'C3:h A2:h | D3:h G2:h | C3:w',
        bpm: 92,
      }),
      read(
        'Second kind: borrow from the minor',
        'You can also darken a chord by borrowing a note from C minor. The most useful is A flat, the lowered 6th. Put it into D minor 7 in place of A and you have **D minor 7 flat 5**, also called half-diminished: D, F, A flat, C. Add it to G7 and you have **G7 flat 9**: G, B, D, F, A flat.',
        'These are the commonest borrowed chords in jazz [1]. The function does not change. D is still preparing, and G is still the dominant. Only the colour does. The A flat hangs over both chords and then falls to G when you reach home.',
        'The pleasure is in the contrast. The ear hears the shadow of C minor and expects a sad ending, and then the major chord arrives.',
      ),
      hear('the shadow of the minor', 'A flat is in both the first and the second chord. It resolves down to G in the last one.', {
        notes: 'F4+Ab4+C5:h@Dm7♭5 F4+Ab4+B4:h@G7♭9 | E4+G4+C5:w@C',
        left: 'D3:h G2:h | C3:w',
        bpm: 76,
      }),
      read(
        'Third kind: the tritone substitution',
        'This is the famous one, and it begins with a question. What makes G7 want to go to C? Mostly it is two notes, B and F. They are a tritone apart, and they resolve outwards or inwards by step to C and E.',
        'Now look at D flat 7: D flat, F, A flat, C flat. C flat is the same key as B. So D flat 7 contains exactly the same two notes, F and B. In G7, B is the 3rd and F is the 7th. In D flat 7 they have swapped roles.',
        'Since the notes that do the work are the same, D flat 7 can take the place of G7. This is the **tritone substitution**. The name fits twice: the two chords share a tritone, and their roots, G and D flat, are a tritone apart as well [1]. It works for any dominant 7th.',
      ),
      see(
        'F and B do the work in both chords. Change the bass from G to D flat and the pull towards C remains.',
        'Piano keys from C to C. F and B are marked as shared by both chords. G is marked as the root of G7 and D flat as the root of D flat 7.',
        {
          type: 'keyboard',
          from: 'C4',
          to: 'C5',
          marks: [
            { note: 'C#4', label: 'D♭/root', tone: 2 },
            { note: 'F4', label: 'F/both', tone: 3 },
            { note: 'G4', label: 'G/root' },
            { note: 'B4', label: 'B/both', tone: 3 },
          ],
          arcs: [{ from: 'F4', to: 'B4', label: 'tritone' }],
        },
      ),
      hear('ii, V, I', 'The ordinary version first. The bass goes D, G, C.', {
        notes: 'F4+A4+C5:h@Dm7 F4+G4+B4:h@G7 | E4+G4+C5:w@C',
        left: 'D3:h G2:h | C3:w',
        bpm: 76,
      }),
      hear('with the tritone substitution', 'Now the bass slides D, D flat, C. B is printed where a textbook would write C flat, because it is easier to read.', {
        notes: 'F4+A4+C5:h@Dm7 F4+Ab4+B4:h@D♭7 | E4+G4+C5:w@C',
        left: 'D3:h Db3:h | C3:w',
        bpm: 76,
      }),
      read(
        'The sliding bass',
        'Notice what happened in the bass. G to C is a leap. D flat to C is a half step. A tritone substitute always resolves down by a half step, and this is the easiest way to spot one on a chart: a dominant 7th whose root is just above the next root.',
        'You can use it more than once. In the turnaround, change the second chord to E flat 7, in place of A7, and the fourth to D flat 7, in place of G7. The roots are now C, E flat, D, D flat, C. From E flat onwards the bass walks down by half steps. Substituting every other chord like this is the usual choice, because it produces exactly this line.',
      ),
      see('The turnaround with two tritone substitutes. Read the roots from left to right.', 'Chords in order with arrows: C, E flat 7 instead of A7, D minor 7, D flat 7 instead of G7, C.', {
        type: 'chords',
        steps: [
          { symbol: 'C', numeral: 'I', tone: 3 },
          { symbol: 'E♭7', numeral: 'for A7', note: 'substitute', tone: 2 },
          { symbol: 'Dm7', numeral: 'ii', tone: 1 },
          { symbol: 'D♭7', numeral: 'for G7', note: 'substitute', tone: 2 },
          { symbol: 'C', numeral: 'I', tone: 3 },
        ],
      }),
      hear('the full sliding turnaround', 'Compare it with the plain version at the top of the lesson. It starts and ends in the same place.', {
        notes: 'E4+G4+B4:h@Cmaj7 G4+Bb4+Db5:h@E♭7 | F4+A4+C5:h@Dm7 F4+Ab4+B4:h@D♭7 | E4+G4+C5:w@C',
        left: 'C3:h Eb3:h | D3:h Db3:h | C3:w',
        bpm: 92,
      }),
      play('the bass line', 'Left hand alone. This is the thread that holds the substitutions together, so learn it first.', {
        notes: 'C3:h Eb3:h | D3:h Db3:h | C3:w',
        clef: 'bass',
        bpm: 76,
      }),
      play('the right-hand chords', 'D minor 7, D flat 7, C. F stays in place for the first two chords, and the other fingers move by a half step.', {
        notes: 'F4+A4+C5:w@Dm7 | F4+Ab4+B4:w@D♭7 | E4+G4+C5:w@C',
        bpm: 60,
      }),
      read(
        'Taste, and a warning',
        'Always check the melody. If the tune is holding a D over the G7, that D is the flat 9 of D flat 7 and may clash badly. If it is holding F or B, you are safe, since both chords contain them. When you play with others, agree on it first, or the bassist\'s G will meet your D flat.',
        'On a chart, substitutions may be written into the chords, shown in brackets as an alternative, or left for you to add. Begin with one, at the last V7 before the end of a tune. It is the spot where the listener most expects G7, and so it is where the surprise is worth most.',
      ),
    ],
    questions: [
      ask('Which chord is the tritone substitute for G7?', ['D♭7', 'D7', 'A♭7'], 'The root moves by a tritone, from G to D flat.'),
      ask('Which two notes do G7 and D♭7 share?', ['F and B', 'G and D', 'D♭ and A♭'], 'They form the tritone that pulls towards C.'),
      ask('How does the root of a tritone substitute resolve?', ['Down a half step', 'Up a 5th', 'It stays the same'], 'D flat slides down to C.'),
      ask('Which note changes when Am7 becomes A7?', ['C becomes C♯', 'E becomes E♭', 'G becomes G♯'], 'The 3rd goes up by a half step.'),
      ask('Which borrowed note is in both Dm7♭5 and G7♭9?', ['A♭', 'B♭', 'E♭'], 'It is the lowered 6th of C major, taken from C minor.'),
      ask('What is the tritone substitute for A7?', ['E♭7', 'D7', 'E7'], 'E flat is a tritone away from A.'),
      ask('What should you check before substituting a chord?', ['That the melody still fits', 'That the key has changed', 'That the tempo is fast'], 'A held melody note can clash with the new chord.'),
    ],
    sources: [omt('substitutions', 'Substitutions')],
    furtherReading: [
      {
        title: 'Wikipedia: Tritone substitution',
        url: 'https://en.wikipedia.org/wiki/Tritone_substitution',
        note: 'More examples, and a longer explanation of why it works.',
      },
      {
        title: 'Open Music Theory: Jazz Voicings',
        url: 'https://viva.pressbooks.pub/openmusictheory/chapter/jazz-voicings/',
        note: 'How to spread these chords between two hands so that they sound like jazz.',
      },
    ],
  },
}
