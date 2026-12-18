/* One quiet celebration per opening; no repeating voice on the truck loop. */
(() => {
  let context, voiceBuffer, connectionBufferReady, timer, muted = false, playback = 0;
  const active = new Set();
  const connectionReady = fetch('assets/audio/connection.wav')
    .then(response => response.arrayBuffer())
    .catch(() => null);
  const voiceReady = fetch('assets/audio/voice.wav')
    .then(response => response.arrayBuffer())
    .catch(() => null);

  function prepare() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    context ||= new Audio();
    context.resume().catch(() => {});
    connectionBufferReady ||= connectionReady.then(bytes => bytes && context
      ? context.decodeAudioData(bytes.slice(0)).catch(() => null) : null);
    if (!voiceBuffer) voiceReady.then(bytes => {
      if (bytes && context && !voiceBuffer) context.decodeAudioData(bytes.slice(0))
        .then(buffer => { voiceBuffer = buffer; }).catch(() => {});
    });
  }
  document.addEventListener('pointerdown', prepare, { once: true });
  document.addEventListener('keydown', prepare, { once: true });

  function track(source) {
    active.add(source);
    source.onended = () => active.delete(source);
    return source;
  }
  function tone(frequency, delay, duration, volume, type = 'sine', endFrequency = frequency) {
    if (!context || muted || context.state !== 'running') return;
    const source = track(context.createOscillator()), gain = context.createGain();
    const at = context.currentTime + delay;
    source.type = type;
    source.frequency.setValueAtTime(frequency, at);
    source.frequency.exponentialRampToValueAtTime(endFrequency, at + duration);
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(volume, at + .025);
    gain.gain.exponentialRampToValueAtTime(.0001, at + duration);
    source.connect(gain).connect(context.destination);
    source.start(at); source.stop(at + duration);
  }
  function stop() {
    playback++;
    clearTimeout(timer);
    for (const source of active) { try { source.stop(); } catch {} }
    active.clear();
  }
  function play(onUnlock) {
    stop(); prepare();
    // A soft, playful electric-truck arrival, not a loud engine or horn.
    tone(95, 0, .95, .045, 'triangle', 145);
    tone(392, .15, .35, .035);
    tone(523.25, .38, .45, .035);
    timer = setTimeout(() => {
      onUnlock();
      // Metallic latch click followed by a light ascending unlock chime.
      tone(1800, 0, .09, .045, 'triangle', 550);
      [659.25, 830.61, 987.77].forEach((note, i) => tone(note, .08 + i * .095, .55, .04));
      if (!context || !voiceBuffer || muted || context.state !== 'running') return;
      const source = track(context.createBufferSource()), gain = context.createGain();
      source.buffer = voiceBuffer; gain.gain.value = .65;
      source.connect(gain).connect(context.destination);
      source.start(context.currentTime + .32);
    }, 350);
  }
  function playCorrect() {
    prepare();
    // A soft, rounded game click with a tiny soothing harmonic tail.
    tone(740, 0, .09, .035, 'sine', 880);
    tone(1108.73, .055, .22, .025, 'sine', 1174.66);
  }
  function playConnection() {
    stop(); prepare();
    if (!context || muted) return;
    const current = playback;
    // A brief confirmation chime leads into a single welcome, never a loop.
    [523.25, 659.25, 783.99].forEach((note, i) => tone(note, i * .08, .3, .025));
    connectionBufferReady?.then(buffer => {
      if (!buffer || !context || muted || current !== playback || document.hidden || context.state !== 'running') return;
      const source = track(context.createBufferSource()), gain = context.createGain();
      source.buffer = buffer; gain.gain.value = .65;
      source.connect(gain).connect(context.destination);
      source.start(context.currentTime + .28);
    });
  }
  window.unlockCelebration = { play, stop, playConnection, playCorrect, toggleMute() {
    muted = !muted;
    if (muted) { for (const source of active) { try { source.stop(); } catch {} } active.clear(); }
    return muted;
  } };
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
})();
