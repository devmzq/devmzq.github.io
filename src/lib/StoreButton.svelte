<script>
  let { app } = $props();
</script>

{#if app.playStoreUrl}
  <a class="store-badge" href={app.playStoreUrl}>
    <img
      src="/google-play-badge.png"
      alt="Get {app.title} on Google Play"
      width="646"
      height="250"
      decoding="async"
    />
  </a>
{:else}
  <span class="status">Coming soon</span>
{/if}
