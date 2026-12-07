import type { TheorySection } from '../guide'
import { hutchinson, more, mtNet, OMT, omt, OMT_FORM } from './sources'
import { ask, hear, play, read, see } from './types'

export const SUSPENDED: TheorySection = {
  title: 'Suspended chords',
  body:
    'Replace the 3rd of a chord with the note above or below it and you get a sus4 or a sus2. The chord is neither major ' +
    'nor minor. It hangs in the air until the 3rd comes back.',
  links: [
    { kind: 'chord', root: 'C', quality: 'major', label: 'C major in the chord library: find the 3rd' },
    { kind: 'lesson', lessonId: 'prog-pop-C', label: 'Try adding sus chords to the pop progression' },
  ],
  lesson: {
    minutes: 11,
    blocks: [
      read(
        'Taking the 3rd away',
        'A major or minor chord has three notes: the root, the 3rd and the 5th. The root and 5th make a firm, neutral frame. The 3rd decides the mood. C, E, G is bright, and moving the E down to E flat makes it dark.',
        'A **suspended chord** removes that deciding note and puts a neighbour in its place. Move the 3rd up to the 4th and you have a **sus4**: C, F, G. Move it down to the 2nd and you have a **sus2**: C, D, G. The root and the 5th stay exactly where they were [1].',
        'With no 3rd, the chord cannot be major or minor. It sounds open and a little expectant. On a chord chart, "Csus" with no number means Csus4. You will also see sus chords written with a 7th, as in G7sus4, which is G, C, D, F.',
      ),
      see(
        'Only the middle note moves. F gives sus4, D gives sus2, and E is the 3rd that both of them want.',
        'Piano keys from C to G. C and G are marked as the frame that stays. D is labelled two, E is labelled three and F is labelled four.',
        {
          type: 'keyboard',
          from: 'C4',
          to: 'C5',
          marks: [
            { note: 'C4', label: 'C/stays' },
            { note: 'D4', label: 'D/sus2', tone: 2 },
            { note: 'E4', label: 'E/3rd', tone: 3 },
            { note: 'F4', label: 'F/sus4', tone: 2 },
            { note: 'G4', label: 'G/stays' },
          ],
          arcs: [
            { from: 'D4', to: 'E4', label: 'up' },
            { from: 'E4', to: 'F4', label: 'down' },
          ],
        },
      ),
      hear('sus4 resolving, then sus2 resolving', 'Listen to the middle note only. F falls to E, and then D rises to E.', {
        notes: 'C4+F4+G4:h@Csus4 C4+E4+G4:h@C | C4+D4+G4:h@Csus2 C4+E4+G4:h@C',
        bpm: 69,
      }),
      read(
        'Where the tension comes from',
        'In Csus4 the F and the G are right next to each other, a whole step apart, and they rub. The F is also only a half step above E, where the ear expects it to go. When it moves, the friction disappears and the chord relaxes. That small release is the entire effect.',
        'Sus2 is milder. The D rubs against the C, but it is a whole step from E, so the pull is weaker. Sus2 chords often do not resolve at all. Guitar-based pop and film music leave them hanging as a colour of their own, spacious and slightly cool.',
        'You can measure this with two fingers. Play F and E together, then D and E together. The first pair is a half step and sounds sharp-edged. The second is a whole step and sounds almost friendly. The closer a note lies to the one it wants, the more strongly it seems to lean.',
        'A fact that can help you find them: Csus2 and Gsus4 contain the same three notes, C, D and G. Which name is right depends on which note is in the bass.',
      ),
      read(
        'Why "suspended"?',
        'The name comes from a much older technique. In Renaissance and Baroque music, one voice in a choir would hold its note while the others moved to a new chord. For a moment the held note did not fit. Then it stepped down into place. It had been suspended over the change.',
        'The classic recipe has three stages. In the **preparation**, the note belongs to the first chord. In the **suspension**, the chord changes on a strong beat and the note stays and clashes. In the **resolution**, it moves down by step [2]. The commonest is called a 4-3 suspension, because the note a 4th above the bass falls to the 3rd.',
        'A modern sus4 is this effect turned into a chord you can simply play. It needs no preparation and has no obligation to resolve. Even so, the old pattern still sounds the most natural, and "sus4, then the plain chord" is still the way you will meet it most often.',
        'It is worth finding the older kind in your pieces, because it needs special treatment. The clash comes on the strong beat and the release on a weaker one, so play the first slightly louder and the second slightly softer. It is the two-note slur from stage 2 again, hidden inside the harmony.',
      ),
      see(
        'A 4-3 suspension. The C belongs to the F chord, is held while the bass moves to G, and then falls to B.',
        'Three boxes. Preparation: F chord, C belongs. Suspension: G in the bass, C clashes. Resolution: G chord, C falls to B.',
        {
          type: 'chords',
          steps: [
            { symbol: 'F', numeral: 'preparation', note: 'C belongs', tone: 1 },
            { symbol: 'Gsus4', numeral: 'suspension', note: 'C is held and clashes', tone: 2 },
            { symbol: 'G', numeral: 'resolution', note: 'C falls to B', tone: 3 },
          ],
        },
      ),
      hear('the old way: a held note', 'The middle note, C, is in the first two chords. It stays put while the harmony moves, and then it gives way.', {
        notes: 'A3+C4+F4:h@F G3+C4+D4:q@Gsus4 G3+B3+D4:q@G | G3+C4+E4:w@C',
        bpm: 63,
      }),
      read(
        'Using them when you play',
        'The easiest place to add a sus4 is on a V chord just before it goes home. In place of a whole bar of G, play half a bar of Gsus4 and half a bar of G. The ending becomes broader and more ceremonial. Hymns and pop ballads both do it constantly.',
        'The second place is on a chord that lasts too long. If a song sits on C for two bars, you can move from C to Csus4, back to C, on to Csus2 and back to C. Only one finger moves and the harmony does not really change, but the music stays alive.',
        'A little goes a long way. If every chord is suspended, none of them creates any expectation. Also listen to the tune. If the melody is holding the 3rd, as with an E over a C chord, a sus4 underneath will clash with it in an unpleasant way. Wait until the melody moves.',
      ),
      play('one finger moves', 'Hold C and G throughout and move only the middle note. With fingers 1, 2, 3 and 5, use 3 on E, 4 on F and 2 on D. The app carries held notes over, so there is no need to strike them again.', {
        notes: 'C4+E4+G4:h@C C4+F4+G4:h@Csus4 | C4+E4+G4:h@C C4+D4+G4:h@Csus2 | C4+E4+G4:w@C',
        bpm: 63,
      }),
      play('a grander ending', 'F, then Gsus4 settling to G, then home to C. Play the G chords a little slower than you think you should.', {
        notes: 'C4+F4+A4:w@F | C4+D4+G4:h@Gsus4 B3+D4+G4:h@G | C4+E4+G4:w@C',
        bpm: 66,
      }),
      read(
        'Take it further',
        'Build sus4 and sus2 on every root you know, by finding the major chord and moving the 3rd. On D major, F sharp moves up to G or down to E. The distances never change: from the root, a sus4 is five half steps and then two more, and a sus2 is two half steps and then five more.',
        'Then open a song you can already accompany from chord symbols. Choose just one spot, the last V chord, and suspend it. Record yourself with and without, and decide which you prefer. That kind of small experiment teaches you more about harmony than a page of rules, because you remember the sound along with the reason for it.',
      ),
    ],
    questions: [
      ask('Which note does a sus4 chord leave out?', ['The 3rd', 'The 5th', 'The root'], 'The 4th takes the place of the 3rd.'),
      ask('What are the notes of Gsus4?', ['G C D', 'G A D', 'G B D'], 'C is the 4th above G. G, A, D would be Gsus2.'),
      ask('Is Csus2 major or minor?', ['Neither', 'Major', 'Minor'], 'The 3rd decides that, and there is no 3rd.'),
      ask('In a traditional suspension, how does the held note resolve?', ['Down by step', 'Up by a 5th', 'It stays where it is'], 'For example, C falls to B over a G bass.'),
      ask('A chart says "Dsus" with no number. What do you play?', ['Dsus4', 'Dsus2', 'D minor'], 'Without a number, sus4 is meant.'),
      ask('Which chord has the same notes as Csus2?', ['Gsus4', 'Fsus4', 'Dsus4'], 'Both contain C, D and G. The bass note decides the name.'),
      ask('When would a sus4 clash with the melody?', ['When the melody holds the 3rd', 'When the melody holds the root', 'When the melody rests'], 'The 3rd and the 4th sounding together are only a half step apart.'),
    ],
    sources: [hutchinson('SimpleSusChords', '6.5 Simple "Sus" Chords'), hutchinson('Suspension', '10.9 Suspension')],
    furtherReading: [
      mtNet(53, 'Nonharmonic Tones', 'Puts suspensions alongside passing notes and other notes that do not belong to the chord.'),
      more('IVover5SusChord', 'The IV over 5 sus chord', 'A richer gospel and pop version of the same idea.'),
    ],
  },
}

