<script>
  import Seo from '#lib/Seo.svelte';
  import { site } from '#lib/site.js';
  import { apps } from '#lib/apps.js';

  const withPolicy = apps.filter((app) => app.privacyUrl);
</script>

<Seo title="Privacy policies · {site.name}" description="Privacy policies for {site.name} games and apps." />

<div class="container article py-5">
  <h1 class="h2 fw-semibold mb-3">Privacy policies</h1>
  <p class="text-body-secondary">Choose a game or app to read its policy.</p>
  <div class="list-group">
    {#each withPolicy as app (app.slug)}
      <a class="list-group-item list-group-item-action py-3" href={app.privacyUrl}>{app.title}</a>
    {/each}
  </div>
</div>
