<script>
  let { label, shots, upright = false } = $props();
</script>

<div class={['strip', { upright }]} role="region" aria-label={label}>
  {#each shots as shot (shot.src)}
    <a href={shot.src}>
      <img
        class="phone preview"
        style="--small: url('{shot.small}')"
        src={shot.src}
        alt={shot.alt}
        width={shot.width ?? 540}
        height={shot.height ?? 960}
        loading="lazy"
        decoding="async"
      />
    </a>
  {/each}
</div>
