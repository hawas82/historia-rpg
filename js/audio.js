(function () {
  'use strict';

  const HistGame = window.HistGame;

  let audioCtx = null;
  let musicMasterGain = null;
  let speechDuckGain = null;
  let musicLowpass = null;
  let noiseBuffer = null;

  let muted = false;
  let musicMuted = false;
  let speechDucked = false;
  let lastStepAt = 0;

  let desiredSpec = null;
  let activeSession = null;
  let fileAudio = null;
  let unlockBound = false;
  let visibilityBound = false;

  function ensureRawContext() {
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
      try {
        const res = audioCtx.resume();
        if (res && typeof res.catch === 'function') {
          res.catch(() => {});
        }
      } catch (_) {
        // Ignore resume error prior to user gesture
      }
    }
    return audioCtx;
  }

  function ensureContext(forMusic) {
    if (muted) return null;
    if (forMusic) {
      if (musicMuted) return null;
      if (typeof document !== 'undefined' && document.hidden) return null;
    }
    return ensureRawContext();
  }

  function ensureMusicBus(ctx) {
    if (!ctx) return null;
    if (!musicMasterGain || !speechDuckGain || !musicLowpass) {
      musicMasterGain = ctx.createGain();
      musicMasterGain.gain.setValueAtTime(1.0, ctx.currentTime);

      speechDuckGain = ctx.createGain();
      speechDuckGain.gain.setValueAtTime(speechDucked ? 0.22 : 1.0, ctx.currentTime);

      musicLowpass = ctx.createBiquadFilter();
      musicLowpass.type = 'lowpass';
      musicLowpass.frequency.setValueAtTime(2900, ctx.currentTime);
      musicLowpass.Q.setValueAtTime(0.65, ctx.currentTime);

      musicMasterGain.connect(speechDuckGain);
      speechDuckGain.connect(musicLowpass);
      musicLowpass.connect(ctx.destination);
    }
    return musicMasterGain;
  }

  function getNoiseBuffer(ctx) {
    if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) {
      return noiseBuffer;
    }
    const length = Math.max(1, Math.floor(ctx.sampleRate * 0.5));
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) {
      data[i] = Math.random() * 2 - 1;
    }
    noiseBuffer = buffer;
    return noiseBuffer;
  }

  function playTone(freq, duration, type, gainVal, delaySec) {
    const ctx = ensureContext(false);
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

  function playDrumHit(ctx, targetNode, drumKind, startTime, trackVolume) {
    const safeStart = Math.max(ctx.currentTime, startTime);
    const baseVol = Math.max(0.001, trackVolume || 0.075);

    if (drumKind === 'kick' || drumKind === 'tom') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const isKick = drumKind === 'kick';
      const dur = isKick ? 0.13 : 0.11;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(isKick ? 118 : 168, safeStart);
      osc.frequency.exponentialRampToValueAtTime(isKick ? 44 : 82, safeStart + dur);

      gain.gain.setValueAtTime(0.0001, safeStart);
      gain.gain.linearRampToValueAtTime(baseVol * (isKick ? 0.95 : 0.72), safeStart + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, safeStart + dur);

      osc.connect(gain);
      gain.connect(targetNode);
      osc.start(safeStart);
      osc.stop(safeStart + dur + 0.02);
      return;
    }

    if (drumKind === 'snare' || drumKind === 'tap') {
      const isSnare = drumKind === 'snare';
      const dur = isSnare ? 0.095 : 0.05;
      const src = ctx.createBufferSource();
      src.buffer = getNoiseBuffer(ctx);

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(isSnare ? 1700 : 2600, safeStart);
      filter.Q.setValueAtTime(isSnare ? 0.9 : 1.4, safeStart);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, safeStart);
      gain.gain.linearRampToValueAtTime(baseVol * (isSnare ? 0.55 : 0.36), safeStart + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, safeStart + dur);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(targetNode);
      src.start(safeStart);
      src.stop(safeStart + dur + 0.015);

      if (isSnare) {
        const body = ctx.createOscillator();
        const bodyGain = ctx.createGain();
        body.type = 'triangle';
        body.frequency.setValueAtTime(215, safeStart);
        body.frequency.exponentialRampToValueAtTime(125, safeStart + 0.06);
        bodyGain.gain.setValueAtTime(0.0001, safeStart);
        bodyGain.gain.linearRampToValueAtTime(baseVol * 0.25, safeStart + 0.004);
        bodyGain.gain.exponentialRampToValueAtTime(0.0001, safeStart + 0.065);
        body.connect(bodyGain);
        bodyGain.connect(targetNode);
        body.start(safeStart);
        body.stop(safeStart + 0.08);
      }
    }
  }

  function applySafeEnvelope(gainParam, safeStart, safeDur, peak, rawAtk, rawRel, sustainRatio) {
    const atk = Math.min(rawAtk, safeDur * 0.35);
    const rel = Math.min(rawRel, Math.max(0.015, safeDur * 0.35));
    const endTime = Math.max(safeStart + safeDur, safeStart + atk + 0.02);
    const relStart = Math.max(safeStart + atk + 0.002, endTime - rel);
    const sustainVal = Math.max(0.0002, peak * (sustainRatio || 0.8));

    gainParam.setValueAtTime(0.0001, safeStart);
    gainParam.linearRampToValueAtTime(peak, safeStart + atk);
    if (relStart > safeStart + atk + 0.004) {
      gainParam.linearRampToValueAtTime(sustainVal, relStart);
    }
    gainParam.exponentialRampToValueAtTime(0.0001, endTime);
    return endTime;
  }

  function playInstrumentNote(ctx, targetNode, instrument, noteOrChord, startTime, durationSec, trackVolume) {
    if (noteOrChord == null) return;

    if (instrument === 'drum') {
      playDrumHit(ctx, targetNode, noteOrChord, startTime, trackVolume);
      return;
    }

    const musicMod = HistGame.Music;
    if (!musicMod || typeof musicMod.noteToFreq !== 'function') return;

    const rawNotes = Array.isArray(noteOrChord) ? noteOrChord : [noteOrChord];
    const freqs = [];
    for (let i = 0; i < rawNotes.length; i += 1) {
      const f = musicMod.noteToFreq(rawNotes[i]);
      if (f) freqs.push(f);
    }
    if (freqs.length === 0) return;

    const safeStart = Math.max(ctx.currentTime, startTime);
    const safeDur = Math.max(0.04, durationSec || 0.25);
    const chordScale = 1 / Math.sqrt(freqs.length);
    const peak = Math.max(0.0003, (trackVolume || 0.08) * chordScale);

    for (let i = 0; i < freqs.length; i += 1) {
      const freq = freqs[i];

      if (instrument === 'flute') {
        const osc = ctx.createOscillator();
        const over = ctx.createOscillator();
        const overGain = ctx.createGain();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, safeStart);

        over.type = 'triangle';
        over.frequency.setValueAtTime(freq, safeStart);
        overGain.gain.setValueAtTime(0.28, safeStart);

        const endTime = applySafeEnvelope(gain.gain, safeStart, safeDur, peak, 0.035, 0.09, 0.86);

        let lfo = null;
        if (safeDur >= 0.45 && typeof ctx.createOscillator === 'function') {
          lfo = ctx.createOscillator();
          const lfoGain = ctx.createGain();
          lfo.type = 'sine';
          lfo.frequency.setValueAtTime(5.2, safeStart);
          lfoGain.gain.setValueAtTime(2.8, safeStart);
          lfo.connect(lfoGain);
          lfoGain.connect(osc.frequency);
          lfoGain.connect(over.frequency);
          lfo.start(safeStart + 0.12);
          lfo.stop(endTime + 0.02);
        }

        osc.connect(gain);
        over.connect(overGain);
        overGain.connect(gain);
        gain.connect(targetNode);

        osc.start(safeStart);
        over.start(safeStart);
        osc.stop(endTime + 0.02);
        over.stop(endTime + 0.02);
      } else if (instrument === 'lute') {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, safeStart);

        const pluckDur = Math.min(Math.max(safeDur * 1.15, 0.14), 0.58);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(Math.min(3400, freq * 5.2), safeStart);
        filter.frequency.exponentialRampToValueAtTime(Math.max(380, freq * 1.8), safeStart + pluckDur);

        const endTime = applySafeEnvelope(gain.gain, safeStart, pluckDur, peak, 0.008, pluckDur * 0.78, 0.35);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(targetNode);

        osc.start(safeStart);
        osc.stop(endTime + 0.02);
      } else if (instrument === 'organ') {
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const osc2Gain = ctx.createGain();
        const gain = ctx.createGain();

        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(freq, safeStart);

        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(freq * 2, safeStart);
        osc2Gain.gain.setValueAtTime(0.22, safeStart);

        const endTime = applySafeEnvelope(gain.gain, safeStart, safeDur, peak, 0.07, 0.12, 0.9);

        osc1.connect(gain);
        osc2.connect(osc2Gain);
        osc2Gain.connect(gain);
        gain.connect(targetNode);

        osc1.start(safeStart);
        osc2.start(safeStart);
        osc1.stop(endTime + 0.02);
        osc2.stop(endTime + 0.02);
      } else if (instrument === 'harpsichord') {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, safeStart);

        const harpDur = Math.min(Math.max(safeDur * 0.95, 0.12), 0.45);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(2800, safeStart);
        filter.frequency.exponentialRampToValueAtTime(900, safeStart + harpDur);

        const endTime = applySafeEnvelope(gain.gain, safeStart, harpDur, peak * 0.9, 0.005, harpDur * 0.8, 0.3);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(targetNode);

        osc.start(safeStart);
        osc.stop(endTime + 0.02);
      } else if (instrument === 'horn') {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, safeStart);

        filter.type = 'lowpass';
        filter.Q.setValueAtTime(1.1, safeStart);
        filter.frequency.setValueAtTime(420, safeStart);
        filter.frequency.linearRampToValueAtTime(1350, safeStart + Math.min(0.09, safeDur * 0.4));
        filter.frequency.linearRampToValueAtTime(950, safeStart + safeDur);

        const endTime = applySafeEnvelope(gain.gain, safeStart, safeDur, peak * 0.85, 0.045, 0.09, 0.82);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(targetNode);

        osc.start(safeStart);
        osc.stop(endTime + 0.02);
      } else {
        // Domyślny 'drone' / ciepły bas
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, safeStart);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(750, safeStart);

        const endTime = applySafeEnvelope(gain.gain, safeStart, safeDur, peak, 0.06, 0.11, 0.85);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(targetNode);

        osc.start(safeStart);
        osc.stop(endTime + 0.02);
      }
    }
  }

  function compileTheme(theme) {
    const bpm = Math.max(40, Math.min(220, Number(theme.bpm) || 96));
    const stepsPerBeat = Math.max(1, Number(theme.stepsPerBeat) || 2);
    const stepSec = 60 / bpm / stepsPerBeat;

    const compiledTracks = (theme.tracks || []).map((track) => {
      const byStep = new Map();
      let cursor = 0;
      (track.notes || []).forEach((pair) => {
        if (!Array.isArray(pair)) return;
        const note = pair[0];
        const durSteps = Math.max(1, Number(pair[1]) || 1);
        if (note != null) {
          byStep.set(cursor, { note: note, durSteps: durSteps });
        }
        cursor += durSteps;
      });
      return {
        instrument: track.instrument || 'flute',
        volume: typeof track.volume === 'number' ? track.volume : 0.08,
        totalSteps: Math.max(1, cursor),
        byStep: byStep
      };
    });

    return {
      stepSec: stepSec,
      tracks: compiledTracks
    };
  }

  function stopFileAudio() {
    if (!fileAudio) return;
    try {
      fileAudio.pause();
      fileAudio.currentTime = 0;
    } catch (_) {
      // Ignore audio element cleanup errors
    }
    fileAudio = null;
  }

  function stopSynthSession(fadeSec) {
    if (!activeSession) return;
    const sess = activeSession;
    activeSession = null;

    if (sess.timerId) {
      clearInterval(sess.timerId);
      sess.timerId = null;
    }

    if (sess.trackGain && audioCtx) {
      const now = audioCtx.currentTime;
      const fade = Math.max(0.04, typeof fadeSec === 'number' ? fadeSec : 0.25);
      try {
        const gainParam = sess.trackGain.gain;
        const currentGain = Math.max(0.0001, typeof gainParam.value === 'number' ? gainParam.value : 1);
        if (typeof gainParam.cancelAndHoldAtTime === 'function') {
          gainParam.cancelAndHoldAtTime(now);
        } else {
          gainParam.cancelScheduledValues(now);
          gainParam.setValueAtTime(currentGain, now);
        }
        gainParam.linearRampToValueAtTime(0.0001, now + fade);
      } catch (_) {
        // Ignore ramp errors
      }
      setTimeout(() => {
        try {
          sess.trackGain.disconnect();
        } catch (_) {
          // Ignore disconnect errors
        }
      }, Math.round(fade * 1000) + 60);
    }
  }

  function stopPlayback(fadeSec) {
    stopSynthSession(fadeSec);
    stopFileAudio();
  }

  function scheduleSessionNotes(sess) {
    if (!audioCtx || activeSession !== sess) return;
    if (muted || musicMuted) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    if (audioCtx.state !== 'running') return;

    const lookaheadSec = 0.18;
    const now = audioCtx.currentTime;
    if (sess.nextNoteTime < now - 0.1) {
      sess.nextNoteTime = now + 0.03;
    }

    let guard = 0;
    while (sess.nextNoteTime < now + lookaheadSec && guard < 32) {
      guard += 1;
      const stepIdx = sess.globalStep;
      const tracks = sess.compiled.tracks;
      for (let i = 0; i < tracks.length; i += 1) {
        const track = tracks[i];
        const localStep = stepIdx % track.totalSteps;
        const ev = track.byStep.get(localStep);
        if (ev) {
          playInstrumentNote(
            audioCtx,
            sess.trackGain,
            track.instrument,
            ev.note,
            sess.nextNoteTime,
            ev.durSteps * sess.compiled.stepSec,
            track.volume
          );
        }
      }
      sess.nextNoteTime += sess.compiled.stepSec;
      sess.globalStep += 1;
    }
  }

  function startPlayback(spec) {
    if (!spec) return;
    if (muted || musicMuted) return;
    if (typeof document !== 'undefined' && document.hidden) return;

    if (spec.type === 'file') {
      if (fileAudio && fileAudio._histKey === spec.key) {
        if (fileAudio.paused) {
          const p = fileAudio.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
        return;
      }

      stopPlayback(0.2);
      if (typeof window.Audio !== 'function') return;
      try {
        const el = new window.Audio(spec.src);
        el.loop = true;
        const baseVol = typeof spec.volume === 'number' ? spec.volume : 0.35;
        el._baseVolume = baseVol;
        el.volume = speechDucked ? baseVol * 0.22 : baseVol;
        el._histKey = spec.key;
        fileAudio = el;
        const p = el.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {});
        }
      } catch (_) {
        fileAudio = null;
      }
      return;
    }

    if (activeSession && activeSession.key === spec.key) {
      return;
    }

    const ctx = ensureContext(true);
    if (!ctx) return;
    const bus = ensureMusicBus(ctx);
    if (!bus) return;

    stopPlayback(0.25);

    const compiled = compileTheme(spec.theme);
    const trackGain = ctx.createGain();
    trackGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    trackGain.gain.linearRampToValueAtTime(1.0, ctx.currentTime + 0.45);
    trackGain.connect(bus);

    const sess = {
      key: spec.key,
      title: spec.title || (spec.theme && spec.theme.title) || 'Muzyka',
      trackGain: trackGain,
      compiled: compiled,
      globalStep: 0,
      nextNoteTime: ctx.currentTime + 0.05,
      timerId: null
    };

    activeSession = sess;
    scheduleSessionNotes(sess);
    sess.timerId = setInterval(() => {
      scheduleSessionNotes(sess);
    }, 50);
  }

  function bindGlobalListeners() {
    if (!unlockBound && typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      unlockBound = true;
      const onGesture = () => {
        Audio.unlock();
      };
      window.addEventListener('pointerdown', onGesture, { passive: true });
      window.addEventListener('keydown', onGesture, { passive: true });
    }

    if (!visibilityBound && typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
      visibilityBound = true;
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          stopPlayback(0.15);
        } else if (!muted && !musicMuted && desiredSpec) {
          startPlayback(desiredSpec);
        }
      });
    }
  }

  const Audio = {
    init: function () {
      this.syncFromStorage();
      bindGlobalListeners();
    },

    syncFromStorage: function () {
      muted = HistGame.Storage ? HistGame.Storage.isMuted() : false;
      musicMuted = HistGame.Storage ? HistGame.Storage.isMusicMuted() : false;
      if (muted || musicMuted) {
        stopPlayback(0.15);
      } else if (desiredSpec) {
        startPlayback(desiredSpec);
      }
    },

    unlock: function () {
      if (muted || musicMuted) return;
      const ctx = ensureContext(true);
      if (ctx && ctx.state === 'suspended') {
        try {
          const res = ctx.resume();
          if (res && typeof res.then === 'function') {
            res
              .then(() => {
                if (!muted && !musicMuted && desiredSpec) {
                  if (!activeSession && desiredSpec.type === 'synth') {
                    startPlayback(desiredSpec);
                  } else if (activeSession) {
                    scheduleSessionNotes(activeSession);
                  }
                }
              })
              .catch(() => {});
          }
        } catch (_) {
          // Ignore resume errors
        }
      }
      if (desiredSpec) {
        if (desiredSpec.type === 'file' && fileAudio && fileAudio.paused) {
          const p = fileAudio.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        } else if (desiredSpec.type === 'synth' && !activeSession) {
          startPlayback(desiredSpec);
        } else if (activeSession) {
          scheduleSessionNotes(activeSession);
        }
      }
    },

    isMuted: function () {
      return muted;
    },

    toggleMute: function () {
      muted = !muted;
      if (HistGame.Storage) {
        HistGame.Storage.setMuted(muted);
      }
      if (muted) {
        stopPlayback(0.15);
        if (HistGame.Speech && typeof HistGame.Speech.stop === 'function') {
          HistGame.Speech.stop();
        }
      } else {
        this.talk();
        if (!musicMuted && desiredSpec) {
          startPlayback(desiredSpec);
        }
      }
      return muted;
    },

    isMusicMuted: function () {
      return musicMuted;
    },

    toggleMusic: function () {
      if (muted) {
        muted = false;
        musicMuted = false;
        if (HistGame.Storage) {
          HistGame.Storage.setMuted(false);
          HistGame.Storage.setMusicMuted(false);
        }
        if (desiredSpec) {
          startPlayback(desiredSpec);
        }
        return false;
      }

      musicMuted = !musicMuted;
      if (HistGame.Storage) {
        HistGame.Storage.setMusicMuted(musicMuted);
      }
      if (musicMuted) {
        stopPlayback(0.25);
      } else if (desiredSpec) {
        startPlayback(desiredSpec);
      }
      return musicMuted;
    },

    isMusicActive: function () {
      return Boolean(!muted && !musicMuted && (activeSession || (fileAudio && !fileAudio.paused)));
    },

    getCurrentTrackTitle: function () {
      if (desiredSpec && desiredSpec.title) return desiredSpec.title;
      return '';
    },

    playMusic: function (spec) {
      if (!spec) return;
      desiredSpec = spec;
      if (muted || musicMuted) return;
      if (typeof document !== 'undefined' && document.hidden) return;
      startPlayback(spec);
    },

    playMenuMusic: function () {
      if (!HistGame.Music) return;
      const spec = HistGame.Music.resolveThemeSpec('menu', 'menu');
      if (spec) {
        this.playMusic(spec);
      }
    },

    playLevelMusic: function (level) {
      if (!HistGame.Music) return;
      const spec = HistGame.Music.resolveForLevel(level);
      if (spec) {
        this.playMusic(spec);
      }
    },

    stopMusic: function (fadeSec) {
      desiredSpec = null;
      stopPlayback(fadeSec);
    },

    duckMusic: function (factor, durationSec) {
      if (!audioCtx || !musicMasterGain || audioCtx.state !== 'running') return;
      if (muted || musicMuted) return;
      const now = audioCtx.currentTime;
      const target = Math.max(0.05, Math.min(1.0, factor || 0.22));
      const hold = Math.max(0.25, durationSec || 1.2);
      try {
        const gainParam = musicMasterGain.gain;
        const currentGain = Math.max(0.05, typeof gainParam.value === 'number' ? gainParam.value : 1);
        if (typeof gainParam.cancelAndHoldAtTime === 'function') {
          gainParam.cancelAndHoldAtTime(now);
        } else {
          gainParam.cancelScheduledValues(now);
          gainParam.setValueAtTime(currentGain, now);
        }
        gainParam.linearRampToValueAtTime(target, now + 0.08);
        gainParam.linearRampToValueAtTime(target, now + Math.max(0.12, hold - 0.35));
        gainParam.linearRampToValueAtTime(1.0, now + hold);
      } catch (_) {
        // Ignore gain automation errors
      }
    },

    setSpeechDuck: function (active) {
      speechDucked = Boolean(active);
      if (fileAudio) {
        const baseVol = typeof fileAudio._baseVolume === 'number' ? fileAudio._baseVolume : 0.35;
        fileAudio.volume = speechDucked ? baseVol * 0.22 : baseVol;
      }
      if (!audioCtx || !speechDuckGain) return;
      const now = audioCtx.currentTime;
      const target = speechDucked ? 0.22 : 1.0;
      const fade = speechDucked ? 0.18 : 0.35;
      try {
        const gainParam = speechDuckGain.gain;
        const currentGain = Math.max(0.05, typeof gainParam.value === 'number' ? gainParam.value : 1);
        if (typeof gainParam.cancelAndHoldAtTime === 'function') {
          gainParam.cancelAndHoldAtTime(now);
        } else {
          gainParam.cancelScheduledValues(now);
          gainParam.setValueAtTime(currentGain, now);
        }
        gainParam.linearRampToValueAtTime(target, now + fade);
      } catch (_) {
        // Ignore gain automation errors
      }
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
      this.duckMusic(0.22, 1.3);
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        playTone(n, idx === 3 ? 0.35 : 0.12, 'triangle', 0.085, idx * 0.11);
      });
    },

    chop: function () {
      const ctx = ensureContext(false);
      if (!ctx) return;
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(175, now);
      osc.frequency.exponentialRampToValueAtTime(68, now + 0.1);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.11, now + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.14);

      const src = ctx.createBufferSource();
      src.buffer = getNoiseBuffer(ctx);
      const filt = ctx.createBiquadFilter();
      filt.type = 'bandpass';
      filt.frequency.setValueAtTime(950, now);
      filt.Q.setValueAtTime(1.1, now);
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.0001, now);
      ng.gain.linearRampToValueAtTime(0.075, now + 0.006);
      ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
      src.connect(filt);
      filt.connect(ng);
      ng.connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.11);
    },

    ouch: function () {
      const ctx = ensureContext(false);
      if (!ctx) return;
      const now = ctx.currentTime;

      const thud = ctx.createOscillator();
      const tg = ctx.createGain();
      thud.type = 'triangle';
      thud.frequency.setValueAtTime(125, now);
      thud.frequency.exponentialRampToValueAtTime(55, now + 0.09);
      tg.gain.setValueAtTime(0.0001, now);
      tg.gain.linearRampToValueAtTime(0.1, now + 0.006);
      tg.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
      thud.connect(tg);
      tg.connect(ctx.destination);
      thud.start(now);
      thud.stop(now + 0.12);

      const boing = ctx.createOscillator();
      const bg = ctx.createGain();
      boing.type = 'sawtooth';
      boing.frequency.setValueAtTime(220, now + 0.04);
      boing.frequency.exponentialRampToValueAtTime(115, now + 0.24);
      bg.gain.setValueAtTime(0.0001, now + 0.04);
      bg.gain.linearRampToValueAtTime(0.05, now + 0.06);
      bg.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
      boing.connect(bg);
      bg.connect(ctx.destination);
      boing.start(now + 0.04);
      boing.stop(now + 0.27);
    },

    rustle: function () {
      const ctx = ensureContext(false);
      if (!ctx) return;
      const now = ctx.currentTime;

      const src = ctx.createBufferSource();
      src.buffer = getNoiseBuffer(ctx);
      const filt = ctx.createBiquadFilter();
      filt.type = 'bandpass';
      filt.frequency.setValueAtTime(2400, now);
      filt.Q.setValueAtTime(0.8, now);
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.0001, now);
      ng.gain.linearRampToValueAtTime(0.05, now + 0.02);
      ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
      src.connect(filt);
      filt.connect(ng);
      ng.connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.18);

      playTone(698.46, 0.08, 'triangle', 0.045, 0.04);
    },

    splash: function () {
      const ctx = ensureContext(false);
      if (!ctx) return;
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.13);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.075, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.18);

      const src = ctx.createBufferSource();
      src.buffer = getNoiseBuffer(ctx);
      const filt = ctx.createBiquadFilter();
      filt.type = 'bandpass';
      filt.frequency.setValueAtTime(1600, now);
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.0001, now);
      ng.gain.linearRampToValueAtTime(0.04, now + 0.015);
      ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
      src.connect(filt);
      filt.connect(ng);
      ng.connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.16);
    },

    knock: function () {
      playTone(195, 0.06, 'triangle', 0.085, 0);
      playTone(215, 0.06, 'triangle', 0.08, 0.14);
    },

    fire: function (lit) {
      const ctx = ensureContext(false);
      if (!ctx) return;
      const now = ctx.currentTime;
      const isLit = Boolean(lit);

      const src = ctx.createBufferSource();
      src.buffer = getNoiseBuffer(ctx);
      const filt = ctx.createBiquadFilter();
      filt.type = isLit ? 'bandpass' : 'lowpass';
      filt.frequency.setValueAtTime(isLit ? 1200 : 1800, now);
      filt.frequency.exponentialRampToValueAtTime(isLit ? 2600 : 420, now + 0.22);
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.0001, now);
      ng.gain.linearRampToValueAtTime(0.06, now + 0.02);
      ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
      src.connect(filt);
      filt.connect(ng);
      ng.connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.26);

      if (isLit) {
        playTone(440, 0.08, 'triangle', 0.05, 0.02);
        playTone(587.33, 0.11, 'triangle', 0.055, 0.09);
      } else {
        playTone(290, 0.12, 'triangle', 0.04, 0.02);
      }
    },

    arcadeMove: function () {
      playTone(330, 0.035, 'triangle', 0.04, 0);
    },

    arcadeCombo: function (streak) {
      const base = Math.min(820, 480 + Math.max(0, (streak || 1) - 1) * 28);
      playTone(base, 0.08, 'triangle', 0.075, 0);
      playTone(base * 1.25, 0.12, 'triangle', 0.08, 0.065);
    },

    arcadePowerup: function () {
      playTone(587.33, 0.07, 'triangle', 0.07, 0);
      playTone(783.99, 0.08, 'triangle', 0.075, 0.06);
      playTone(1046.5, 0.14, 'triangle', 0.08, 0.12);
    }
  };

  HistGame.Audio = Audio;
})();