export const SECONDARY_DOMINANTS: TheorySection = {
  title: 'Secondary dominants',
  body:
    'Any major or minor chord in a key can be approached by its own V7, as if it were home for a moment. In C major, D7 leads to G and ' +
    'E7 leads to A minor. It explains many of the sharps and flats that seem to come from nowhere.',
  links: [
    { kind: 'lesson', lessonId: 'v7-resolve-C', label: 'Review: how V7 resolves to I' },
    { kind: 'route', route: '/circle', label: 'See the chain of 5ths on the circle' },
  ],
  lesson: {
    minutes: 13,
    blocks: [
      read(
        'A chord that does not belong',
        'You are reading a song in C major. The chords are C, F, G and A minor, all from the key. Then a D7 turns up, with an F sharp in it. The song has not changed key, and a bar later everything is normal again. What was that?',
        'Look at what comes next. After the D7 there is almost certainly a G. Now think about G for a moment as if it were a home key of its own. The V7 of G major is D7. The composer has borrowed it to give the G chord a stronger entrance.',
        'This is a **secondary dominant**: a major chord or dominant 7th that leads to a chord other than I [1]. The process is called tonicization, because for a moment it treats another chord as if it were the tonic.',
      ),
      hear('G approached plainly, then with D7', 'First, D minor leads to G, all from within the key. Then D7 leads to G. One note has changed, from F to F sharp, and the arrival is much more pointed.', {
        notes: 'C4+E4+G4:h@C D4+F4+A4:h@Dm | B3+D4+G4:w@G | C4+E4+G4:h@C C4+D4+F#4+A4:h@D7 | B3+D4+G4:w@G',
        bpm: 76,
      }),
      read(
        'Why it works',
        'You already know why G7 pulls to C. It contains B, the leading tone, a half step below C. It also contains F, which wants to fall to E. Those two notes squeeze in from both sides and the ear expects the result.',
        'A secondary dominant creates the same squeeze around a different target. D7 contains F sharp, which is a half step below G, and C, which falls to B. The F sharp is a temporary leading tone. In general, when you see an unexpected sharp in a major-key piece, try looking a half step above it. That is often the root of the next chord.',
        'There is one exception among the major-key secondary dominants. C7 leading to F brings in a flat, not a sharp. C major already contains E, the leading tone to F, so the new note is the 7th, B flat, which falls to A [2].',
      ),
      read(
        'The name and how to find it',
        'We write D7 in C major as **V7/V** and say "five-seven of five". The numeral after the slash is the target. The part before the slash says that this chord is the V7 of that target.',
        'To find any of them, use two steps. First, name the target chord. Second, go up a perfect 5th from its root and build a dominant 7th there [3]. For V7/vi in C major, the target is A minor. A 5th above A is E, so the chord is E7: E, G sharp, B, D. The G sharp leads to A, just as expected.',
        'The target can be any major or minor chord in the key. It cannot be the diminished chord on the seventh note, because a diminished chord is too unstable to act as a temporary home.',
        'It is tempting to call D7 in C major "II7", since it is built on the second note of the scale. That describes where the chord is but not what it does. The ii chord in a major key is minor, and this one has been altered for a purpose. V7/V tells you the purpose, and so it also tells you which chord to expect next [1].',
      ),
      see(
        'The secondary dominants of C major. Each one leads to a chord you already know.',
        'Five pairs in a chain. A7 leads to D minor, B7 leads to E minor, C7 leads to F, D7 leads to G, E7 leads to A minor.',
        {
          type: 'form',
          rows: [
            { label: 'To D minor (ii)', sections: [{ letter: 'A7', label: 'V7/ii, new note C♯', len: 1, tone: 2 }, { letter: 'Dm', label: 'C♯ rises to D', len: 1 }] },
            { label: 'To E minor (iii)', sections: [{ letter: 'B7', label: 'V7/iii, new notes D♯ and F♯', len: 1, tone: 2 }, { letter: 'Em', label: 'D♯ rises to E', len: 1 }] },
            { label: 'To F (IV)', sections: [{ letter: 'C7', label: 'V7/IV, new note B♭', len: 1, tone: 2 }, { letter: 'F', label: 'B♭ falls to A', len: 1 }] },
            { label: 'To G (V)', sections: [{ letter: 'D7', label: 'V7/V, new note F♯', len: 1, tone: 2 }, { letter: 'G', label: 'F♯ rises to G', len: 1 }] },
            { label: 'To A minor (vi)', sections: [{ letter: 'E7', label: 'V7/vi, new note G♯', len: 1, tone: 2 }, { letter: 'Am', label: 'G♯ rises to A', len: 1 }] },
          ],
        },
      ),
      hear('E7 to A minor, and C7 to F', 'The first has a bittersweet lift. The second sounds like a door opening into the F chord.', {
        notes: 'C4+E4+G4:h@C B3+D4+E4+G#4:h@E7 | C4+E4+A4:w@Am | C4+E4+G4:h@C C4+E4+G4+Bb4:h@C7 | C4+F4+A4:w@F',
        bpm: 76,
      }),
      read(
        'Chains of dominants',
        'If a dominant can lead to any chord, it can lead to another dominant. Start on A7, go to D7, then G7, then C. Each chord is the V7 of the next one. The roots fall by 5ths, which is the same as moving anticlockwise round the circle of 5ths.',
        'This chain drives ragtime, early jazz and a great many older popular songs. It has a cheerful forward roll, because each chord tips over into the next before you can settle. When you see a row of 7th chords whose roots are a 5th apart, read them as one gesture and not as four separate surprises.',
        'There is a tidy line hidden inside the chain. The 3rd of each chord slides down a half step to become the 7th of the next, and each 7th slides down to become a 3rd. In A7 to D7, C sharp falls to C and G falls to F sharp. Keep your hand close to the keys and you can play the entire chain with two fingers moving by the smallest possible steps.',
      ),
      see('A chain of dominants. Each chord is the V7 of the one after it.', 'Chords in order with arrows: C, A7, D7, G7, C.', {
        type: 'chords',
        steps: [
          { symbol: 'C', numeral: 'I', tone: 3 },
          { symbol: 'A7', numeral: 'V7/ii', note: 'leads to D', tone: 2 },
          { symbol: 'D7', numeral: 'V7/V', note: 'leads to G', tone: 2 },
          { symbol: 'G7', numeral: 'V7', note: 'leads to C', tone: 2 },
          { symbol: 'C', numeral: 'I', tone: 3 },
        ],
      }),
      hear('the ragtime chain', 'C, A7, D7, G7, C. Follow the lowest notes of the three 7th chords as they slide down: C sharp, C, B.', {
        notes: 'C4+E4+G4:h@C C#4+E4+G4+A4:h@A7 | C4+D4+F#4+A4:h@D7 B3+D4+F4+G4:h@G7 | C4+E4+G4:w@C',
        bpm: 88,
      }),
      read(
        'It has not changed key',
        'A secondary dominant is a brief visit. The target chord is made to feel important, and then the music carries on in the original key. If the music stays in the new place and confirms it with a proper cadence, it has modulated, which is the subject of a lesson in stage 6.',
        'One warning about the blues. In a 12-bar blues every chord is usually a dominant 7th, including the home chord. C7 there is a resting place with a blues colour, not necessarily a signal that F is coming. Context decides.',
      ),
      play('feel the pull', 'Play each pair and listen for the note that moves by a half step. F sharp goes to G, and then G sharp goes to A.', {
        notes: 'D4:q F#4:q A4:q C5:q | B4:h G4:h | E4:q G#4:q B4:q D5:q | C5:h A4:h',
        bpm: 76,
      }),
      play('D7, G, C', 'Block chords in the right hand. Chord detection through the microphone needs a moment, so hold each one.', {
        notes: 'C4+D4+F#4+A4:w@D7 | B3+D4+G4:w@G | C4+E4+G4:w@C',
        bpm: 66,
      }),
      read(
        'Try it on a song',
        'Take any progression where a chord lasts for a whole bar, and look at the chord that follows. In the second half of the bar, play the V7 of what is coming. C, A minor, F, G can become C with E7, A minor with C7, F with D7, G. Use your ear to decide how many of these to keep. One or two usually sound better than all of them.',
      ),
    ],
    questions: [
      ask('What is V7/V in C major?', ['D7', 'G7', 'A7'], 'The target is G, and the V7 of G is D7.'),
      ask('Which chord does E7 usually lead to in C major?', ['A minor', 'G', 'F'], 'E is a 5th above A, so E7 is V7/vi.'),
      ask('What does the F♯ in D7 want to do?', ['Rise to G', 'Fall to E', 'Stay still'], 'It acts as a temporary leading tone.'),
      ask('What is V7/IV in C major?', ['C7', 'F7', 'B♭7'], 'The target is F, and a 5th above F is C.'),
      ask('What is V7/V in G major?', ['A7', 'D7', 'E7'], 'V in G is D, and a 5th above D is A.'),
      ask('Has a piece changed key when one secondary dominant appears?', ['No, it is a brief visit', 'Yes, always', 'Only in minor keys'], 'A real change of key needs to be confirmed by a cadence.'),
      ask('Why can the chord on the seventh note of the scale not be a target?', ['A diminished chord is too unstable', 'It is too high', 'It has no 5th above it'], 'Only major and minor chords can pass for a temporary home.'),
    ],
    sources: [
      hutchinson('Tonicization', '17.2 Tonicization'),
      hutchinson('SecondaryDominantsInMajorAndMinor', '17.3 Secondary Dominants in Major and Minor'),
      hutchinson('WritingSecondaryDominants', '17.5 Writing Secondary Dominants'),
    ],
    furtherReading: [
      more('ExamplesWithSecondaryDominants', 'Examples with Secondary Dominants', 'Excerpts from real pieces, so you can see them in use.'),
      mtNet(56, 'Circle Progressions', 'Explains why roots that fall by 5ths sound so natural.'),
      OMT,
    ],
  },
}

