<!--
  The panel that introduces a game. Back to front: the gameplay video (or a sunset if there is
  none), the characters, then whatever the page puts inside.
-->
<script>
  import Gameplay from '#lib/Gameplay.svelte';

  let { app, children } = $props();
</script>

<div class="stage" class:filmed={app.video}>
  {#if app.video}
    <Gameplay {app} />
  {/if}
  {#if app.cast}
    <div class="cast" aria-hidden="true">
      {#each app.cast as src (src)}
        <img class="pixelated" {src} alt="" />
      {/each}
    </div>
  {/if}
  <div class="content px-3 px-sm-5">
    {@render children()}
  </div>
</div>
