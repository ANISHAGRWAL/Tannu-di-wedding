/**
 * Wedding Background Music (assets/audio/bg.m4a) & Subtle Wedding Sound Effects
 * - Uses <audio id="bg-music"> primary player with faststart M4A
 * - Falls back to fetch + AudioContext.decodeAudioData if an HTTP server lacks 206 byte-ranges (e.g. iOS Safari on python http.server)
 * - Calls play() synchronously inside user gestures so mobile Safari/Chrome always unlock cleanly
 */
window.WeddingAudio = (() => {
  const cfg = window.WEDDING_CONFIG.music;
  const targetVol = typeof cfg.defaultVolume === "number" ? cfg.defaultVolume : 0.35;

  let bgAudio = null;
  let playPromise = null;
  let ctx = null;
  let sfxGain = null;
  let bufferPlaying = false;
  let bufferSource = null;

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
      sfxGain = ctx.createGain();
      sfxGain.gain.value = 0.25;
      sfxGain.connect(ctx.destination);
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function getAudioEl() {
    if (bgAudio) return bgAudio;
    const domEl = document.getElementById("bg-music");
    if (domEl) {
      bgAudio = domEl;
    } else if (cfg.audioSrc) {
      bgAudio = new Audio(cfg.audioSrc);
      bgAudio.loop = true;
      bgAudio.preload = "auto";
      bgAudio.setAttribute("playsinline", "");
    }
    if (bgAudio) {
      bgAudio.volume = targetVol;
    }
    return bgAudio;
  }

  async function playViaWebAudioBuffer() {
    if (bufferPlaying) return true;
    const audioCtx = ensureContext();
    const el = getAudioEl();
    const srcUrl = (el && el.currentSrc) || (el && el.getAttribute("src")) || cfg.audioSrc;
    if (!audioCtx || !srcUrl) return false;
    try {
      const res = await fetch(srcUrl);
      if (!res.ok) return false;
      const arr = await res.arrayBuffer();
      const decoded = await audioCtx.decodeAudioData(arr);
      if (bufferPlaying) return true;
      const gain = audioCtx.createGain();
      gain.gain.value = targetVol;
      gain.connect(audioCtx.destination);
      const src = audioCtx.createBufferSource();
      src.buffer = decoded;
      src.loop = true;
      src.connect(gain);
      src.start(0);
      bufferSource = src;
      bufferPlaying = true;
      return true;
    } catch {
      return false;
    }
  }

  function play() {
    const el = getAudioEl();
    if (!el) return Promise.resolve(false);
    if ((!el.paused && !el.ended) || bufferPlaying) return Promise.resolve(true);
    if (playPromise) return playPromise;

    ensureContext();
    el.volume = targetVol;

    let rawPlay;
    try {
      rawPlay = el.play();
    } catch {
      return playViaWebAudioBuffer();
    }

    if (!rawPlay || typeof rawPlay.then !== "function") {
      return Promise.resolve(!el.paused);
    }

    playPromise = rawPlay
      .then(() => {
        playPromise = null;
        return true;
      })
      .catch(async (err) => {
        playPromise = null;
        // If blocked by autoplay policy (NotAllowedError), wait for real user tap
        if (err && err.name === "NotAllowedError") {
          return false;
        }
        // If media element rejected due to server lacking byte-range support on mobile Safari, decode directly
        return playViaWebAudioBuffer();
      });

    return playPromise;
  }

  function isPlaying() {
    const el = getAudioEl();
    return Boolean(bufferPlaying || (el && !el.paused && !el.ended));
  }

  function playBell(freq = 1046.5, delayMs = 0, vol = 0.14) {
    const audioCtx = ensureContext();
    if (!audioCtx || !sfxGain) return;
    setTimeout(() => {
      const now = audioCtx.currentTime;
      [1, 2.01, 2.98].forEach((mult, i) => {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq * mult, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(vol / (i + 1), now + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 1.4 / (i + 1));
        osc.connect(g);
        g.connect(sfxGain);
        osc.start(now);
        osc.stop(now + 1.5);
      });
    }, delayMs);
  }

  function playOpeningCeremonyFX() {
    playBell(1174.66, 40, 0.12);
    playBell(1479.98, 280, 0.10);
  }

  function playPageTurnFX() {
    playBell(1318.51, 20, 0.06);
  }

  function playSubtleChime() {
    playBell(1174.66, 0, 0.07);
  }

  return {
    play,
    isPlaying,
    playOpeningCeremonyFX,
    playPageTurnFX,
    playSubtleChime
  };
})();
