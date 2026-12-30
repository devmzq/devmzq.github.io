<!--
  A short, silent, looping gameplay video in a phone frame, with one pause button.
  static/player.js runs the button.
-->
<script>
  let { app } = $props();
</script>

<svelte:head>
  <script src="/player.js" defer></script>
</svelte:head>

<div class="gameplay" data-player>
  <video
    class="phone"
    width="540"
    height="960"
    poster={app.video.poster}
    autoplay
    muted
    loop
    playsinline
    controls
    preload="metadata"
    aria-label="{app.title} gameplay"
  >
    <source src={app.video.webm} type="video/webm" />
    <source src={app.video.mp4} type="video/mp4" />
  </video>
  <!-- Shown by player.js. The two icons are swapped by the .paused class. -->
  <button type="button" class="pause" aria-label="Pause video" hidden>
    <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path class="icon-pause" d="M4 3h3v10H4zM9 3h3v10H9z" />
      <path class="icon-play" d="M4 2.5v11l9-5.5z" />
    </svg>
  </button>
</div>
