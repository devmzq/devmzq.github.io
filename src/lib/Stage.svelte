<script>
  import Gameplay from '#lib/Gameplay.svelte';

  let { app, children } = $props();
</script>

<div class={['stage', { filmed: app.video }]}>
  {#if app.video}
    <Gameplay {app} />
  {/if}
  {#if app.cast}
    <div class="cast" aria-hidden="true">
      {#each app.cast as character (character.src)}
        <img {...character} alt="" decoding="async" />
      {/each}
    </div>
  {/if}
  <div class="content px-3 px-sm-5">
    {@render children()}
  </div>
</div>
