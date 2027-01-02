<script>
  import Seo from '#lib/Seo.svelte';
  import { site } from '#lib/site.js';
  import { apps } from '#lib/apps.js';

  const withTerms = apps.filter((app) => app.termsUrl);
</script>

<Seo title="Terms of service · {site.name}" description="Terms of service for {site.name} games and apps." />

<div class="container article section">
  <h1>Terms of service</h1>
  <p class="text-body-secondary mb-4">Choose a game or app to read its terms.</p>
  <ul class="lines">
    {#each withTerms as app (app.slug)}
      <li><a class="d-flex align-items-center gap-3 py-3" href={app.termsUrl}>
        <img class="icon" src={app.icon} alt="" width="40" height="40" decoding="async" />
        {app.title}
      </a></li>
    {/each}
  </ul>
</div>
