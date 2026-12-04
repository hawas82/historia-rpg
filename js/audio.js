(function () {
  'use strict';

  const HistGame = window.HistGame;

  let audioCtx = null;
  let muted = false;
  let lastStepAt = 0;

  function ensureContext() {
    if (muted) return null;
    if (!audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      try {
        audioCtx = new AudioCtx();
      } catch (_) {
        return null;
      }
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type, gainVal, delaySec) {
    const ctx = ensureContext();
    if (!ctx) return;

    const start = ctx.currentTime + (delaySec || 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type || 'triangle';
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(gainVal || 0.08, start + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  const Audio = {
    init: function () {
      muted = HistGame.Storage ? HistGame.Storage.isMuted() : false;
    },

    isMuted: function () {
      return muted;
    },

    toggleMute: function () {
      muted = !muted;
      if (HistGame.Storage) {
        HistGame.Storage.setMuted(muted);
      }
      if (!muted) {
        this.talk();
      }
      return muted;
    },

    step: function () {
      const now = performance.now();
      if (now - lastStepAt < 210) return;
      lastStepAt = now;
      playTone(135 + Math.random() * 20, 0.045, 'triangle', 0.045, 0);
    },

    talk: function () {
      playTone(440, 0.055, 'square', 0.045, 0);
      playTone(540, 0.05, 'triangle', 0.04, 0.04);
    },

    pickup: function () {
      playTone(523.25, 0.09, 'square', 0.065, 0);
      playTone(659.25, 0.1, 'square', 0.065, 0.08);
      playTone(783.99, 0.14, 'triangle', 0.075, 0.16);
    },

    correct: function () {
      playTone(523.25, 0.09, 'triangle', 0.08, 0);
      playTone(659.25, 0.12, 'triangle', 0.08, 0.08);
    },

    wrong: function () {
      playTone(230, 0.14, 'sawtooth', 0.055, 0);
      playTone(185, 0.18, 'sawtooth', 0.05, 0.12);
    },

    chronicle: function () {
      playTone(587.33, 0.09, 'triangle', 0.065, 0);
      playTone(880, 0.14, 'triangle', 0.07, 0.09);
    },

    questComplete: function () {
      playTone(440, 0.1, 'square', 0.06, 0);
      playTone(554.37, 0.1, 'square', 0.06, 0.09);
      playTone(659.25, 0.12, 'square', 0.065, 0.18);
      playTone(880, 0.22, 'triangle', 0.08, 0.28);
    },

    levelWin: function () {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        playTone(n, idx === 3 ? 0.35 : 0.12, 'triangle', 0.085, idx * 0.11);
      });
    }
  };

  HistGame.Audio = Audio;
})();
