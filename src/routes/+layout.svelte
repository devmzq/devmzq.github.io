<script>
  import '@fontsource-variable/newsreader/wght.css';
  import '../app.scss';
  import { site } from '#lib/site.js';

  let { children } = $props();

  const games = { href: '/#games', label: 'Games & apps' };
  const support = { href: '/#support', label: 'Support' };
  const menu = [games, support];
  const links = [
    games,
    { href: '/ads', label: 'Why ads' },
    support,
    { href: '/privacy', label: 'Privacy' },
    { href: '/terms', label: 'Terms' }
  ];
</script>

<div class="d-flex flex-column min-vh-100">
  <a class="visually-hidden-focusable p-2" href="#content">Skip to content</a>
  <header class="topbar">
    <nav class="container page d-flex justify-content-between align-items-center gap-4 py-3" aria-label="Main">
      <a class="brand" href="/">{site.name}</a>
      <div class="d-flex gap-4">
        {#each menu as link (link.href)}
          <a href={link.href}>{link.label}</a>
        {/each}
      </div>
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
