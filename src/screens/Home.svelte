<script lang="ts">
  import NextUpCard from '../components/NextUpCard.svelte'
  import { practiceHistory } from '../lib/practice/history.svelte'
  import { dayStreak, weekSegments } from '../lib/practice/stats'
  import { navigate } from '../router.svelte'

  const recent = $derived(practiceHistory.records.slice(0, 6))
  const streak = $derived(dayStreak(practiceHistory.records, new Date()))
  const weekCount = $derived(weekSegments(practiceHistory.records, new Date()))

  // One-time welcome for first-run users (a UI flag, not progress tracking).
  const WELCOMED_KEY = 'piano-tutor.welcomed'
  let welcomed = $state(localStorage.getItem(WELCOMED_KEY) === '1')

  function dismissWelcome() {
    localStorage.setItem(WELCOMED_KEY, '1')
    welcomed = true
  }

  const sections: { route: string; title: string; desc: string }[] = [
    {
      route: '/guide',
      title: 'Learning Guide',
      desc: 'The whole map: six stages from first notes to intermediate playing, with everything in the app placed where it fits.',
    },
    {
      route: '/theory',
      title: 'Theory',
      desc: 'Every theory lesson and short text in one list, with a mark on the ones you have read.',
    },
    {
      route: '/chord-path',
      title: 'Chord Path',
      desc: 'A guided course on chords: build them, connect them, learn why progressions work, and end up accompanying songs from chord symbols.',
    },
    {
      route: '/scales',
      title: 'Scales',
      desc: 'All major and minor scales with sheet music and standard fingering, one octave up and down.',
    },
    {
      route: '/chords',
      title: 'Chords',
      desc: 'Triads and 7th chords in every key and inversion, with notation and fingering.',
    },
    {
      route: '/circle',
      title: 'Circle of Fifths',
      desc: 'The map of the twelve keys — key signatures, relative minors and why music modulates where it does, on an interactive wheel.',
    },
    {
      route: '/practice',
      title: 'Practice',
      desc: 'Guided beginner routines — five-finger positions, Hanon, scales, cadences and sight-reading — with live feedback from your piano.',
    },
    {
      route: '/quizzes',
      title: 'Quizzes',
      desc: 'Train your ear and your reading: intervals, chords, cadences and scales by ear; notes, key signatures and harmony on the page.',
    },
    {
      route: '/rhythm',
      title: 'Rhythm Trainer',
      desc: 'Tap rhythms against the metronome — from steady quarters to swing and jazz comping — with millisecond feedback.',
    },
    {
      route: '/songs',
      title: 'Songs',
      desc: 'Graded sheet music from Ode to Joy to the blues — the score waits for you. Import your own MusicXML or MIDI.',
    },
    {
      route: '/play',
      title: 'Free Play',
      desc: 'Play anything: the app listens through the microphone, lights up the keys you press, and writes what you play as sheet music.',
    },
    {
      route: '/tuner',
      title: 'Note Detector',
      desc: 'Single-note detector and tuner — check what the app hears and how it is calibrated.',
    },
    {
      route: '/settings',
      title: 'Settings',
      desc: 'Tuning reference, detection options, practice defaults, voice-control diagnostics and offline status.',
    },
  ]
</script>

<section>
  <h1>Piano Tutor</h1>
  <p class="hint">
    A practice companion for your piano. Plug in a MIDI keyboard for instant, accurate feedback —
    or use no gear at all and let it listen through your microphone.
  </p>

  {#if !welcomed}
    <div class="welcome">
      <h2>Welcome — here's how this works</h2>
      <ol>
        <li><strong>Sit at your piano.</strong> Any acoustic or electric piano works — no cables needed.</li>
        <li>
          <strong>The app listens through your microphone.</strong> When you press "Start listening" in a
          lesson, allow microphone access — everything runs on your device. Wrong notes flash red, and the
          score always waits for you. A MIDI keyboard also works and is even more accurate.
        </li>
        <li>
          <strong>Not sure what to play?</strong> “Next up” below always has one suggestion. Press Start,
          practice, and say how it went. Already play a little? Choose your stage on the
          <a href="#/path">learning path</a>.
        </li>
      </ol>
      <div class="welcome-actions">
        <button class="primary" onclick={dismissWelcome}>Got it</button>
      </div>
    </div>
  {/if}

  <NextUpCard showPathLink />

  <h2 class="browse-h">Or choose for yourself</h2>
  <div class="grid">
    {#each sections as s (s.route)}
      <button class="tile" onclick={() => navigate(s.route)}>
        <h2>{s.title}</h2>
        <p>{s.desc}</p>
      </button>
    {/each}
  </div>

  {#if recent.length}
    <h2 class="recent-h">Recent practice</h2>
    <p class="hint">
      {(streak > 1 ? `🔥 ${streak}-day streak · ` : '') +
        `${weekCount} segment${weekCount === 1 ? '' : 's'} this week` +
        (practiceHistory.today.length ? ` · ${practiceHistory.today.length} today — keep it up!` : '')}
    </p>
    <ul class="recent">
      {#each recent as r (r.at)}
        <li>
          <strong>{r.title}</strong> · {r.segment} ·
          {#if r.score}
            {r.score.correct}/{r.score.total} correct{r.score.correct === r.score.total ? ' ✨' : ''}
          {:else}
            {r.mistakes === 0 ? 'flawless ✨' : `${r.mistakes} wrong note${r.mistakes === 1 ? '' : 's'}`}{(r.skips ?? 0) > 0
              ? ` · ${r.skips} slipped by`
              : ''}
          {/if}
          <span class="when">{new Date(r.at).toLocaleString()}</span>
        </li>
      {/each}
    </ul>
  {/if}
</section>

<style>
  .welcome {
    margin-top: 16px;
    padding: 18px 20px;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    background: #fff;
  }
  .welcome h2 {
    margin: 0 0 10px;
    font-size: 17px;
    color: #1d4ed8;
  }
  .welcome ol {
    margin: 0;
    padding-left: 20px;
    font-size: 14px;
    line-height: 1.6;
    color: #334155;
  }
  .welcome li + li {
    margin-top: 6px;
  }
  .welcome-actions {
    display: flex;
    gap: 10px;
    margin-top: 14px;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 16px;
    margin-top: 12px;
  }
  .browse-h {
    margin-top: 28px;
  }
  .tile {
    text-align: left;
    padding: 20px;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    background: #fff;
    cursor: pointer;
    transition: box-shadow 0.15s;
  }
  .tile:hover {
    box-shadow: 0 4px 12px rgba(15, 23, 42, 0.08);
  }
  .tile h2 {
    margin: 0 0 8px;
    font-size: 18px;
  }
  .tile p {
    margin: 0;
    color: #64748b;
    font-size: 14px;
    line-height: 1.45;
  }
  .recent-h {
    margin-top: 32px;
  }
  .recent {
    list-style: none;
    padding: 0;
    margin: 12px 0 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .recent li {
    background: #fff;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 10px 14px;
    font-size: 14px;
  }
  .when {
    float: right;
    color: #94a3b8;
    font-size: 12px;
  }
</style>
