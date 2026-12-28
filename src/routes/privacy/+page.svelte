<script>
  import { site } from '#lib/site.js';
  import { policies } from '#lib/policies.js';
</script>

<svelte:head>
  <title>Privacy policies · {site.name}</title>
  <meta name="description" content="Privacy policies for {site.name} games and apps." />
</svelte:head>

<div class="container py-5" style="max-width: 48rem">
  <h1 class="h2 fw-semibold mb-3">Privacy policies</h1>
  <p class="text-body-secondary">Choose a game to read its policy.</p>
  <div class="list-group">
    {#each policies as policy (policy.href)}
      <a class="list-group-item list-group-item-action py-3" href={policy.href}>{policy.title}</a>
    {/each}
  </div>
</div>
