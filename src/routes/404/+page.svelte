<!-- GitHub Pages shows this (as 404.html) for any address that does not exist. -->
<script>
  import Seo from '#lib/Seo.svelte';
  import { site } from '#lib/site.js';
</script>

<Seo title="Page not found · {site.name}" description="This page does not exist." noindex />

<div class="container article py-5 text-center">
  <h1 class="h2 fw-semibold">Page not found</h1>
  <p class="text-body-secondary">The address may be wrong, or the page has moved.</p>
  <a class="btn btn-primary" href="/">Go to the home page</a>
</div>
