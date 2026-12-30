<script>
  import Seo from '#lib/Seo.svelte';
  import StoreButton from '#lib/StoreButton.svelte';
  import { site } from '#lib/site.js';

  let { data } = $props();
  let app = $derived(data.app);
</script>

<Seo title="{app.title} · {site.name}" description={app.description} />

<div class="container page text-center pt-5 pb-4">
  <img class="icon" src={app.icon} alt="" width="88" height="88" />
  <h1 class="display mt-4 mb-3">{app.title}</h1>
  <p class="lead text-body-secondary mx-auto mb-4" style="max-width: 32rem">{app.description}</p>
  <StoreButton {app} />
</div>

<div class="container page">
  <!-- Focusable so keyboard users can scroll the strip. -->
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div class="strip" role="region" aria-label="{app.title} screenshots" tabindex="0">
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
