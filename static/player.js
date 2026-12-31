// Gives each gameplay video a single pause button in place of the browser's player.
// Without this script the video keeps the browser's own controls.
for (const player of document.querySelectorAll('[data-player]')) {
  const video = player.querySelector('video');
  const button = player.querySelector('button');

  const update = () => {
    player.classList.toggle('paused', video.paused);
    button.setAttribute('aria-label', video.paused ? 'Play video' : 'Pause video');
  };
  const toggle = () => (video.paused ? video.play() : video.pause());

  // The same width as the <source media> rules, so the still picture matches the video.
  // Set here, not in the page, so that the wrong one never flashes up first.
  const wide = video.dataset.widePoster && matchMedia('(min-width: 768px)').matches;
  video.poster = wide ? video.dataset.widePoster : video.dataset.poster;

  // The button waits for the still picture, so it never sits on an empty panel.
  const still = new Image();
  const show = () => (button.hidden = false);
  still.onload = still.onerror = show;
  still.src = video.poster;
  video.addEventListener('playing', show);

  video.controls = false;
  button.addEventListener('click', toggle);
  video.addEventListener('play', update);
  video.addEventListener('pause', update);

  // Visitors who ask for less motion start on the still picture.
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    video.autoplay = false;
    video.pause();
    video.load();
  }
  update();
}
