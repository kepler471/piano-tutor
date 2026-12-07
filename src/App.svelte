<script lang="ts">
  import type { Component } from 'svelte'
  import { SCREENS, screenRoute, type ScreenRoute } from './lib/screens'
  import { currentRoute, navigate } from './router.svelte'
  import PathBar from './components/PathBar.svelte'
  import VoiceButton from './components/VoiceButton.svelte'
  import VoiceHud from './components/VoiceHud.svelte'
  import Home from './screens/Home.svelte'
  import LearningPathScreen from './screens/LearningPathScreen.svelte'
  import GuideScreen from './screens/GuideScreen.svelte'
  import TheoryScreen from './screens/TheoryScreen.svelte'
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

  const components: Record<ScreenRoute, Component> = {
    '/': Home,
    '/path': LearningPathScreen,
    '/guide': GuideScreen,
    '/theory': TheoryScreen,
    '/chord-path': ChordPathScreen,
    '/scales': ScalesLibrary,
    '/chords': ChordsLibrary,
    '/circle': CircleOfFifths,
    '/practice': Practice,
    '/quizzes': Quizzes,
    '/rhythm': RhythmTrainer,
    '/songs': Songs,
    '/play': FreePlay,
    '/tuner': Tuner,
    '/settings': Settings,
  }

  const route = $derived(currentRoute())
  const Screen = $derived(components[screenRoute(route) ?? '/'])
</script>

<nav>
  <span class="brand">🎹 Piano Tutor</span>
  {#each SCREENS as l (l.route)}
    <button class="nav-link" class:active={route === l.route} onclick={() => navigate(l.route)}>
      {l.label}
    </button>
  {/each}
  <VoiceButton />
</nav>

<main>
  <Screen />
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
