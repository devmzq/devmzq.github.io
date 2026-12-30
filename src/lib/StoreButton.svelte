<!-- The Google Play button, or "Coming soon" while the title has no store link. -->
<script>
  let { app } = $props();
</script>

{#if app.playStoreUrl}
  <a class="button" href={app.playStoreUrl}>Get it on Google Play</a>
{:else}
  <span class="status">Coming soon</span>
{/if}
