<script>
  import Seo from '#lib/Seo.svelte';
  import StoreButton from '#lib/StoreButton.svelte';
  import { site } from '#lib/site.js';

  let { data } = $props();
  let app = $derived(data.app);
</script>

<Seo title="{app.title} · {site.name}" description={app.description} />

<div class="container page py-5">
  <div class="text-center">
    <img class="rounded-4" src={app.icon} alt="" width="96" height="96" />
    <h1 class="mt-3">
      {#if app.logo}
        <img class="img-fluid pixelated" src={app.logo} alt={app.title} width="300" />
      {:else}
        {app.title}
      {/if}
    </h1>
    <p class="lead">{app.description}</p>
    <StoreButton {app} />
  </div>

  <!-- Focusable so keyboard users can scroll the strip. -->
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div
    class="screenshot-strip d-flex gap-2 overflow-x-auto py-4"
    role="region"
    aria-label="{app.title} screenshots"
    tabindex="0"
  >
    {#each app.screenshots as shot (shot.src)}
      <img class="rounded-3 flex-shrink-0" src={shot.src} alt={shot.alt} width="540" height="960" />
    {/each}
  </div>

  {#if app.features}
    <h2 class="h4">Features</h2>
    <ul>
      {#each app.features as feature (feature)}
        <li>{feature}</li>
      {/each}
    </ul>
  {/if}

  <p class="d-flex gap-3 small mt-4 mb-0">
    {#if app.privacyUrl}<a href={app.privacyUrl}>Privacy policy</a>{/if}
    {#if app.termsUrl}<a href={app.termsUrl}>Terms of service</a>{/if}
  </p>
</div>
