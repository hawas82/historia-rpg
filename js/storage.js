(function () {
  'use strict';

  const HistGame = window.HistGame;
  const STORAGE_KEY = 'kroniki_polski_rpg_v1';

  let memoryFallback = null;

  function defaultState() {
    return {
      heroGender: 'boy',
      muted: false,
      musicMuted: false,
      voiceEnabled: true,
      voiceMaleName: '',
      voiceFemaleName: '',
      heroSkins: { boy: null, girl: null },
      levels: {}
    };
  }

  function cloneState(data) {
    try {
      return JSON.parse(JSON.stringify(data));
    } catch (_) {
      return defaultState();
    }
  }

  const Storage = {
    _state: null,

    load: function () {
      if (this._state) return this._state;
      let loaded = null;
      try {
        const raw = window.localStorage ? window.localStorage.getItem(STORAGE_KEY) : null;
        if (raw) {
          loaded = JSON.parse(raw);
        }
      } catch (_) {
        loaded = memoryFallback;
      }

      const base = defaultState();
      if (loaded && typeof loaded === 'object') {
        base.heroGender = loaded.heroGender === 'girl' ? 'girl' : 'boy';
        base.muted = Boolean(loaded.muted);
        base.musicMuted = Boolean(loaded.musicMuted);
        base.voiceEnabled = typeof loaded.voiceEnabled === 'boolean' ? loaded.voiceEnabled : true;
        base.voiceMaleName = typeof loaded.voiceMaleName === 'string' ? loaded.voiceMaleName : '';
        base.voiceFemaleName = typeof loaded.voiceFemaleName === 'string' ? loaded.voiceFemaleName : '';
        if (loaded.heroSkins && typeof loaded.heroSkins === 'object') {
          base.heroSkins = {
            boy: loaded.heroSkins.boy && typeof loaded.heroSkins.boy === 'object' ? cloneState(loaded.heroSkins.boy) : null,
            girl: loaded.heroSkins.girl && typeof loaded.heroSkins.girl === 'object' ? cloneState(loaded.heroSkins.girl) : null
          };
        }
        base.levels = loaded.levels && typeof loaded.levels === 'object' ? loaded.levels : {};
      }
      this._state = base;
      return this._state;
    },

    save: function () {
      const state = this.load();
      memoryFallback = cloneState(state);
      try {
        if (window.localStorage) {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        }
      } catch (_) {
        // Bezpieczny fallback w pamięci, np. w trybie prywatnym lub przy blokadzie file://
      }
    },

    getHeroGender: function () {
      return this.load().heroGender;
    },

    setHeroGender: function (gender) {
      this.load().heroGender = gender === 'girl' ? 'girl' : 'boy';
      this.save();
    },

    getHeroSkin: function (gender) {
      const state = this.load();
      if (!state.heroSkins || typeof state.heroSkins !== 'object') {
        return null;
      }
      const key = gender === 'girl' ? 'girl' : 'boy';
      const skin = state.heroSkins[key];
      return skin && typeof skin === 'object' ? cloneState(skin) : null;
    },

    setHeroSkin: function (gender, skin) {
      const state = this.load();
      if (!state.heroSkins || typeof state.heroSkins !== 'object') {
        state.heroSkins = { boy: null, girl: null };
      }
      const key = gender === 'girl' ? 'girl' : 'boy';
      state.heroSkins[key] = skin && typeof skin === 'object' ? cloneState(skin) : null;
      this.save();
    },

    resetHeroSkin: function (gender) {
      this.setHeroSkin(gender, null);
    },

    isMuted: function () {
      return Boolean(this.load().muted);
    },

    setMuted: function (muted) {
      this.load().muted = Boolean(muted);
      this.save();
    },

    isMusicMuted: function () {
      return Boolean(this.load().musicMuted);
    },

    setMusicMuted: function (muted) {
      this.load().musicMuted = Boolean(muted);
      this.save();
    },

    isVoiceEnabled: function () {
      const v = this.load().voiceEnabled;
      return typeof v === 'boolean' ? v : true;
    },

    setVoiceEnabled: function (enabled) {
      this.load().voiceEnabled = Boolean(enabled);
      this.save();
    },

    getPreferredVoice: function (gender) {
      const state = this.load();
      return gender === 'female' ? state.voiceFemaleName || '' : state.voiceMaleName || '';
    },

    setPreferredVoice: function (gender, voiceName) {
      const state = this.load();
      const val = typeof voiceName === 'string' ? voiceName : '';
      if (gender === 'female') {
        state.voiceFemaleName = val;
      } else {
        state.voiceMaleName = val;
      }
      this.save();
    },

    getLevelProgress: function (levelId) {
      const state = this.load();
      if (!state.levels[levelId]) {
        state.levels[levelId] = {
          completed: false,
          bestStars: 0,
          bestScore: 0,
          maxScore: 0,
          unlockedChronicleIds: [],
          inProgress: null
        };
      }
      return state.levels[levelId];
    },

    saveInProgress: function (levelId, snapshot) {
      const entry = this.getLevelProgress(levelId);
      entry.inProgress = cloneState(snapshot);
      this.save();
    },

    clearInProgress: function (levelId) {
      const entry = this.getLevelProgress(levelId);
      entry.inProgress = null;
      this.save();
    },

    completeLevel: function (levelId, stars, score, maxScore, chronicleIds) {
      const entry = this.getLevelProgress(levelId);
      entry.completed = true;
      entry.bestStars = Math.max(entry.bestStars || 0, stars || 0);
      entry.bestScore = Math.max(entry.bestScore || 0, score || 0);
      entry.maxScore = Math.max(entry.maxScore || 0, maxScore || 0);
      const merged = new Set([...(entry.unlockedChronicleIds || []), ...(chronicleIds || [])]);
      entry.unlockedChronicleIds = Array.from(merged);
      entry.inProgress = null;
      this.save();
    },

    resetAll: function () {
      this._state = defaultState();
      memoryFallback = cloneState(this._state);
      try {
        if (window.localStorage) {
          window.localStorage.removeItem(STORAGE_KEY);
        }
      } catch (_) {
        // Ignore storage errors
      }
    }
  };

  HistGame.Storage = Storage;
})();
