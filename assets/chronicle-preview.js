(() => {
  'use strict';
  const video = document.querySelector('#chronicle-video');
  const button = document.querySelector('#chronicle-toggle');
  if (!video || !button) return;
  const en = document.querySelector('#chronicle-label-en');
  const fa = document.querySelector('#chronicle-label-fa');
  const icon = button.querySelector('.chronicle-icon');
  // New document = play by default. Never persist a previous visit's pause.
  let userPaused = false, autoPending = false, recoveryUsed = false;
  function sync() {
    const playing = !video.paused && !video.ended;
    button.setAttribute('aria-pressed', String(playing));
    en.textContent = playing ? 'Pause banner' : 'Play banner';
    fa.textContent = playing ? 'توقف بنر' : 'پخش بنر';
    icon.textContent = playing ? 'Ⅱ' : '▶';
  }
  function requestPlay(manual = false) {
    if (userPaused || (!manual && (document.hidden || autoPending || !video.paused))) return;
    if (!manual) autoPending = true;
    // Manual calls stay directly within the button's activation event.
    video.play().then(() => { if (userPaused) video.pause(); })
      .catch(() => { /* Respect browser autoplay/power policy; Play remains available. */ })
      .finally(() => { if (!manual) autoPending = false; sync(); });
  }
  function recover() {
    if (!userPaused && !document.hidden) requestPlay();
  }
  video.muted = true;
  video.defaultMuted = true;
  video.autoplay = true;
  video.loop = true;
  video.playsInline = true;
  video.controls = false;
  button.hidden = false;
  button.addEventListener('click', () => {
    if (video.paused || video.ended) {
      userPaused = false;
      recoveryUsed = false;
      video.autoplay = true;
      requestPlay(true);
    } else {
      userPaused = true;
      video.autoplay = false;
      video.pause();
    }
    sync();
  });
  video.addEventListener('play', () => { if (userPaused) video.pause(); sync(); });
  video.addEventListener('playing', () => { recoveryUsed = false; sync(); });
  video.addEventListener('pause', () => {
    sync();
    // Recover from a transient browser pause once, without an unbounded retry loop.
    if (!userPaused && !document.hidden && !recoveryUsed) {
      recoveryUsed = true;
      setTimeout(recover, 350);
    }
  });
  video.addEventListener('ended', () => {
    if (!userPaused) { video.currentTime = 0; requestPlay(); }
  });
  video.addEventListener('error', () => { video.controls = true; button.hidden = true; });
  video.addEventListener('loadedmetadata', recover);
  video.addEventListener('canplay', recover);
  document.addEventListener('visibilitychange', recover);
  window.addEventListener('pageshow', recover);
  window.addEventListener('focus', recover);
  // The owner requests default motion, including when reduced-motion is set.
  // The keyboard-accessible Pause control remains immediately below the banner.
  // No viewport/intersection stop, storage preference, or timer will set userPaused.
  sync();
  requestPlay();
})();
