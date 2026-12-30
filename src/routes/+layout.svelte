<script>
  import '../app.scss';
  import { site } from '#lib/site.js';

  let { children } = $props();

  const links = [
    { href: '/#games', label: 'Games & apps' },
    { href: '/#support', label: 'Support' },
    { href: '/privacy', label: 'Privacy' }
  ];
</script>

<div class="d-flex flex-column min-vh-100">
  <a class="visually-hidden-focusable p-2" href="#content">Skip to content</a>
  <header class="border-bottom">
    <nav class="navbar" aria-label="Main">
      <div class="container page">
        <a class="navbar-brand fw-semibold" href="/">{site.name}</a>
        <div class="navbar-nav flex-row gap-3 gap-sm-4">
          {#each links as link (link.href)}
            <a class="nav-link" href={link.href}>{link.label}</a>
          {/each}
        </div>
      </div>
    </nav>
  </header>

  <main id="content" class="flex-grow-1">
    {@render children()}
  </main>

  <footer class="border-top py-4 text-body-secondary small">
    <div class="container page d-flex flex-wrap justify-content-between gap-3">
      <span>© {new Date().getFullYear()} {site.name}</span>
      <span class="d-flex gap-3">
        {#each links as link (link.href)}
          <a class="text-reset" href={link.href}>{link.label}</a>
        {/each}
      </span>
    </div>
  </footer>
</div>
