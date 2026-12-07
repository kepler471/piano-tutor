<script lang="ts">
  import { currentRoute, navigate } from './router.svelte'
  import PathBar from './components/PathBar.svelte'
  import VoiceButton from './components/VoiceButton.svelte'
  import VoiceHud from './components/VoiceHud.svelte'
  import Home from './screens/Home.svelte'
  import LearningPathScreen from './screens/LearningPathScreen.svelte'
  import GuideScreen from './screens/GuideScreen.svelte'
  import ChordPathScreen from './screens/ChordPathScreen.svelte'
  import ScalesLibrary from './screens/ScalesLibrary.svelte'
  import CircleOfFifths from './screens/CircleOfFifths.svelte'
  import ChordsLibrary from './screens/ChordsLibrary.svelte'
  import Practice from './screens/Practice.svelte'
  import Quizzes from './screens/Quizzes.svelte'
  import RhythmTrainer from './screens/RhythmTrainer.svelte'
  import Songs from './screens/Songs.svelte'
  import FreePlay from './screens/FreePlay.svelte'
  import Tuner from './screens/Tuner.svelte'
  import Settings from './screens/Settings.svelte'

  const links = [
    { route: '/', label: 'Home' },
    { route: '/path', label: 'Learning Path' },
    { route: '/guide', label: 'Guide' },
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
  ]

  const route = $derived(currentRoute())
</script>

<nav>
  <span class="brand">🎹 Piano Tutor</span>
  {#each links as l (l.route)}
    <button class="nav-link" class:active={route === l.route} onclick={() => navigate(l.route)}>
      {l.label}
    </button>
  {/each}
  <VoiceButton />
</nav>

<main>
  {#if route === '/path'}
    <LearningPathScreen />
  {:else if route === '/guide'}
    <GuideScreen />
  {:else if route === '/chord-path'}
    <ChordPathScreen />
  {:else if route === '/scales'}
    <ScalesLibrary />
  {:else if route === '/chords'}
    <ChordsLibrary />
  {:else if route === '/circle'}
    <CircleOfFifths />
  {:else if route === '/practice'}
    <Practice />
  {:else if route === '/quizzes' || route === '/ear'}
    <Quizzes />
  {:else if route === '/rhythm'}
    <RhythmTrainer />
  {:else if route === '/songs'}
    <Songs />
  {:else if route === '/play'}
    <FreePlay />
  {:else if route === '/tuner'}
    <Tuner />
  {:else if route === '/settings'}
    <Settings />
  {:else}
    <Home />
  {/if}
</main>

<PathBar />
<VoiceHud />

<style>
  nav {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 10px 20px;
    background: #fff;
    border-bottom: 1px solid #e2e8f0;
    position: sticky;
    top: 0;
    z-index: 10;
    flex-wrap: wrap;
  }
  .brand {
    font-weight: 700;
    margin-right: 16px;
  }
  .nav-link {
    border: none;
    background: none;
    padding: 8px 12px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 14px;
    color: #475569;
  }
  .nav-link:hover {
    background: #f1f5f9;
  }
  .nav-link.active {
    background: #eff6ff;
    color: #1d4ed8;
    font-weight: 600;
  }
  main {
    max-width: 1000px;
    margin: 0 auto;
    padding: 24px 20px calc(80px + var(--path-bar-height, 0px));
  }
</style>
