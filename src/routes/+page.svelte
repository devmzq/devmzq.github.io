<script>
  import Seo from '#lib/Seo.svelte';
  import StoreButton from '#lib/StoreButton.svelte';
  import { site } from '#lib/site.js';
  import { apps } from '#lib/apps.js';
  import { faqs } from '#lib/content.js';

  const [featured, ...others] = apps;
</script>

<Seo title="{site.name} · Android games and apps" description={site.tagline} />

<section class="py-5 bg-body-tertiary border-bottom" aria-labelledby="featured-heading">
  <div class="container page">
    <div class="row align-items-center g-5">
      <div class="col-md-6 text-center text-md-start">
        <h1 id="featured-heading">
          {#if featured.logo}
            <img class="img-fluid pixelated" src={featured.logo} alt={featured.title} width="300" />
          {:else}
            {featured.title}
          {/if}
        </h1>
        <p class="lead mt-3">{featured.description}</p>
        <div
          class="d-flex flex-wrap align-items-center justify-content-center justify-content-md-start gap-3 mt-4"
        >
          <StoreButton app={featured} />
          {#if featured.screenshots}
            <a class="btn btn-outline-primary" href="/games/{featured.slug}">About the game</a>
          {/if}
        </div>
      </div>
      {#if featured.screenshots}
        <div class="col-md-6">
          <div class="row row-cols-3 g-2">
            {#each featured.screenshots.slice(0, 3) as shot (shot.src)}
              <div class="col">
                <img class="screenshot rounded-3" src={shot.src} alt={shot.alt} width="540" height="960" />
              </div>
            {/each}
          </div>
        </div>
      {/if}
    </div>
  </div>
</section>

<section id="games" class="py-5" aria-labelledby="games-heading">
  <div class="container page">
    <h2 id="games-heading" class="h3 mb-1">More games and apps</h2>
    <p class="text-body-secondary mb-4">
      {site.name} is an independent developer making games and apps for Android.
    </p>
    <div class="row row-cols-1 row-cols-md-2 g-3">
      {#each others as app (app.slug)}
        <div class="col">
          <article class="card h-100">
            <div class="card-body d-flex gap-3">
              <img class="rounded-4 flex-shrink-0" src={app.icon} alt="" width="64" height="64" />
              <div>
                <h3 class="h6 card-title mb-1">{app.title}</h3>
                <p class="card-text small text-body-secondary mb-2">{app.description}</p>
                <div class="d-flex flex-wrap align-items-center gap-3 small">
                  <StoreButton {app} />
                  {#if app.screenshots}<a href="/games/{app.slug}">Details</a>{/if}
                  {#if app.privacyUrl}<a href={app.privacyUrl}>Privacy policy</a>{/if}
                  {#if app.termsUrl}<a href={app.termsUrl}>Terms</a>{/if}
                </div>
              </div>
            </div>
          </article>
        </div>
      {/each}
    </div>
    {#if site.playStoreUrl}
      <p class="mt-4 mb-0"><a href={site.playStoreUrl}>See everything on Google Play</a></p>
    {/if}
  </div>
</section>

<section class="py-5 bg-body-tertiary border-top" aria-labelledby="faq-heading">
  <div class="container page">
    <h2 id="faq-heading" class="h3 mb-4">Questions</h2>
    <div class="list-group">
      {#each faqs as faq (faq.question)}
        <details class="list-group-item py-3">
          <summary class="fw-semibold">{faq.question}</summary>
          <p class="text-body-secondary mb-0 mt-2">{faq.answer}</p>
        </details>
      {/each}
    </div>
  </div>
</section>

<section id="support" class="py-5 border-top" aria-labelledby="support-heading">
  <div class="container page text-center">
    <h2 id="support-heading" class="h3">Support and feedback</h2>
    <p class="text-body-secondary">Found a bug or have an idea? We would like to hear it.</p>
    {#if site.email}
      <a class="btn btn-primary" href="mailto:{site.email}">Email us</a>
      <p class="small text-body-secondary mt-2 mb-0">{site.email}</p>
    {:else}
      <p class="mb-0">Use the developer contact email on the app’s Google Play listing.</p>
    {/if}
  </div>
</section>
