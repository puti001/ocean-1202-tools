// Puti-AI Common UI Helpers (Theme, Fullscreen, Web Audio Chime)
(function () {
  const savedTheme = localStorage.getItem('puti_theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
  }

  window.toggleTheme = function () {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem(
      'puti_theme',
      document.body.classList.contains('dark-mode') ? 'dark' : 'light'
    );
  };

  window.toggleFullscreen = function () {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  let audioCtx = null;
  window.getAudioCtx = function () {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  };

  window.playBeep = function (freq = 880, duration = 0.08, type = 'sine', volume = 0.15) {
    const ctx = window.getAudioCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  };

  window.playFanfare = function () {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => {
      setTimeout(() => window.playBeep(f, 0.22, 'triangle', 0.2), i * 95);
    });
  };
})();
