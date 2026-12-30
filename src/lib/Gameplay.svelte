<!--
  A short, silent, looping gameplay video in a phone frame. It needs no JavaScript.
  Visitors who ask their device for less motion see the still picture instead.
-->
<script>
  let { app } = $props();
</script>

<video
  class="phone moving"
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
<img class="phone still" src={app.video.poster} alt="{app.title} gameplay" width="540" height="960" />
