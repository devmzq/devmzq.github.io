<script>
  import Seo from '#lib/Seo.svelte';
  import Gameplay from '#lib/Gameplay.svelte';
  import StoreButton from '#lib/StoreButton.svelte';
  import { site } from '#lib/site.js';

  let { data } = $props();
  let app = $derived(data.app);
</script>

<Seo title="{app.title} · {site.name}" description={app.description} />

<div class="container page pt-4">
  <div class="stage px-3 px-sm-5 pt-5" class:horizon={!app.video}>
    <h1 class="title mb-4">
      {#if app.logo}
        <img class="img-fluid pixelated" src={app.logo} alt={app.title} width="300" height="200" />
      {:else}
        {app.title}
      {/if}
    </h1>
    <p>{app.description}</p>
    <StoreButton {app} />
    {#if app.video}
      <div class="player mx-auto py-5">
        <Gameplay {app} />
      </div>
    {/if}
  </div>

  <!-- Focusable so keyboard users can scroll the strip. -->
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div class="strip mt-5" role="region" aria-label="{app.title} screenshots" tabindex="0">
    {#each app.screenshots as shot (shot.src)}
      <div>
        <img class="phone" src={shot.src} alt={shot.alt} width="540" height="960" />
      </div>
    {/each}
  </div>
</div>

{#if app.features}
  <section class="section rule" aria-labelledby="features-heading">
    <div class="container page">
      <div class="row g-4">
        <div class="col-md-4">
          <h2 id="features-heading" class="title">What’s inside</h2>
        </div>
        <div class="col-md-8">
          <ul class="lines">
          {#each app.features as feature (feature)}
            <li class="py-3">{feature}</li>
          {/each}
          </ul>
        </div>
      </div>
    </div>
  </section>
{/if}

{#if app.privacyUrl || app.termsUrl}
  <p class="container page d-flex justify-content-center gap-4 small pb-5">
    {#if app.privacyUrl}<a href={app.privacyUrl}>Privacy policy</a>{/if}
    {#if app.termsUrl}<a href={app.termsUrl}>Terms of service</a>{/if}
  </p>
{/if}
