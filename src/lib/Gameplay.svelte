<!--
  A short, silent, looping gameplay video that fills the panel behind a game's title, with one
  pause button. static/player.js runs the button.
-->
<script>
  let { app } = $props();
</script>

<svelte:head>
  <script src="/player.js" defer></script>
</svelte:head>

<div class="backdrop" data-player>
  <video
    data-poster={app.video.poster}
    data-wide-poster={app.video.wide?.poster}
    autoplay
    muted
    loop
    playsinline
    controls
    preload="metadata"
    aria-label="{app.title} gameplay"
  >
    {#if app.video.wide}
      <source src={app.video.wide.webm} type="video/webm" media="(min-width: 768px)" />
      <source src={app.video.wide.mp4} type="video/mp4" media="(min-width: 768px)" />
    {/if}
    <source src={app.video.webm} type="video/webm" />
    <source src={app.video.mp4} type="video/mp4" />
  </video>
  <!-- Shown by player.js. The two icons are swapped by the .paused class. -->
  <button type="button" class="pause" aria-label="Pause video" hidden>
    <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path class="icon-pause" d="M4 3h3v10H4zM9 3h3v10H9z" />
      <!-- A triangle looks centred when its centre of mass is, not its box. -->
      <path class="icon-play" d="M5 2.5v11l9-5.5z" />
    </svg>
  </button>
</div>
