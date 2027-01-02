<script>
  let { app } = $props();
</script>

<svelte:head>
  <script src="/player.js" defer></script>
  {#if app.video.wide}
    <link rel="preload" as="image" href={app.video.poster} media="(max-width: 767.98px)" />
    <link rel="preload" as="image" href={app.video.wide.poster} media="(min-width: 768px)" />
  {:else}
    <link rel="preload" as="image" href={app.video.poster} />
  {/if}
</svelte:head>

<div class="backdrop loading" data-player>
  <video
    data-poster={app.video.poster}
    data-wide-poster={app.video.wide?.poster}
    data-small-poster={app.video.smallPoster}
    data-wide-small-poster={app.video.wide?.smallPoster}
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
  <button type="button" class="pause" aria-label="Pause video" hidden>
    <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path class="icon-pause" d="M4 3h3v10H4zM9 3h3v10H9z" />
      <path class="icon-play" d="M5 2.5v11l9-5.5z" />
    </svg>
  </button>
</div>
