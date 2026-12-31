<script>
  import { page } from '$app/state';
  import '@fontsource-variable/newsreader/wght.css';
  import '../app.scss';
  import { site } from '#lib/site.js';

  let { children } = $props();

  const links = [
    { href: '/#games', label: 'Games & apps' },
    { href: '/ads', label: 'Why ads' },
    { href: '/#support', label: 'Support' },
    { href: '/privacy', label: 'Privacy' },
    { href: '/terms', label: 'Terms' }
  ];
</script>

<div class="d-flex flex-column min-vh-100">
  <a class="visually-hidden-focusable p-2" href="#content">Skip to content</a>
  <header class="topbar">
    <nav class="container page d-flex justify-content-between align-items-center gap-4 py-3" aria-label="Main">
      <a class="brand" href="/">{site.name}</a>
      <!-- Wide screens: links in a row. -->
      <div class="d-none d-sm-flex gap-4">
        {#each links as link (link.href)}
          <a href={link.href} aria-current={page.url.pathname === link.href ? 'page' : undefined}>
            {link.label}
          </a>
        {/each}
      </div>
      <!-- Small screens: the same links behind a menu button. static/menu.js closes it. -->
      <details class="menu d-sm-none">
        <summary aria-label="Menu">
          <svg viewBox="0 0 20 20" width="20" height="20" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">
            <path class="bars" d="M3 6h14M3 10h14M3 14h14" />
            <path class="cross" d="M5 5l10 10M15 5L5 15" />
          </svg>
        </summary>
        <div class="menu-panel">
          <div class="container page">
            {#each links as link (link.href)}
              <a href={link.href} aria-current={page.url.pathname === link.href ? 'page' : undefined}>
                {link.label}
              </a>
            {/each}
          </div>
        </div>
      </details>
    </nav>
  </header>

  <main id="content" class="flex-grow-1">
    {@render children()}
  </main>

  <footer class="rule py-4 small text-body-secondary">
    <div class="container page d-flex flex-wrap justify-content-between gap-3">
      <span>© {new Date().getFullYear()} {site.name}</span>
      <span class="d-flex flex-wrap column-gap-3 row-gap-1 text-nowrap">
        {#each links as link (link.href)}
          <a class="text-reset" href={link.href}>{link.label}</a>
        {/each}
      </span>
      <span class="w-100">Google Play and the Google Play logo are trademarks of Google LLC.</span>
    </div>
  </footer>
</div>
