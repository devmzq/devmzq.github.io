<script>
  import Seo from '#lib/Seo.svelte';
  import Stage from '#lib/Stage.svelte';
  import Strip from '#lib/Strip.svelte';
  import StoreButton from '#lib/StoreButton.svelte';
  import { site } from '#lib/site.js';

  let { data } = $props();
  let app = $derived(data.app);

  let details = $derived(
    JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'VideoGame',
      name: app.title,
      description: app.description,
      url: `${site.url}/games/${app.slug}`,
      image: site.url + (app.preview ?? app.icon),
      gamePlatform: 'Android',
      operatingSystem: 'Android',
      author: { '@type': 'Organization', name: site.name, url: site.url },
      ...(app.playStoreUrl && { installUrl: app.playStoreUrl })
    }).replaceAll('<', '\\u003c')
  );
</script>

<Seo title="{app.title} · {site.name}" description={app.description} image={app.preview} />

<svelte:head>
  {@html `<script type="application/ld+json">${details}</` + `script>`}
</svelte:head>

<div class="container page pt-4">
  <Stage {app}>
    <h1 class="title mb-4">
      {#if app.logo}
        <img class="img-fluid pixelated" src={app.logo} alt={app.title} width="300" height="200" decoding="async" fetchpriority="high" />
      {:else}
        {app.title}
      {/if}
    </h1>
    <p>{app.description}</p>
    <StoreButton {app} />
  </Stage>
</div>

<div class="container page pt-5">
  <Strip label="{app.title} screenshots" shots={app.screenshots} upright />
</div>

{#each app.galleries ?? [] as gallery (gallery.title)}
  <section class="container page pt-3" aria-label={gallery.title}>
    <h2 class="title mb-3">{gallery.title}</h2>
    <Strip label={gallery.title} shots={gallery.shots} />
  </section>
{/each}

{#if app.features}
  <section class="pt-4" aria-labelledby="features-heading">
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

{#if app.ads}
  <p class="container page pt-4 mb-0 text-center text-body-secondary">
    Ads help keep this game free while we maintain it. <a href="/ads">Why there are ads</a>
  </p>
{/if}

{#if app.privacyUrl || app.termsUrl}
  <p class="container page d-flex justify-content-center gap-4 small pt-4 pb-5">
    {#if app.privacyUrl}<a href={app.privacyUrl}>Privacy policy</a>{/if}
    {#if app.termsUrl}<a href={app.termsUrl}>Terms of service</a>{/if}
  </p>
{/if}
