<!-- Page title, search description and the preview shown when a link is shared. -->
<script>
  import { page } from '$app/state';
  import { site } from '#lib/site.js';

  let { title, description, noindex = false } = $props();

  let url = $derived(site.url + page.url.pathname);
  const image = `${site.url}/preview.png`;
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  {#if noindex}
    <meta name="robots" content="noindex" />
  {:else}
    <link rel="canonical" href={url} />
    <meta property="og:url" content={url} />
  {/if}
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content={site.name} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content={image} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>
