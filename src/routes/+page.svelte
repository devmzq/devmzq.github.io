<script>
  import { site } from '#lib/site.js';
  import { games } from '#lib/games.js';
  import { offerings, principles, faqs } from '#lib/content.js';

  const tiles = ['controller', 'puzzle', 'phone', 'stars'];
</script>

<svelte:head>
  <title>{site.name} · Android games and apps</title>
  <meta name="description" content={site.tagline} />
</svelte:head>

<section class="py-5">
  <div class="container page py-md-4">
    <div class="row align-items-center g-5">
      <div class="col-md-7">
        <h1 class="display-5 fw-semibold">Games and apps for your Android phone</h1>
        <p class="lead text-body-secondary">
          {site.name} is an independent developer making casual games and handy apps.
        </p>
        <div class="d-flex flex-wrap gap-2 mt-4">
          <a class="btn btn-primary btn-lg" href="#games">See the games</a>
          {#if site.playStoreUrl}
            <a class="btn btn-outline-secondary btn-lg" href={site.playStoreUrl}>
              View on Google Play
            </a>
          {:else}
            <a class="btn btn-outline-secondary btn-lg" href="#support">Get support</a>
          {/if}
        </div>
      </div>
      <div class="col-md-5 d-none d-md-block" aria-hidden="true">
        <div class="row row-cols-2 g-3">
          {#each tiles as tile (tile)}
            <div class="col">
              <div class="ratio ratio-1x1 bg-primary-subtle text-primary-emphasis rounded-5">
                <div class="d-flex align-items-center justify-content-center">
                  <i class="bi bi-{tile} display-4"></i>
                </div>
              </div>
            </div>
          {/each}
        </div>
      </div>
    </div>
  </div>
</section>

<section class="py-5 bg-body-tertiary border-top border-bottom" aria-labelledby="make-heading">
  <div class="container page">
    <h2 id="make-heading" class="h3 mb-4">What we make</h2>
    <div class="row row-cols-1 row-cols-md-3 g-3">
      {#each offerings as item (item.title)}
        <div class="col">
          <div class="card h-100">
            <div class="card-body p-4">
              <i class="bi bi-{item.icon} fs-2 text-primary" aria-hidden="true"></i>
              <h3 class="h5 card-title mt-3">{item.title}</h3>
              <p class="card-text text-body-secondary">{item.text}</p>
            </div>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<section id="games" class="py-5" aria-labelledby="games-heading">
  <div class="container page">
    <h2 id="games-heading" class="h3 mb-4">Games</h2>

    {#if games.length}
      <div class="row row-cols-1 g-3">
        {#each games as game (game.title)}
          <div class="col">
            <article class="card h-100">
              <div class="card-body d-flex gap-3">
                <img class="rounded-4 flex-shrink-0" src={game.icon} alt="" width="72" height="72" />
                <div>
                  <h3 class="h6 card-title">{game.title}</h3>
                  <p class="card-text small text-body-secondary">{game.description}</p>
                  <div class="d-flex flex-wrap align-items-center gap-3">
                    {#if game.playStoreUrl}
                      <a class="btn btn-sm btn-outline-primary" href={game.playStoreUrl}>
                        Get it on Google Play
                      </a>
                    {:else}
                      <span class="badge text-bg-secondary">Coming soon</span>
                    {/if}
                    <a class="small" href={game.privacyUrl}>Privacy policy</a>
                    <a class="small" href={game.termsUrl}>Terms</a>
                  </div>
                </div>
              </div>
              {#if game.screenshots.length}
                <!-- Focusable so keyboard users can scroll the strip. -->
                <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
                <div
                  class="d-flex gap-2 overflow-x-auto px-3 pb-3"
                  role="region"
                  aria-label="{game.title} screenshots"
                  tabindex="0"
                >
                  {#each game.screenshots as shot (shot.src)}
                    <img
                      class="rounded-3 flex-shrink-0"
                      src={shot.src}
                      alt={shot.alt}
                      width="180"
                      height="320"
                      loading="lazy"
                    />
                  {/each}
                </div>
              {/if}
            </article>
          </div>
        {/each}
      </div>
    {:else}
      <div class="border rounded-3 p-5 text-center text-body-secondary">
        <i class="bi bi-joystick fs-1" aria-hidden="true"></i>
        <p class="mb-0 mt-2">No games listed yet. New releases will appear here.</p>
      </div>
    {/if}
  </div>
</section>

<section class="py-5 bg-body-tertiary border-top border-bottom" aria-labelledby="build-heading">
  <div class="container page">
    <h2 id="build-heading" class="h3 mb-4">How we build</h2>
    <div class="row row-cols-1 row-cols-md-2 g-4">
      {#each principles as item (item.title)}
        <div class="col d-flex gap-3">
          <i class="bi bi-{item.icon} fs-3 text-primary" aria-hidden="true"></i>
          <div>
            <h3 class="h5">{item.title}</h3>
            <p class="text-body-secondary mb-0">{item.text}</p>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<section class="py-5" aria-labelledby="faq-heading">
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

<section id="support" class="py-5 bg-body-tertiary border-top" aria-labelledby="support-heading">
  <div class="container page text-center">
    <h2 id="support-heading" class="h3">Support and feedback</h2>
    <p class="text-body-secondary">Found a bug or have an idea? We would like to hear it.</p>
    {#if site.email}
      <a class="btn btn-primary" href="mailto:{site.email}">Email us</a>
    {:else}
      <p class="mb-0">Use the developer contact email on the app’s Google Play listing.</p>
    {/if}
  </div>
</section>