export const LONGER_FORMS: TheorySection = {
  title: 'Finding your way around a longer piece',
  body:
    'Songs follow AABA or verse and chorus, rondos keep returning to one tune, and sonatas set out two keys and then reconcile them. ' +
    'Knowing the plan turns six pages of notes into a handful of sections.',
  links: [
    { kind: 'song', songId: 'fur-elise', label: 'Für Elise: the refrain of a rondo' },
    { kind: 'song', songId: 'clementi-sonatina-1', label: 'Clementi: Sonatina Op. 36 No. 1' },
    { kind: 'song', songId: 'mozart-k545', label: 'Mozart: Sonata K. 545' },
  ],
  lesson: {
    minutes: 13,
    blocks: [
      read(
        'Why a map matters more as pieces grow',
        'A page of music can be learned by going through it from start to finish. Six pages cannot, or at least not efficiently. Long pieces are held together by a plan, and most of them use one of a few plans that composers shared. If you recognise which one you are looking at, you know roughly what to expect before you have read a bar.',
        'This lesson covers four. They nearly all grow out of the ABA idea from stage 4: say something, go away from it, come back.',
      ),
      read(
        'AABA: the song form',
        'Countless popular songs and jazz standards from the 1930s to the 1950s are built from four sections of eight bars each, making 32 bars in total. The main tune is A. You hear it twice, so that you remember it. Then comes a contrasting section, B, known as the **bridge** or the middle eight. Then A returns to round it off [1].',
        '"Over the Rainbow" and "Yesterday" are two well-known examples [1]. The bridge usually moves to a different harmonic area and ends on the V chord, so that the last A feels both expected and welcome.',
        'For you as a player, the arithmetic is encouraging. In a 32-bar AABA song there are about 16 bars to learn. The A sections may differ slightly at their ends, since the first leads back into itself, the second leads to the bridge and the third finishes. Those two-bar endings deserve most of your care.',
        'Many of these songs also have an introductory verse that singers often leave out. If a printed copy starts with music that you do not recognise, look further on for the word "refrain" or "chorus".',
      ),
      see(
        'A 32-bar song. Three of the four sections are the same tune.',
        'Four equal blocks: A, main tune; A, main tune again; B, the bridge, ends on V; A, main tune returns. Each is eight bars.',
        {
          type: 'form',
          rows: [
            {
              label: 'AABA, 8 bars each',
              sections: [
                { letter: 'A', label: 'main tune', len: 1 },
                { letter: 'A', label: 'again', len: 1 },
                { letter: 'B', label: 'bridge, ends on V', len: 1, tone: 2 },
                { letter: 'A', label: 'returns', len: 1 },
              ],
            },
          ],
        },
      ),
      hear('a miniature AABA: the A phrase', 'Imagine hearing this twice. It comes to rest at home.', {
        notes: 'E4:q G4:q A4:q G4:q | E4:q D4:q C4:h',
        bpm: 100,
      }),
      hear('the bridge, and A again', 'Two bars of something new that end on G, over the V chord. Then the tune is back.', {
        notes: 'A4:q A4:q C5:q A4:q | G4:q F#4:q G4:h | E4:q G4:q A4:q G4:q | E4:q D4:q C4:h',
        bpm: 100,
      }),
      read(
        'Verse and chorus',
        'From the 1960s onwards, most pop and rock songs moved to a different plan: **verse-chorus form** [4]. The verse tells the story, so its words change each time. The chorus carries the title and the most memorable tune, and its words stay the same. It is usually louder, fuller or higher than the verse.',
        'A **prechorus** may come between them. It builds energy and leads away from the home chord, so that the chorus arrives with a bang. The **bridge** has a different role from the one in AABA. It normally appears only once, late in the song, just before the final chorus.',
        'When you play such a song on the piano, the notes may hardly change between verse and chorus, so you have to create the contrast. Keep the verse thin and quiet, perhaps with single bass notes. Save octaves, fuller chords and a busier rhythm for the chorus.',
      ),
      see(
        'A typical verse-chorus song. Each cycle builds up to the chorus, and the bridge comes once.',
        'Three rows. Cycle one: verse, prechorus, chorus. Cycle two: verse, prechorus, chorus. Ending: bridge, then chorus.',
        {
          type: 'form',
          rows: [
            {
              label: 'First cycle',
              sections: [
                { letter: 'V', label: 'verse 1', len: 2 },
                { letter: 'P', label: 'prechorus', len: 1, tone: 3 },
                { letter: 'C', label: 'chorus', len: 2, tone: 2 },
              ],
            },
            {
              label: 'Second cycle',
              sections: [
                { letter: 'V', label: 'verse 2, new words', len: 2 },
                { letter: 'P', label: 'prechorus', len: 1, tone: 3 },
                { letter: 'C', label: 'chorus, same words', len: 2, tone: 2 },
              ],
            },
            {
              label: 'Ending',
              sections: [
                { letter: 'B', label: 'bridge, only once', len: 2, tone: 3 },
                { letter: 'C', label: 'final chorus', len: 3, tone: 2 },
              ],
            },
          ],
        },
      ),
      read(
        'Rondo: the tune that keeps coming back',
        'In a **rondo**, one section keeps returning, with different music in between. The returning part is called the refrain, and the sections in between are called episodes. The five-part version is ABACA, and a longer version runs ABACABA [2].',
        'The refrain is always in the home key. The episodes go elsewhere, to the dominant, to the relative major or minor, or to the minor version of the home key. They can be stormier or more playful, because you know that the refrain will come back and calm things down.',
        '"Für Elise" is the rondo most pianists meet first. The famous opening is A. There is a gentle episode in F major, then A, then a darker episode over a repeated low A, then A for the last time. A great many people can play the refrain and have never tried the episodes. If that includes you, notice that once you have the refrain, more than half the sounding length of the piece is already done.',
        'In a rondo, there is usually a short passage that leads from the end of each episode back to the refrain. It is called a **retransition**. These passages are often the hardest bars to memorise, because each is different and all lead to the same place.',
      ),
      see(
        'Two rondo plans. Everything marked A is the same refrain.',
        'Top row: A, B, A, C, A. Bottom row: A, B, A, C, A, B, A. The A blocks are labelled refrain and the others episode.',
        {
          type: 'form',
          rows: [
            {
              label: 'Five-part rondo, as in Für Elise',
              sections: [
                { letter: 'A', label: 'refrain', len: 1 },
                { letter: 'B', label: 'episode', len: 1, tone: 2 },
                { letter: 'A', label: 'refrain', len: 1 },
                { letter: 'C', label: 'episode', len: 1, tone: 3 },
                { letter: 'A', label: 'refrain', len: 1 },
              ],
            },
            {
              label: 'Seven-part rondo',
              sections: [
                { letter: 'A', label: 'refrain', len: 1 },
                { letter: 'B', label: 'episode', len: 1, tone: 2 },
                { letter: 'A', label: 'refrain', len: 1 },
                { letter: 'C', label: 'episode', len: 1, tone: 3 },
                { letter: 'A', label: 'refrain', len: 1 },
                { letter: 'B', label: 'episode', len: 1, tone: 2 },
                { letter: 'A', label: 'refrain', len: 1 },
              ],
            },
          ],
        },
      ),
      read(
        'Sonata form: two keys and a homecoming',
        '**Sonata form** is the plan behind the first movements of most Classical sonatas and symphonies. It has three large sections [3].',
        'The **exposition** presents the material. A first theme appears in the home key. A passage of scales or broken chords, the transition, moves the music to a new key, usually V if the piece is in major. A second theme appears there, often gentler. Then the exposition closes in the new key, and it is normally repeated.',
        'The **development** takes pieces of those themes and puts them through different keys. It is the least predictable part. The **recapitulation** brings everything back, with one crucial difference: the second theme is now in the home key too. The disagreement between the two keys is resolved. That is the point of the whole form, and it is why the recapitulation is not just a repeat.',
        'A sonatina can be a small sonata of this kind. In a stricter sense, sonatina form means sonata form with no development [3].',
      ),
      see(
        'Sonata form in a major key. Follow the second theme: first it is in V, and later it is at home.',
        'Three rows. Exposition: theme one at home in I, transition, theme two in V. Development: travels through several keys. Recapitulation: theme one in I, transition, theme two in I.',
        {
          type: 'form',
          rows: [
            {
              label: 'Exposition (usually repeated)',
              sections: [
                { letter: '1', label: 'first theme, in I', len: 2 },
                { letter: '~', label: 'transition', len: 1, tone: 3 },
                { letter: '2', label: 'second theme, in V', len: 2, tone: 2 },
              ],
            },
            { label: 'Development', sections: [{ letter: '?', label: 'pieces of both themes, several keys', len: 1, tone: 3 }] },
            {
              label: 'Recapitulation',
              sections: [
                { letter: '1', label: 'first theme, in I', len: 2 },
                { letter: '~', label: 'transition', len: 1, tone: 3 },
                { letter: '2', label: 'second theme, now in I', len: 2 },
              ],
            },
          ],
        },
      ),
      read(
        'Using the plan at the piano',
        'Before you start a long piece, write the section letters in the score and note the key of each one. Then list the sections on paper and tick off what is the same. In a sonata movement, the recapitulation is mostly the exposition with a detour, so learn the two side by side and circle the bar where they part.',
        'Work on sections out of order. Try the last one first, so that you are always moving towards something familiar. For memory, practise starting from each letter. If you can begin cold at any of five places, a slip in performance costs a bar and not the whole piece.',
        'Composers also enjoy breaking the plan, and knowing it lets you share the joke. Mozart begins the recapitulation of his Sonata K. 545 in F major, not in C. Clementi brings back the opening of his first sonatina an octave lower than before. You would not notice either without a sense of what was supposed to happen.',
      ),
      play('the same theme in two keys', 'A small taste of the sonata idea. The theme appears in G, as it would in the exposition, and then in C, as it would in the recapitulation. The fingering is the same for both.', {
        notes: 'D5:q B4:q G4:q B4:q | A4:q F#4:q G4:h | G4:q E4:q C4:q E4:q | D4:q B3:q C4:h',
        bpm: 88,
      }),
    ],
    questions: [
      ask('In verse-chorus form, which section keeps the same words each time?', ['The chorus', 'The verse', 'The bridge'], 'The verse moves the story on, and the chorus carries the title.'),
      ask('What is the B section of an AABA song called?', ['The bridge', 'The refrain', 'The coda'], 'It is also known as the middle eight.'),
      ask('How many bars of different material are in a typical 32-bar AABA song?', ['About 16', '32', 'About 8'], 'One A section and one B section, eight bars each.'),
      ask('What defines a rondo?', ['A refrain that keeps returning', 'Two repeated halves', 'A change of tempo'], 'Episodes come between the returns.'),
      ask('What is the plan of Für Elise?', ['ABACA', 'AABA', 'AB'], 'The well-known refrain is heard three times, with two episodes between.'),
      ask('What changes for the second theme in the recapitulation?', ['It is now in the home key', 'It is left out', 'It is played first'], 'In the exposition it was in a different key.'),
      ask('What happens in the development?', ['Themes travel through several keys', 'The opening is repeated exactly', 'The piece ends'], 'It is the least predictable part of the form.'),
      ask('In a major-key sonata, which key does the second theme usually appear in first?', ['V', 'IV', 'I'], 'The transition leads from the home key to the dominant.'),
    ],
    sources: [
      hutchinson('AABAForm', '12.2 AABA Form'),
      hutchinson('RondoForm', '25.3 Rondo Form'),
      hutchinson('SonataIntroduction', '25.1 Sonata Form'),
      omt('verse-chorus-form', 'Verse-Chorus Form'),
    ],
    furtherReading: [
      OMT_FORM,
      {
        title: 'IMSLP: free scores',
        url: 'https://imslp.org/',
        note: 'Download a Clementi or Kuhlau sonatina and label its sections with a pencil.',
      },
    ],
  },
}

