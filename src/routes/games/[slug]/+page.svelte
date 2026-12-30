<script>
  import Seo from '#lib/Seo.svelte';
  import Stage from '#lib/Stage.svelte';
  import StoreButton from '#lib/StoreButton.svelte';
  import { site } from '#lib/site.js';

  let { data } = $props();
  let app = $derived(data.app);

  // Tells search engines what this page is about. "<" is escaped so no text can end the tag.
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
        <img class="img-fluid pixelated" src={app.logo} alt={app.title} width="300" height="200" />
      {:else}
        {app.title}
      {/if}
    </h1>
    <p>{app.description}</p>
    <StoreButton {app} />
  </Stage>
</div>

{#if app.features}
  <section class="pt-5" aria-labelledby="features-heading">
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

<div class="container page">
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

{#each app.galleries ?? [] as gallery (gallery.title)}
  <section class="container page pt-4 pb-5" aria-label={gallery.title}>
    <h2 class="title mb-4">{gallery.title}</h2>
    <div class="row row-cols-1 row-cols-sm-2 g-4 align-items-start justify-content-center">
      {#each gallery.shots as shot (shot.src)}
        <div class="col">
          <img
            class={['phone', { upright: shot.height > shot.width }]}
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            loading="lazy"
          />
        </div>
      {/each}
    </div>
  </section>
{/each}

{#if app.privacyUrl || app.termsUrl}
  <p class="container page d-flex justify-content-center gap-4 small pb-5">
    {#if app.privacyUrl}<a href={app.privacyUrl}>Privacy policy</a>{/if}
    {#if app.termsUrl}<a href={app.termsUrl}>Terms of service</a>{/if}
  </p>
{/if}
