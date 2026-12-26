(() => {
  'use strict';
  const video = document.querySelector('#chronicle-video');
  const button = document.querySelector('#chronicle-toggle');
  if (!video || !button) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const en = document.querySelector('#chronicle-label-en');
  const fa = document.querySelector('#chronicle-label-fa');
  const icon = button.querySelector('.chronicle-icon');
  let desired = !motion.matches, pending = false;
  let userPaused = false;
  function sync() {
    const playing = !video.paused && !video.ended;
    button.setAttribute('aria-pressed', String(playing));
    en.textContent = playing ? 'Pause banner' : 'Play banner';
    fa.textContent = playing ? 'توقف بنر' : 'پخش بنر';
    icon.textContent = playing ? 'Ⅱ' : '▶';
  }
  async function resume() {
    if (!desired || pending || document.hidden || !video.paused) return;
    pending = true;
    try { await video.play(); if (!desired) video.pause(); }
    catch (_) { /* Browser autoplay or power policy can require a tap. */ }
    finally { pending = false; sync(); }
  }
  function setDesired(value) {
    desired = value;
    video.autoplay = value && !motion.matches;
    if (value) resume(); else video.pause();
    sync();
  }
  video.muted = true;
  video.defaultMuted = true;
  video.loop = true;
  video.playsInline = true;
  video.controls = false;
  button.hidden = false;
  button.addEventListener('click', () => {
    const shouldPlay = video.paused && !pending;
    userPaused = !shouldPlay;
    setDesired(shouldPlay);
  });
  video.addEventListener('play', () => { if (!desired) video.pause(); sync(); });
  video.addEventListener('pause', sync);
  video.addEventListener('ended', () => { if (desired) { video.currentTime = 0; resume(); } });
  video.addEventListener('error', () => { video.controls = true; button.hidden = true; });
  motion.addEventListener?.('change', () => {
    if (motion.matches) setDesired(false);
    else if (!userPaused) setDesired(true);
  });
  // Browsers may suspend hidden tabs; never deliberately stop the movie on tab blur.
  // Resume only when intended, never after the user presses Pause.
  document.addEventListener('visibilitychange', () => { if (!document.hidden) resume(); });
  window.addEventListener('pageshow', resume);
  window.addEventListener('focus', resume);
  setDesired(desired);
})();
