<script lang="ts">
  import { mic } from '../lib/audio/mic.svelte'
  import { monoPitch } from '../lib/audio/monoPitch.svelte'
  import { polyPitch } from '../lib/audio/polyPitch.svelte'
  import { computerKeyboard } from '../lib/input/keyboard.svelte'
  import { midi } from '../lib/input/midi.svelte'
  import { noteInput } from '../lib/input/noteInput.svelte'

  /** Mic detector to use when no MIDI keyboard / computer keyboard is used. */
  let { preferred = 'mono' }: { preferred?: 'mono' | 'poly' } = $props()

  const levelPct = $derived(Math.min(100, monoPitch.level * 800))
  const selectedName = $derived(midi.inputs.find((i) => i.id === midi.selectedId)?.name ?? '')
  const octaveLabel = $derived(`C${3 + computerKeyboard.octaveOffset}`)

  // Silently restore MIDI access for returning MIDI users.
  $effect(() => {
    void midi.autoEnable()
  })

  function startKeyboard() {
    void noteInput.start(preferred)
  }

  function startMic() {
    void noteInput.start(preferred, { mic: true })
  }
</script>

<div class="input-row">
  {#if noteInput.listening}
    <button class="primary listening" onclick={() => noteInput.stop()}>■ Stop listening</button>
    {#if noteInput.activeSource === 'midi'}
      {#if noteInput.viaKeyboard}
        <span class="badge ready">⌨️ Computer keyboard · {octaveLabel}</span>
        <span class="hint-inline">A–' white · W E T Y U O P black · Z/X octave · Tab sustain</span>
      {:else if midi.inputs.length > 1}
        <select bind:value={midi.selectedId}>
          {#each midi.inputs as input (input.id)}
            <option value={input.id}>{input.name}</option>
          {/each}
        </select>
      {:else}
        <span class="badge ready">🎹 {selectedName}</span>
      {/if}
    {:else}
      <div class="meter" title="Input level">
        <div class="meter-fill" style="width: {levelPct}%"></div>
      </div>
      {#if noteInput.activeSource === 'mic-poly' || noteInput.activeSource === 'mic-fused'}
        {#if polyPitch.status === 'loading'}
          <span class="badge loading">loading chord model…</span>
        {:else if polyPitch.status === 'listening'}
          <span class="badge ready">
            chord detection on ({polyPitch.backend}{noteInput.activeSource === 'mic-fused' ? ' + instant melody' : ''})
          </span>
        {:else if polyPitch.status === 'error'}
          <span class="input-error">chord model failed: {polyPitch.errorMessage}</span>
        {/if}
      {/if}
    {/if}
  {:else}
    {#if midi.hasInput}
      <button class="primary" onclick={startKeyboard}>🎹 Start ({selectedName})</button>
    {:else}
      <button class="primary" onclick={startKeyboard}>⌨️ Start (computer keyboard)</button>
      <button class="ghost" onclick={startMic}>
        {mic.status === 'requesting' ? 'Requesting microphone…' : '🎤 Use microphone'}
      </button>
    {/if}
    {#if midi.supported && !midi.hasInput && midi.status !== 'requesting'}
      <button class="ghost" onclick={() => void midi.enable()}>
        {midi.status === 'ready' ? 'No MIDI keyboard found — plug one in' : 'Connect MIDI keyboard'}
      </button>
    {/if}
  {/if}
  {#if mic.status === 'denied' || mic.status === 'error'}
    <span class="input-error">{mic.errorMessage}</span>
  {/if}
  {#if midi.status === 'denied' || midi.status === 'error'}
    <span class="input-error">{midi.errorMessage}</span>
  {/if}
</div>

<style>
  .input-row {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
  }
  button.listening {
    background: #b91c1c;
  }
  button.listening:hover {
    background: #991b1b;
  }
  .ghost {
    border: none;
    background: none;
    color: #1d4ed8;
    cursor: pointer;
    font-size: 13px;
  }
  select {
    padding: 6px 8px;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    background: #fff;
  }
  .meter {
    width: 140px;
    height: 8px;
    background: #e2e8f0;
    border-radius: 4px;
    overflow: hidden;
  }
  .meter-fill {
    height: 100%;
    background: #22c55e;
    transition: width 0.08s linear;
  }
  .input-error {
    color: #b91c1c;
    font-size: 13px;
  }
  .badge {
    font-size: 12px;
    padding: 3px 10px;
    border-radius: 999px;
  }
  .badge.loading {
    background: #fef3c7;
    color: #92400e;
  }
  .badge.ready {
    background: #dcfce7;
    color: #166534;
  }
  .hint-inline {
    font-size: 12px;
    color: #64748b;
  }
</style>
