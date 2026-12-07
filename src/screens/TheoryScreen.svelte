<script lang="ts" module>
  // The page last opened from here, so coming back keeps your place in the list.
  let lastOpened: string | null = null
</script>

<script lang="ts">
  import { onMount } from 'svelte'
  import { GUIDE_STAGES } from '../lib/data/guide'
  import { LEARNING_PATH, pathItemHref, type PathItem } from '../lib/data/learningPath'
  import { learningPath } from '../lib/practice/learningPath.svelte'

  /**
   * Every theory page in one list, derived from the learning path, so new
   * lessons show up by themselves. Opening one leaves the current activity alone.
   */
  const all = LEARNING_PATH.filter((i) => i.theory)
  const stages = GUIDE_STAGES.map((stage, i) => {
    const items = all.filter((item) => item.stage === i + 1)
    return {
      id: stage.id,
      title: stage.title,
      groups: [
        { label: 'Theory', items: items.filter((item) => item.strand !== 'chords') },
        { label: 'From the Chord Path', items: items.filter((item) => item.strand === 'chords') },
      ].filter((g) => g.items.length > 0),
    }
  })

  const isRead = (item: PathItem) => learningPath.state.entries[item.id]?.last !== undefined
  const readCount = $derived(all.filter(isRead).length)

  // A full lesson's body is already a summary; a short text is the whole explanation.
  const summary = ({ theory }: PathItem) =>
    theory?.lesson ? theory.body : theory?.body.match(/^.*?[.?!](?=\s|$)/s)?.[0]

  onMount(() => {
    if (lastOpened) document.getElementById(lastOpened)?.scrollIntoView({ block: 'center' })
    lastOpened = null
  })
</script>

<section>
  <h1>Theory</h1>
  <p class="hint">
    Everything there is to read, in the order it's best learned. Full lessons have diagrams, music to hear and play, and
    questions. Short texts take a minute or two. Read anything you like: nothing is locked. A green ✓ marks what
    you've read ({readCount} of {all.length}).
  </p>

  {#each stages as stage (stage.id)}
    <article class="card">
      <h2>{stage.title}</h2>
      {#each stage.groups as group (group.label)}
        <div>
          <h3>{group.label}</h3>
          <ul>
            {#each group.items as item (item.id)}
              <li id={item.id}>
                <a href={pathItemHref(item, 'theory')} onclick={() => (lastOpened = item.id)}>{item.title}</a>
                <span class="meta">
                  {item.theory?.lesson ? `Full lesson, about ${item.theory.lesson.minutes} min` : 'Short text'}
                </span>
                {#if isRead(item)}<span class="read" role="img" aria-label="Read">✓</span>{/if}
                <p>{summary(item)}</p>
              </li>
            {/each}
          </ul>
        </div>
      {/each}
    </article>
  {/each}
</section>

<style>
  .card {
    margin-top: 16px;
  }
  h2,
  h3 {
    margin: 0;
  }
  h3 {
    font-size: 14px;
    color: #64748b;
  }
  ul {
    list-style: none;
    margin: 4px 0 0;
    padding: 0;
  }
  li {
    padding: 10px 0;
    border-top: 1px solid #f1f5f9;
  }
  a {
    color: #1d4ed8;
    font-weight: 600;
    text-decoration: none;
  }
  a:hover {
    text-decoration: underline;
  }
  .meta {
    margin-left: 6px;
    font-size: 12px;
    color: #64748b;
  }
  .read {
    margin-left: 6px;
    color: #15803d;
    font-weight: 700;
  }
  li p {
    margin: 2px 0 0;
    max-width: 80ch;
    font-size: 14px;
    line-height: 1.5;
    color: #475569;
  }
</style>
