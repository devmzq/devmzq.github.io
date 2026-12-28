<script>
  import 'bootstrap/dist/css/bootstrap.min.css';
  import 'bootstrap-icons/font/bootstrap-icons.min.css';
  import { site } from '#lib/site.js';

  let { children } = $props();
</script>

<div class="d-flex flex-column min-vh-100">
  <header class="border-bottom">
    <nav class="navbar">
      <div class="container page">
        <a class="navbar-brand fw-semibold" href="/">{site.name}</a>
        <div class="navbar-nav flex-row gap-4">
          <a class="nav-link" href="/#games">Games</a>
          <a class="nav-link" href="/#support">Support</a>
          <a class="nav-link" href="/privacy">Privacy</a>
        </div>
      </div>
    </nav>
  </header>

  <main class="flex-grow-1">
    {@render children()}
  </main>

  <footer class="border-top py-4 text-body-secondary small">
    <div class="container page">© {new Date().getFullYear()} {site.name}</div>
  </footer>
</div>

<style>
  :global(.page) {
    max-width: 62rem;
  }
</style>
