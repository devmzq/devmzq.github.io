for (const player of document.querySelectorAll('[data-player]')) {
  const video = player.querySelector('video');
  const button = player.querySelector('button');

  const update = () => {
    player.classList.toggle('paused', video.paused);
    button.setAttribute('aria-label', video.paused ? 'Play video' : 'Pause video');
  };
  const toggle = () => (video.paused ? video.play() : video.pause());

  const wide = video.dataset.widePoster && matchMedia('(min-width: 768px)').matches;
  const poster = wide ? video.dataset.widePoster : video.dataset.poster;
  const smallPoster = wide ? video.dataset.wideSmallPoster : video.dataset.smallPoster;

  const first = new Image();
  const still = new Image();
  let sharp = false;
  const show = () => {
    player.classList.remove('loading');
    button.hidden = false;
  };
  const showSmall = () => {
    video.poster = smallPoster;
    button.hidden = false;
  };
  player.classList.add('loading');
  const showFull = () => {
    sharp = true;
    video.poster = poster;
    show();
  };
  first.onload = () => {
    if (sharp) return;
    showSmall();
  };
  still.onload = () => still.decode().then(showFull, showFull);
  still.onerror = showFull;
  first.src = smallPoster;
  still.src = poster;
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
