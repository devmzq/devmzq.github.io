<!-- The Google Play button, or "Coming soon" while the title has no store link. -->
<script>
  let { app } = $props();
</script>

{#if app.playStoreUrl}
  <a class="btn btn-primary" href={app.playStoreUrl}>Get it on Google Play</a>
{:else}
  <span class="badge text-bg-secondary">Coming soon</span>
{/if}
