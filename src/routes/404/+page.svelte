<!-- GitHub Pages shows this (as 404.html) for any address that does not exist. -->
<script>
  import Seo from '#lib/Seo.svelte';
  import { site } from '#lib/site.js';
</script>

<Seo title="Page not found · {site.name}" description="This page does not exist." noindex />

<div class="container article section text-center">
  <h1>Page not found</h1>
  <p class="text-body-secondary mb-4">The address may be wrong, or the page has moved.</p>
  <a class="button" href="/">Go to the home page</a>
</div>
