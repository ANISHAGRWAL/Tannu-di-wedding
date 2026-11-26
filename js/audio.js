/**
 * Romantic Bollywood-Inspired Indian Wedding Instrumental & SFX Engine
 * - Multi-voice arrangement: Bansuri/Flute + Santoor arpeggios + Romantic Piano + Strings + soft Tabla pulse
 * - Supports a custom MP3 file via WEDDING_CONFIG.music.audioSrc
 * - Meaningful Indian wedding sound effects: wedding bell, shehnai flourish, envelope rustle, page-turn chime
 * - Independent Music Play/Pause & Sound Effects Enable/Disable controls
 */
window.WeddingAudio = (() => {
  const cfg = window.WEDDING_CONFIG.music;
  let ctx = null;
  let musicGain = null;
  let sfxGain = null;
  let htmlAudio = null;
  let scoreTimer = null;
  let step = 0;

  let isPlaying = false;
  let sfxEnabled = true;

  // Romantic Raag Pahadi / Yaman Bollywood-inspired progression (D major / B minor warmth)
  // Frequencies in Hz
  const FLUTE_PHRASE = [
    587.33, 659.25, 739.99, 880.00,  739.99, 659.25, 587.33, 554.37,
    587.33, 739.99, 880.00, 987.77,  880.00, 739.99, 659.25, 587.33
  ];
  const CHORD_PADS = [
    [293.66, 369.99, 440.00], // D major (Sa Ga Pa)
    [246.94, 293.66, 369.99], // B minor
    [196.00, 246.94, 293.66], // G major
    [220.00, 277.18, 329.63]  // A major
  ];
  const SANTOOR_ARP = [587.33, 739.99, 880.00, 1174.66, 880.00, 739.99];

  const listeners = new Set();
  function notify() {
    listeners.forEach((fn) => fn({ isPlaying, sfxEnabled }));
  }

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();

      musicGain = ctx.createGain();
      musicGain.gain.value = isPlaying ? cfg.defaultVolume : 0;
      musicGain.connect(ctx.destination);

      sfxGain = ctx.createGain();
      sfxGain.gain.value = sfxEnabled ? 0.35 : 0;
      sfxGain.connect(ctx.destination);
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  // Soft Bansuri / Flute note with gentle breath vibrato
  function playFluteNote(freq, dur, vol = 0.14) {
    if (!ctx || !musicGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const g = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    lfo.frequency.value = 4.6;
    lfoGain.gain.value = 3.2;
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.14);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(g);
    g.connect(musicGain);
    osc.start(now);
    lfo.start(now);
    osc.stop(now + dur + 0.05);
    lfo.stop(now + dur + 0.05);
  }

  // Shimmering Santoor / Harp pluck
  function playSantoorPluck(freq, vol = 0.075) {
    if (!ctx || !musicGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.018);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);

    osc.connect(g);
    g.connect(musicGain);
    osc.start(now);
    osc.stop(now + 1.5);
  }

  // Warm String & Piano Pad
  function playStringPad(freqs, dur = 3.2) {
    if (!ctx || !musicGain) return;
    const now = ctx.currentTime;
    freqs.forEach((f) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f, now);

      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.042, now + 0.55);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      osc.connect(g);
      g.connect(musicGain);
      osc.start(now);
      osc.stop(now + dur + 0.08);
    });
  }

  // Subtle soft Dholak/Tabla bayan thump
  function playSoftTablaPulse() {
    if (!ctx || !musicGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(118, now);
    osc.frequency.exponentialRampToValueAtTime(64, now + 0.18);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.065, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);

    osc.connect(g);
    g.connect(musicGain);
    osc.start(now);
    osc.stop(now + 0.3);
  }

  function startScoreLoop() {
    stopScoreLoop();
    const tick = () => {
      if (!isPlaying) return;
      const phraseIdx = step % FLUTE_PHRASE.length;
      if (step % 4 === 0) {
        const chord = CHORD_PADS[Math.floor(step / 4) % CHORD_PADS.length];
        playStringPad(chord, 3.6);
      }
      playFluteNote(FLUTE_PHRASE[phraseIdx], 1.15, 0.12);
      playSantoorPluck(SANTOOR_ARP[step % SANTOOR_ARP.length], 0.06);
      if (step % 2 === 0) playSoftTablaPulse();
      step += 1;
    };
    tick();
    scoreTimer = setInterval(tick, 780);
  }

  function stopScoreLoop() {
    if (scoreTimer) {
      clearInterval(scoreTimer);
      scoreTimer = null;
    }
  }

  // --- Meaningful Indian Wedding Sound Effects ---
  function playBell(freq = 1046.5, delayMs = 0, vol = 0.16) {
    if (!sfxEnabled) return;
    const audioCtx = ensureContext();
    if (!audioCtx || !sfxGain) return;
    setTimeout(() => {
      if (!sfxEnabled) return;
      const now = audioCtx.currentTime;
      [1, 2.01, 2.98].forEach((mult, i) => {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq * mult, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(vol / (i + 1), now + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 1.5 / (i + 1));
        osc.connect(g);
        g.connect(sfxGain);
        osc.start(now);
        osc.stop(now + 1.6);
      });
    }, delayMs);
  }

  function playShehnaiFlourish() {
    if (!sfxEnabled) return;
    const audioCtx = ensureContext();
    if (!audioCtx || !sfxGain) return;
    const notes = [587.33, 659.25, 739.99, 880.00];
    notes.forEach((f, idx) => {
      setTimeout(() => {
        if (!sfxEnabled) return;
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(f, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.11, now + 0.04);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);
        osc.connect(g);
        g.connect(sfxGain);
        osc.start(now);
        osc.stop(now + 0.7);
      }, idx * 140);
    });
  }

  function playEnvelopePaperRustle() {
    if (!sfxEnabled) return;
    const audioCtx = ensureContext();
    if (!audioCtx || !sfxGain) return;
    const len = Math.floor(audioCtx.sampleRate * 0.24);
    const buffer = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI);
    }
    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 1800;
    filter.Q.value = 1.2;

    const g = audioCtx.createGain();
    g.gain.value = 0.08;

    noise.connect(filter);
    filter.connect(g);
    g.connect(sfxGain);
    noise.start();
  }

  function playOpeningCeremonyFX() {
    if (!sfxEnabled) return;
    playEnvelopePaperRustle();
    playBell(1174.66, 80, 0.14);
    playShehnaiFlourish();
    playBell(1479.98, 520, 0.12);
  }

  function playPageTurnFX() {
    if (!sfxEnabled) return;
    playEnvelopePaperRustle();
    playBell(1318.51, 50, 0.07);
  }

  function playSubtleChime() {
    if (!sfxEnabled) return;
    playBell(1174.66, 0, 0.08);
  }

  function initHtmlAudio() {
    if (!cfg.audioSrc || htmlAudio) return;
    htmlAudio = new Audio(cfg.audioSrc);
    htmlAudio.loop = true;
    htmlAudio.volume = cfg.defaultVolume;
    htmlAudio.addEventListener("error", () => {
      htmlAudio = null;
      if (isPlaying) startScoreLoop();
    });
  }

  function play() {
    ensureContext();
    initHtmlAudio();
    isPlaying = true;
    if (musicGain && ctx) {
      musicGain.gain.setTargetAtTime(cfg.defaultVolume, ctx.currentTime, 0.35);
    }
    if (htmlAudio) {
      htmlAudio.play().catch(() => startScoreLoop());
    } else {
      startScoreLoop();
    }
    notify();
  }

  function pause() {
    isPlaying = false;
    stopScoreLoop();
    if (musicGain && ctx) {
      musicGain.gain.setTargetAtTime(0, ctx.currentTime, 0.18);
    }
    if (htmlAudio) htmlAudio.pause();
    notify();
  }

  function togglePlay() {
    if (isPlaying) pause();
    else play();
  }

  function toggleSfx() {
    sfxEnabled = !sfxEnabled;
    if (sfxGain && ctx) {
      sfxGain.gain.setValueAtTime(sfxEnabled ? 0.35 : 0, ctx.currentTime);
    }
    if (sfxEnabled) playSubtleChime();
    notify();
  }

  function subscribe(fn) {
    listeners.add(fn);
    fn({ isPlaying, sfxEnabled });
    return () => listeners.delete(fn);
  }

  return {
    play,
    pause,
    togglePlay,
    toggleSfx,
    playOpeningCeremonyFX,
    playPageTurnFX,
    playSubtleChime,
    subscribe
  };
})();
