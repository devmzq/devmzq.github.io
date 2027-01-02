<script>
  import Seo from '#lib/Seo.svelte';
  import { site } from '#lib/site.js';
  import { apps } from '#lib/apps.js';

  const withPolicy = apps.filter((app) => app.privacyUrl);
</script>

<Seo title="Privacy policies · {site.name}" description="Privacy policies for {site.name} games and apps." />

<div class="container article section">
  <h1>Privacy policies</h1>
  <p class="text-body-secondary mb-4">Choose a game or app to read its policy.</p>
  <ul class="lines">
    {#each withPolicy as app (app.slug)}
      <li><a class="d-flex align-items-center gap-3 py-3" href={app.privacyUrl}>
        <img class="icon" src={app.icon} alt="" width="40" height="40" decoding="async" />
        {app.title}
      </a></li>
    {/each}
  </ul>
</div>
