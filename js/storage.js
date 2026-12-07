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

  function defaultArcadeProgress() {
    return {
      bestScore: 0,
      bestMedal: '',
      bestStreak: 0,
      totalPoints: 0,
      sessionsPlayed: 0,
      seenCounter: 0,
      cards: {}
    };
  }

  function normalizeArcadeProgress(raw) {
    const base = defaultArcadeProgress();
    if (!raw || typeof raw !== 'object') return base;
    base.bestScore = Math.max(0, Number(raw.bestScore) || 0);
    base.bestMedal =
      raw.bestMedal === 'gold' || raw.bestMedal === 'silver' || raw.bestMedal === 'bronze'
        ? raw.bestMedal
        : '';
    base.bestStreak = Math.max(0, Number(raw.bestStreak) || 0);
    base.totalPoints = Math.max(0, Number(raw.totalPoints) || 0, base.bestScore);
    base.sessionsPlayed = Math.max(0, Number(raw.sessionsPlayed) || 0);
    base.seenCounter = Math.max(0, Number(raw.seenCounter) || 0);
    if (raw.cards && typeof raw.cards === 'object') {
      Object.keys(raw.cards).forEach((cardId) => {
        const c = raw.cards[cardId];
        if (c && typeof c === 'object') {
          base.cards[cardId] = {
            level: Math.max(0, Math.min(4, Number(c.level) || 0)),
            correct: Math.max(0, Number(c.correct) || 0),
            wrong: Math.max(0, Number(c.wrong) || 0),
            streak: Math.max(0, Number(c.streak) || 0),
            lastSeen: Math.max(0, Number(c.lastSeen) || 0)
          };
        }
      });
    }
    return base;
  }

  const MEDAL_RANK = {
    '': 0,
    bronze: 1,
    silver: 2,
    gold: 3
  };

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
          inProgress: null,
          arcade: defaultArcadeProgress()
        };
      } else {
        state.levels[levelId].arcade = normalizeArcadeProgress(state.levels[levelId].arcade);
      }
      return state.levels[levelId];
    },

    getArcadeProgress: function (levelId) {
      const entry = this.getLevelProgress(levelId);
      entry.arcade = normalizeArcadeProgress(entry.arcade);
      return entry.arcade;
    },

    saveArcadeCardResult: function (levelId, cardId, isCorrect) {
      const arcade = this.getArcadeProgress(levelId);
      arcade.seenCounter = (arcade.seenCounter || 0) + 1;
      const existing = arcade.cards[cardId] || {
        level: 0,
        correct: 0,
        wrong: 0,
        streak: 0,
        lastSeen: 0
      };
      if (isCorrect) {
        existing.correct += 1;
        existing.streak += 1;
        existing.level = Math.min(4, existing.level + 1);
      } else {
        existing.wrong += 1;
        existing.streak = 0;
        existing.level = 0;
      }
      existing.lastSeen = arcade.seenCounter;
      arcade.cards[cardId] = existing;
      this.save();
      return cloneState(existing);
    },

    saveArcadeSession: function (levelId, summary) {
      const arcade = this.getArcadeProgress(levelId);
      const info = summary || {};
      arcade.sessionsPlayed = (arcade.sessionsPlayed || 0) + 1;
      if (info.mode === 'challenge' || info.isChallenge) {
        arcade.bestScore = Math.max(arcade.bestScore || 0, Math.max(0, Number(info.score) || 0));
        arcade.bestStreak = Math.max(arcade.bestStreak || 0, Math.max(0, Number(info.bestStreak) || 0));
        const nextMedal =
          info.medal === 'gold' || info.medal === 'silver' || info.medal === 'bronze' ? info.medal : '';
        if ((MEDAL_RANK[nextMedal] || 0) > (MEDAL_RANK[arcade.bestMedal] || 0)) {
          arcade.bestMedal = nextMedal;
        }
      }
      this.save();
      return arcade;
    },

    addArcadePoints: function (levelId, points) {
      const arcade = this.getArcadeProgress(levelId);
      const pts = Math.max(0, Math.round(Number(points) || 0));
      arcade.totalPoints = Math.max(0, Number(arcade.totalPoints) || 0) + pts;
      this.save();
      return arcade.totalPoints;
    },

    getTotalArcadePoints: function () {
      const state = this.load();
      const levels = state.levels || {};
      let sum = 0;
      Object.keys(levels).forEach((lvlId) => {
        const entry = levels[lvlId];
        if (entry && entry.arcade) {
          const norm = normalizeArcadeProgress(entry.arcade);
          sum += norm.totalPoints || 0;
        }
      });
      return sum;
    },

    resetArcadeProgress: function (levelId) {
      const entry = this.getLevelProgress(levelId);
      entry.arcade = defaultArcadeProgress();
      this.save();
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
