<script lang="ts">
  import { drawQuestions, type LessonQuestion } from '../../lib/data/theoryLessons/types'
  import QuizCard from '../QuizCard.svelte'

  /** Three questions at a time. Nothing is recorded: the player rates themselves. */
  let { questions, heading }: { questions: LessonQuestion[]; heading: string } = $props()

  const COUNT = 3
  // svelte-ignore state_referenced_locally (the view is keyed by lesson)
  let shown = $state.raw(drawQuestions(questions, COUNT))
  let picked = $state<Record<number, string>>({})

  function more() {
    shown = drawQuestions(questions, COUNT, shown)
    picked = {}
  }
</script>

<section class="card">
  <h2>{heading}</h2>
  {#each shown as q, i (q.q)}
    <div class="question">
      <p><strong>{q.q}</strong></p>
      <QuizCard
        options={q.options}
        answer={q.answer}
        selected={picked[i] ?? null}
        explanation={q.why}
        onselect={(option) => (picked[i] = option)}
      />
    </div>
  {/each}
  <button class="ghost" onclick={more}>Three different questions</button>
</section>

<style>
  section {
    max-width: 760px;
    margin: 28px 0;
  }
  h2 {
    margin-top: 0;
  }
  .question {
    margin-bottom: 22px;
  }
  .question p {
    margin: 0 0 10px;
    line-height: 1.5;
  }
</style>
