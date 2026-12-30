<script>
  import Seo from '#lib/Seo.svelte';
  import Stage from '#lib/Stage.svelte';
  import StoreButton from '#lib/StoreButton.svelte';
  import { site } from '#lib/site.js';
  import { apps } from '#lib/apps.js';
  import { faqs } from '#lib/content.js';

  const [featured, ...others] = apps;
</script>

<Seo title="{site.name} · Android games and apps" description={site.tagline} />

<div class="container page text-center pt-5 pb-4 pb-md-5">
  <h1 class="display pt-md-4 mb-3">Small games and useful apps for Android.</h1>
  <p class="lead text-body-secondary mb-0">Made by {site.name}, an independent developer.</p>
</div>

<section class="container page" aria-labelledby="featured-heading">
  <Stage app={featured}>
    <h2 id="featured-heading" class="mb-4">
      {#if featured.logo}
        <img class="img-fluid pixelated" src={featured.logo} alt={featured.title} width="260" height="173" />
      {:else}
        {featured.title}
      {/if}
    </h2>
    <p>{featured.description}</p>
    <div class="d-flex flex-wrap align-items-center justify-content-center gap-3">
      {#if featured.screenshots}
        <a class="button" href="/games/{featured.slug}">About the game</a>
      {/if}
      <StoreButton app={featured} />
    </div>
  </Stage>
  {#if featured.privacyUrl || featured.termsUrl}
    <p class="d-flex justify-content-center gap-4 small mt-3 mb-0">
      {#if featured.privacyUrl}<a href={featured.privacyUrl}>Privacy policy</a>{/if}
      {#if featured.termsUrl}<a href={featured.termsUrl}>Terms of service</a>{/if}
    </p>
  {/if}
</section>

<section id="games" class="section" aria-labelledby="games-heading">
  <div class="container page">
    <h2 id="games-heading" class="title mb-4 pb-md-2">More games and apps</h2>
    <ul class="list-unstyled row row-cols-1 row-cols-md-2 gx-5 mb-0">
      {#each others as app (app.slug)}
        <li class="col">
          <article class="d-flex gap-3 py-4 h-100 rule">
            <img class="icon" src={app.icon} alt="" width="64" height="64" />
            <div>
              <h3 class="h4 mb-1">{app.title}</h3>
              <p class="text-body-secondary mb-2">{app.description}</p>
              <div class="d-flex flex-wrap align-items-center gap-3 small">
                <StoreButton {app} />
                {#if app.screenshots}<a href="/games/{app.slug}">Details</a>{/if}
                {#if app.privacyUrl}<a href={app.privacyUrl}>Privacy policy</a>{/if}
                {#if app.termsUrl}<a href={app.termsUrl}>Terms</a>{/if}
              </div>
            </div>
          </article>
        </li>
      {/each}
    </ul>
    {#if site.playStoreUrl}
      <p class="mt-4 mb-0"><a href={site.playStoreUrl}>See everything on Google Play</a></p>
    {/if}
  </div>
</section>

<section class="section rule" aria-labelledby="ads-heading">
  <div class="container page">
    <div class="row g-4">
      <div class="col-md-4">
        <h2 id="ads-heading" class="title">Why there are ads</h2>
      </div>
      <div class="col-md-8">
        <p class="lead">
          Ads help keep our games and apps free while we can still maintain them.
        </p>
        <p>
          We value your experience and will not flood you with ads. Paid apps have no ads.
          Paid apps and remove-ads are one-time purchases, not subscriptions.
        </p>
        <p class="mb-0"><a href="/ads">More about our ads</a></p>
      </div>
    </div>
  </div>
</section>

<section class="section rule" aria-labelledby="faq-heading">
  <div class="container page">
    <div class="row g-4">
      <div class="col-md-4">
        <h2 id="faq-heading" class="title">Questions</h2>
      </div>
      <div class="col-md-8">
        <div class="lines faq">
          {#each faqs as faq (faq.question)}
            <details>
              <summary>{faq.question}</summary>
              <p class="text-body-secondary">{faq.answer}</p>
            </details>
          {/each}
        </div>
      </div>
    </div>
  </div>
</section>

<section id="support" class="section rule text-center" aria-labelledby="support-heading">
  <div class="container page">
    <h2 id="support-heading" class="title mb-3">Found a bug? Have an idea?</h2>
    <p class="lead text-body-secondary mb-4">We would like to hear it.</p>
    {#if site.email}
      <a class="button" href="mailto:{site.email}">Email us</a>
      <p class="status mt-3 mb-0">{site.email}</p>
    {:else}
      <p class="mb-0">Use the developer contact email on the app’s Google Play listing.</p>
    {/if}
  </div>
</section>
