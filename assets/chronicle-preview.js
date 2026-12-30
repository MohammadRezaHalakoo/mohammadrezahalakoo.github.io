(() => {
  'use strict';
  const video = document.querySelector('#chronicle-video');
  const button = document.querySelector('#chronicle-toggle');
  if (!video || !button) return;
  const en = document.querySelector('#chronicle-label-en');
  const fa = document.querySelector('#chronicle-label-fa');
  const icon = button.querySelector('.chronicle-icon');
  const preferenceKey = 'halakoo-portfolio-motion';
  const systemMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let savedChoice = null;
  try { const saved = localStorage.getItem(preferenceKey); if (saved === 'play' || saved === 'pause') savedChoice = saved; } catch {}
  let userPaused = savedChoice === 'pause' || (savedChoice === null && systemMotion.matches);
  let autoPending = false, recoveryUsed = false;
  function setChoice(choice) {
    savedChoice = choice;
    try { localStorage.setItem(preferenceKey, choice); } catch {}
  }
  systemMotion.addEventListener('change', () => {
    if (savedChoice !== null) return;
    userPaused = systemMotion.matches;
    video.autoplay = !userPaused;
    if (userPaused) video.pause(); else requestPlay();
    sync();
  });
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
  video.autoplay = !userPaused;
  if (userPaused) video.pause();
  video.loop = true;
  video.playsInline = true;
  video.controls = false;
  button.hidden = false;
  button.addEventListener('click', () => {
    if (video.paused || video.ended) {
      userPaused = false;
      setChoice('play');
      recoveryUsed = false;
      video.autoplay = true;
      requestPlay(true);
    } else {
      userPaused = true;
      setChoice('pause');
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
  // Default motion loops automatically unless the system or saved choice requests pause.
  // One existing keyboard-accessible control remains; no transport bar.
  sync();
  requestPlay();
})();
