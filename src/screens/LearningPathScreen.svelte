<script lang="ts">
  import BackToGuide from '../components/BackToGuide.svelte'
  import GlossText from '../components/GlossText.svelte'
  import LinkChips from '../components/LinkChips.svelte'
  import NextUpCard from '../components/NextUpCard.svelte'
  import PathRatingButtons from '../components/PathRatingButtons.svelte'
  import TheoryLessonView from '../components/TheoryLessonView.svelte'
  import { GUIDE_STAGES, guideHref, type GuideLink, type GuideSource } from '../lib/data/guide'
  import { LEARNING_PATH, pathItemHref, STRAND_LABELS, type PathItem } from '../lib/data/learningPath'
  import { learningPath } from '../lib/practice/learningPath.svelte'
  import { dueItems, RATING_LABELS, stageProgress } from '../lib/practice/pathScheduler'
  import { currentParams } from '../router.svelte'

  // Theory is read right here (?read=<item id>); everything else has a screen.
  const reading = $derived(learningPath.item(currentParams().read ?? ''))

  const SOURCES: readonly string[] = ['guide', 'chord-path', 'theory'] satisfies GuideSource[]
  const from = $derived(currentParams().from ?? '')
  const source = $derived(SOURCES.includes(from) ? (from as GuideSource) : 'path')

  // PathBar asks for the rating when this is the current activity. Otherwise
  // it is given on the page, wherever the page was opened from.
  const inPathBar = $derived(from === 'path' && learningPath.active?.id === reading?.id)
  let saved = $state(false)
  $effect(() => {
    void reading?.id
    saved = false
  })

  const path = $derived(learningPath.state)
  const progress = $derived(stageProgress(LEARNING_PATH, path, path.stage))
  const dueCount = $derived(dueItems(LEARNING_PATH, path, new Date()).length)
  const tried = $derived(LEARNING_PATH.filter((i) => path.entries[i.id]?.last !== undefined).length)

  function status(item: PathItem): string {
    const e = path.entries[item.id]
    if (e?.retired) return 'Removed'
    if (e?.last === undefined) return 'Not tried yet'
    if (!e.card) return 'Done'
    const due = new Date(e.card.due)
    const when = due <= new Date() ? 'due now' : `back on ${due.toLocaleDateString()}`
    return `${RATING_LABELS[e.last]}, ${when}`
  }

  function start(item: PathItem) {
    learningPath.start(item)
    window.location.hash = pathItemHref(item)
  }
</script>

{#snippet back()}
  {#if from}
    <BackToGuide />
  {:else}
    <p class="back"><a href="#/path">← Back to your learning path</a></p>
  {/if}
{/snippet}

<section>
  {#if reading?.theory}
    {@render back()}
    <h1>{reading.title}</h1>
    {#if reading.theory.lesson}
      {#key reading.id}
        <TheoryLessonView
          summary={reading.theory.body}
          lesson={reading.theory.lesson}
          review={path.entries[reading.id]?.last !== undefined}
        />
      {/key}
    {/if}
    <div class="card">
      {#if !reading.theory.lesson}
        <p class="body"><GlossText text={reading.theory.body} /></p>
      {/if}
      {#if reading.theory.links.length}
        <p class="hint">Try it out:</p>
        <LinkChips links={reading.theory.links} href={(l: GuideLink) => guideHref(l, source)} />
      {/if}
      {#if saved}
        <p class="body" role="status">✓ Marked as read.</p>
        {@render back()}
      {:else if !inPathBar}
        <p class="hint">
          {reading.reviewable
            ? 'Finished reading? Say how well you know it, and your learning path will bring it back then.'
            : 'Finished reading?'}
        </p>
        <PathRatingButtons item={reading} doneLabel="Mark as read" onrated={() => (saved = true)} />
      {/if}
    </div>
  {:else}
    <h1>Learning Path</h1>
    <p class="hint">
      One thing at a time, at your level. What you've practiced comes back just before you'd forget it.
      You judge how it went, so a note the microphone missed never holds you back.
    </p>

    <NextUpCard />

    <h2 class="section-h">Where you are</h2>
    <div class="card">
      <label class="stage-pick">
        Stage
        <select
          value={String(path.stage)}
          onchange={(e) => learningPath.chooseStage(Number(e.currentTarget.value))}
        >
          {#each GUIDE_STAGES as stage, i (stage.id)}
            <option value={String(i + 1)}>{stage.title.replace(/^Stage /, '')}</option>
          {/each}
        </select>
      </label>
      <p class="hint">
        Too easy or too hard? Pick another stage at any time. You move up by yourself once you've tried the
        stage's main activities.
      </p>
      <progress value={progress.done} max={progress.total} aria-label="Stage progress"></progress>
      <p class="hint">
        {progress.done} of {progress.total} main activities tried in this stage
        {#if progress.done === progress.total && progress.weak > 0}
          · {progress.weak} still need work, or choose the next stage whenever you like
        {/if}
        · {dueCount} review{dueCount === 1 ? '' : 's'} due today · {tried} of {LEARNING_PATH.length} tried overall
      </p>
    </div>

    <h2 class="section-h">Everything on the path</h2>
    {#each GUIDE_STAGES as stage, i (stage.id)}
      {@const items = LEARNING_PATH.filter((item) => item.stage === i + 1)}
      <details class="stage">
        <summary>{stage.title} ({items.length})</summary>
        <ul>
          {#each items as item (item.id)}
            {@const entry = path.entries[item.id]}
            <li class:removed={entry?.retired}>
              <button class="item" onclick={() => start(item)}>{item.title}</button>
              <span class="meta">{STRAND_LABELS[item.strand]} · {status(item)}</span>
              {#if entry?.retired}
                <button class="ghost small" onclick={() => learningPath.restore(item)}>Restore</button>
              {:else}
                <button class="ghost small" onclick={() => learningPath.retire(item)} aria-label={`Remove ${item.title}`}>
                  Remove
                </button>
              {/if}
            </li>
          {/each}
        </ul>
      </details>
    {/each}
  {/if}
</section>

<style>
  .back {
    margin: 0 0 4px;
    font-size: 14px;
  }
  .back a {
    color: #1d4ed8;
    text-decoration: none;
  }
  .body {
    margin: 0;
    line-height: 1.65;
    color: #334155;
  }
  .section-h {
    margin: 28px 0 12px;
  }
  .stage-pick {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
    font-weight: 600;
  }
  .stage-pick select {
    max-width: 100%;
    padding: 6px 10px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    background: #fff;
    font: inherit;
    font-size: 14px;
  }
  progress {
    width: 100%;
    accent-color: #1d4ed8;
  }
  .stage {
    margin-top: 10px;
    padding: 12px 16px;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    background: #fff;
  }
  .stage summary {
    cursor: pointer;
    font-weight: 600;
  }
  .stage ul {
    list-style: none;
    margin: 10px 0 0;
    padding: 0;
  }
  .stage li {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 2px 12px;
    padding: 6px 0;
    border-top: 1px solid #f1f5f9;
  }
  .item {
    flex: 1 1 260px;
    padding: 0;
    border: none;
    background: none;
    color: #1d4ed8;
    font-size: 14px;
    text-align: left;
    cursor: pointer;
  }
  .removed .item {
    color: #64748b;
    text-decoration: line-through;
  }
  .meta {
    font-size: 12px;
    color: #64748b;
  }
  .small {
    font-size: 12px;
  }
</style>