export const SWING: TheorySection = {
  title: 'Swing and the backbeat',
  body:
    'In swing, pairs of eighth notes are written evenly and played long-short. Add a gentle accent on beats 2 and 4, the ' +
    'backbeat, and a plain tune starts to sound like jazz.',
  links: [
    { kind: 'lesson', lessonId: 'jazz-blues-scale-C', label: 'Practise the C blues scale with a swing feel' },
    { kind: 'song', songId: 'twelve-bar-blues-c', label: '12-bar blues in C' },
    { kind: 'song', songId: 'when-the-saints-stride', label: 'When the Saints, in stride style' },
  ],
  lesson: {
    minutes: 12,
    blocks: [
      read(
        'What is written and what is played',
        'Open a book of jazz tunes and you will see ordinary pairs of eighth notes. Play them exactly as written and they sound like a typewriter. Jazz musicians read the same page and play something different: the first note of each pair is longer and the second is shorter and later.',
        'These are **swing eighths**. The usual explanation is that the beat is divided into three, and the first note takes two of the three parts. That gives a ratio of about two to one [1]. Eighths played evenly are called **straight**.',
        'So why not write it properly, as triplets? Because the page would be cluttered with brackets and little 3s, and it would be no more accurate. It is simpler to write straight eighths and put the word "Swing" at the top. Often even that is missing, and the style tells you.',
        'Not all jazz swings. Latin styles such as bossa nova use straight eighths, and so does most rock and funk. Ragtime, which came before jazz, is normally played straight too, though you will hear both. If a chart says "Latin", "bossa" or "straight 8ths", put the long-short pattern away.',
      ),
      see(
        'Two beats, each divided into three. The second note of a swung pair waits for the last third of the beat.',
        'A grid of two beats, each with three parts. In the straight row each beat is split exactly in half. In the swing row the first note of each beat takes two parts and the second takes one.',
        {
          type: 'beats',
          counts: ['1', 'trip', 'let', '2', 'trip', 'let'],
          strong: [0, 3],
          rows: [
            {
              label: 'Straight',
              blocks: [
                { at: 0, len: 1.5, label: 'one' },
                { at: 1.5, len: 1.5, label: 'and' },
                { at: 3, len: 1.5, label: 'two' },
                { at: 4.5, len: 1.5, label: 'and' },
              ],
            },
            {
              label: 'Swing',
              blocks: [
                { at: 0, len: 2, label: 'one', tone: 2 },
                { at: 2, len: 1, label: 'and', tone: 2 },
                { at: 3, len: 2, label: 'two', tone: 2 },
                { at: 5, len: 1, label: 'and', tone: 2 },
              ],
            },
          ],
        },
      ),
      hear('straight eighths', 'Exactly as written. Every eighth note is the same length.', {
        notes: 'C4:8 D4:8 E4:8 G4:8 A4:8 G4:8 E4:q | G4:8 E4:8 D4:8 E4:8 C4:h',
        bpm: 112,
      }),
      hear('the same notes, swung', 'The page looks identical. Only the second eighth of each beat has moved.', {
        notes: 'C4:8 D4:8 E4:8 G4:8 A4:8 G4:8 E4:q | G4:8 E4:8 D4:8 E4:8 C4:h',
        bpm: 112,
        swing: true,
      }),
      read(
        'Two to one is only a starting point',
        'The ratio is not fixed. It changes from player to player and from piece to piece. In general, fast tunes are played closer to straight, and slow ones swing harder [1]. At a very quick tempo there is no time for a pronounced long-short, and trying to force one sounds jerky.',
        'This app always plays exactly two to one, so treat its examples as a diagram of the rhythm. For the real thing, listen to recordings. Count Basie\'s band is a good place to begin. Play one short phrase over and over, and imitate it the way a child copies an accent. Swing is learned by ear much more than by arithmetic.',
        'One thing to avoid is turning it into a dotted eighth and a sixteenth. That is a ratio of three to one, and it sounds stiff and march-like. If your swing feels bumpy, the short note is probably too short. Relax it.',
        'Quarter notes matter as well. In swing they are often played a little short, with a small space after each, while the eighths stay connected. That contrast between springy quarters and smooth eighths does as much for the style as the uneven rhythm does.',
      ),
      read(
        'The backbeat',
        'In classical music in 4/4, beats 1 and 3 are the strong ones. In jazz, and in most of the pop and rock that grew out of it, the accent goes on 2 and 4. This is the **backbeat**. A jazz drummer closes the hi-hat on it, and a rock drummer hits the snare.',
        'Beat 1 has not lost its importance. Chords still tend to change there, and the bass still plays the root. It is simply not the loudest beat [1]. The tension between where the harmony is strong and where the accent falls is what gives the music its lift.',
        'It changes how you practise. Clap along with a recording on 2 and 4, not on 1 and 3. If it feels odd, say all four numbers aloud and clap only on the even ones. Teachers often suggest setting the metronome to half speed and hearing the clicks as 2 and 4. It is uncomfortable for a week and then transforms your time.',
      ),
      see(
        'Where the accents fall. The beats are the same, but the weight has moved.',
        'A bar of four beats. In the classical row beats one and three are marked strong. In the jazz row beats two and four are marked accent.',
        {
          type: 'beats',
          counts: ['1', '2', '3', '4'],
          strong: [0],
          rows: [
            {
              label: 'Classical',
              blocks: [
                { at: 0, len: 1, label: 'Strong', tone: 2 },
                { at: 1, len: 1, label: 'light' },
                { at: 2, len: 1, label: 'strong', tone: 2 },
                { at: 3, len: 1, label: 'light' },
              ],
            },
            {
              label: 'Jazz',
              blocks: [
                { at: 0, len: 1, label: 'root' },
                { at: 1, len: 1, label: 'CLAP', tone: 2 },
                { at: 2, len: 1, label: 'light' },
                { at: 3, len: 1, label: 'CLAP', tone: 2 },
              ],
            },
          ],
        },
      ),
      hear('a backbeat in the left hand', 'A low note on 1 and 3, and a short accented chord on 2 and 4. The right hand swings over the top.', {
        notes: 'C5:8 D5:8 E5:8 G5:8 A5:8 G5:8 E5:q | G5:8 E5:8 D5:8 E5:8 C5:h',
        left: "!mp C3:q E3+G3+A3:q'> G2:q E3+G3+A3:q'> | C3:q E3+G3+A3:q'> G2:q E3+G3+A3:q'>",
        bpm: 112,
        swing: true,
      }),
      read(
        'Accents off the beat',
        'Within a swung line, the short off-beat notes are often the ones that receive a slight accent. This is the reverse of what classical training teaches. It gives the line its forward motion, because each off-beat note seems to push into the next beat.',
        'Jazz also loves to leave the strong beat empty. A phrase may start just after beat 1, or a long note may be struck on the "and" of 4 and tied over the barline. You met this in stage 3 as syncopation. With swing, the early note comes later in the beat than it would in straight time, so it sits right up against the barline.',
        'Make sure that an early note really replaces the one on the beat. Beginners often play it early and then strike it again on beat 1 for safety, which cancels the effect. Hold it, count the silent "one", and trust that the listener feels the beat without being told.',
      ),
      hear('landing early', 'The last note is written on the "and" of 4 and tied over. It arrives just ahead of the bar.', {
        notes: 'r:8 E4:8 G4:8 A4:8 G4:8 E4:8 D4:8 C4:8~> | C4:w',
        bpm: 112,
        swing: true,
      }),
      play('swing a riff', 'Say "doo-ba doo-ba" as you play, with a long "doo". Tap your foot on 2 and 4. The app checks only the notes, so the feel is up to you.', {
        notes: 'C4:8 D4:8 E4:8 G4:8 A4:8 G4:8 E4:q | G4:8 E4:8 D4:8 E4:8 C4:h',
        bpm: 92,
        swing: true,
      }),
      read(
        'Getting it into your hands',
        'Start with a single note. Set a slow beat and repeat one key with a long-short rhythm until it feels lazy and comfortable. Then do the same with five notes up and down, then the blues scale. Keep the line legato, since short, detached swing eighths sound comical.',
        'After that, take a tune you know, such as "When the Saints Go Marching In", and play it twice, once straight and once swung. If you can switch between them at will, in the middle of a phrase, then you have it.',
      ),
    ],
    questions: [
      ask('In a swung pair of eighths, which note is longer?', ['The first', 'The second', 'Neither'], 'The pattern is long-short.'),
      ask('How are swing eighths usually written?', ['As ordinary eighths', 'As triplets', 'As dotted notes'], 'The performer is expected to know, or the score says "Swing".'),
      ask('What tends to happen to swing at fast tempos?', ['It gets closer to straight', 'It gets more uneven', 'It disappears from the page'], 'Slower tunes usually swing harder.'),
      ask('Which beats does the backbeat accent?', ['2 and 4', '1 and 3', 'Only 1'], 'It is the opposite of the usual classical pattern.'),
      ask('Where do chords still tend to change in jazz?', ['On beat 1', 'On beat 2', 'On beat 4'], 'Beat 1 is still important, though it may not be the loudest.'),
      ask('What does playing swing as a dotted eighth and a sixteenth sound like?', ['Stiff, like a march', 'Perfect swing', 'Straight eighths'], 'The short note comes too late and too quickly.'),
      ask('You set a metronome to half speed to practise jazz. Which beats are the clicks?', ['2 and 4', '1 and 3', '1 and 2'], 'It trains you to feel the backbeat and to supply beat 1 yourself.'),
    ],
    sources: [omt('swing-rhythms', 'Swing Rhythms')],
    furtherReading: [
      {
        title: 'Wikipedia: Swing (jazz performance style)',
        url: 'https://en.wikipedia.org/wiki/Swing_(jazz_performance_style)',
        note: 'Covers the history of the feel and the research into how uneven swing really is.',
      },
      {
        title: 'Open Music Theory: Blues Harmony',
        url: 'https://viva.pressbooks.pub/openmusictheory/chapter/blues-harmony/',
        note: 'What to play underneath once your right hand is swinging.',
      },
    ],
  },
}
