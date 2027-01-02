for (const player of document.querySelectorAll('[data-player]')) {
  const video = player.querySelector('video');
  const button = player.querySelector('button');

  const update = () => {
    player.classList.toggle('paused', video.paused);
    button.setAttribute('aria-label', video.paused ? 'Play video' : 'Pause video');
  };
  const toggle = () => (video.paused ? video.play() : video.pause());

  const wide = video.dataset.widePoster && matchMedia('(min-width: 768px)').matches;
  video.poster = wide ? video.dataset.widePoster : video.dataset.poster;

  const still = new Image();
  const show = () => {
    player.classList.remove('loading');
    button.hidden = false;
  };
  player.classList.add('loading');
  still.onload = still.onerror = show;
  still.src = video.poster;
  video.addEventListener('playing', show);

  video.controls = false;
  button.addEventListener('click', toggle);
  video.addEventListener('play', update);
  video.addEventListener('pause', update);

  if (matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) {
    video.autoplay = false;
    video.pause();
    video.load();
  }
  update();
}
