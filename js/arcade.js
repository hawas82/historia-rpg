(function () {
  'use strict';

  const HistGame = window.HistGame;

  HistGame.ArcadeGames = HistGame.ArcadeGames || {};
  HistGame.registerArcadeGame = function (def) {
    if (!def || !def.id) return def;
    HistGame.ArcadeGames[def.id] = def;
    return def;
  };

  const FALLING_GAME_META = {
    id: 'falling',
    order: 1,
    icon: '🧱',
    name: 'Spadające Kroniki',
    shortDesc: 'Kieruj spadający klocek do właściwej bramy',
    controlsHint:
      'Sterowanie: ◀ ▶ lub A/D (albo kliknij/dotknij stronę), ↓ / Spacja przyspiesza opadanie. Błędne hasła wracają częściej!'
  };

  function getRegisteredGames() {
    const extras = Object.values(HistGame.ArcadeGames || {});
    return [FALLING_GAME_META].concat(extras).sort((a, b) => (a.order || 99) - (b.order || 99));
  }

  const PRACTICE_TOTAL_BLOCKS = 15;
  const MAX_CHALLENGE_LIVES = 3;

  const MEDAL_LABELS = {
    gold: { icon: '🥇', name: 'Złoty medal' },
    silver: { icon: '🥈', name: 'Srebrny medal' },
    bronze: { icon: '🥉', name: 'Brązowy medal' },
    '': { icon: '🏆', name: 'Ukończona runda' }
  };

  const CATEGORY_META = {
    date: { icon: '📅', label: 'DATA' },
    person: { icon: '👤', label: 'POSTAĆ' },
    term: { icon: '📜', label: 'POJĘCIE' }
  };

  const THEME_PALETTES = {
    gniezno: {
      skyTop: '#243c64',
      skyBot: '#5c82ad',
      groundTop: '#3e6e35',
      groundBot: '#294823',
      accent: '#e0b341',
      trim: '#8d5b34',
      starAlpha: 0.25
    },
    sejm: {
      skyTop: '#2d1c16',
      skyBot: '#5e3c28',
      groundTop: '#6e2324',
      groundBot: '#441314',
      accent: '#f2c94c',
      trim: '#a47544',
      starAlpha: 0.1
    },
    wisla: {
      skyTop: '#2e6396',
      skyBot: '#8cbce0',
      groundTop: '#568c3d',
      groundBot: '#2a6296',
      accent: '#f0c44d',
      trim: '#8f5d32',
      starAlpha: 0.08
    },
    krakow: {
      skyTop: '#482829',
      skyBot: '#945340',
      groundTop: '#6f655c',
      groundBot: '#4a433c',
      accent: '#f2c94c',
      trim: '#a63333',
      starAlpha: 0.2
    },
    wawel: {
      skyTop: '#101836',
      skyBot: '#293e72',
      groundTop: '#554738',
      groundBot: '#352a20',
      accent: '#f6d25a',
      trim: '#9d7c4c',
      starAlpha: 0.85
    },
    lublin: {
      skyTop: '#2d1e48',
      skyBot: '#73446c',
      groundTop: '#4f5d39',
      groundBot: '#313b24',
      accent: '#f2c94c',
      trim: '#9e2a2b',
      starAlpha: 0.55
    },
    swiatynie: {
      skyTop: '#2c3d59',
      skyBot: '#ba814f',
      groundTop: '#546841',
      groundBot: '#344127',
      accent: '#ffd86b',
      trim: '#7d5232',
      starAlpha: 0.32
    },
    wola: {
      skyTop: '#2b4f78',
      skyBot: '#85aed4',
      groundTop: '#59823d',
      groundBot: '#3a5727',
      accent: '#f2c94c',
      trim: '#a12e2f',
      starAlpha: 0.12
    }
  };

  function stripRichMarkup(text) {
    return String(text == null ? '' : text)
      .replace(/\{([^{}|]+)\|([^{}|]+)\}/g, '$1')
      .replace(/\*\*(.+?)\*\*/g, '$1')
      .trim();
  }

  function getDeck(level) {
    if (!level) return [];
    if (level.arcade && Array.isArray(level.arcade.cards) && level.arcade.cards.length > 0) {
      return level.arcade.cards.map((c, idx) => ({
        id: c.id || 'c_' + idx,
        cue: String(c.cue || ''),
        answer: String(c.answer || ''),
        category: c.category === 'date' || c.category === 'person' ? c.category : 'term',
        reversible: c.reversible !== false
      }));
    }

    // Bezpieczny fallback budujący talię z wpisów Kroniki wiedzy
    const seenCue = new Set();
    const seenAns = new Set();
    const out = [];
    (level.chronicle || []).forEach((entry, idx) => {
      const cue = stripRichMarkup(entry.title || entry.year || 'Fakt ' + (idx + 1));
      const answer = stripRichMarkup(entry.shortRecap || entry.text || '');
      if (!cue || !answer || seenCue.has(cue) || seenAns.has(answer)) return;
      seenCue.add(cue);
      seenAns.add(answer);
      out.push({
        id: entry.id || 'chr_' + idx,
        cue: cue,
        answer: answer.length > 96 ? answer.slice(0, 93) + '...' : answer,
        category: /\d{3,4}/.test(entry.year || '') ? 'date' : 'term',
        reversible: true
      });
    });
    return out;
  }

  function getMasterySummary(level) {
    const deck = getDeck(level);
    const totalCount = deck.length;
    if (!level || !HistGame.Storage || typeof HistGame.Storage.getArcadeProgress !== 'function') {
      return {
        masteredCount: 0,
        seenCount: 0,
        totalCount: totalCount,
        bestScore: 0,
        bestMedal: '',
        bestStreak: 0,
        totalPoints: 0,
        sessionsPlayed: 0
      };
    }

    const arcade = HistGame.Storage.getArcadeProgress(level.id);
    const cardsMap = arcade.cards || {};
    let masteredCount = 0;
    let seenCount = 0;

    deck.forEach((c) => {
      const st = cardsMap[c.id];
      if (!st) return;
      if ((st.correct || 0) > 0 || (st.wrong || 0) > 0) {
        seenCount += 1;
      }
      if ((st.level || 0) >= 2) {
        masteredCount += 1;
      }
    });

    return {
      masteredCount: masteredCount,
      seenCount: seenCount,
      totalCount: totalCount,
      bestScore: arcade.bestScore || 0,
      bestMedal: arcade.bestMedal || '',
      bestStreak: arcade.bestStreak || 0,
      totalPoints: arcade.totalPoints || 0,
      sessionsPlayed: arcade.sessionsPlayed || 0
    };
  }

  /* ==============================================================
     ALGORYTM ADAPTACYJNEGO POWTARZANIA (SPACED REPETITION)
     ============================================================== */
  function computeCardWeight(cardState) {
    if (!cardState) return 8;
    const lvl = Math.max(0, Number(cardState.level) || 0);
    const wrong = Math.max(0, Number(cardState.wrong) || 0);
    const correct = Math.max(0, Number(cardState.correct) || 0);

    let weight = 8;
    if (lvl === 0 && wrong > 0) {
      weight = 14 + Math.min(wrong, 4) * 1.5;
    } else if (lvl === 0) {
      weight = 8;
    } else if (lvl === 1) {
      weight = 5;
    } else if (lvl === 2) {
      weight = 2.5;
    } else if (lvl === 3) {
      weight = 1.2;
    } else {
      weight = 0.65;
    }

    if (wrong > correct) {
      weight += 1.5;
    }
    return weight;
  }

  function pickNextCard(deck, cardsMap, retryQueue, turnIndex, recentIds, rng) {
    const rand = typeof rng === 'function' ? rng : Math.random;
    if (!Array.isArray(deck) || deck.length === 0) {
      return { card: null, isRetry: false };
    }

    const recent = Array.isArray(recentIds) ? recentIds : [];
    const lastId = recent.length > 0 ? recent[recent.length - 1] : null;
    const secondLastId = recent.length > 1 ? recent[recent.length - 2] : null;
    const canAvoidLast = deck.length > 1;

    if (Array.isArray(retryQueue) && retryQueue.length > 0) {
      for (let i = 0; i < retryQueue.length; i += 1) {
        const entry = retryQueue[i];
        if (!entry) continue;
        if (entry.dueAtTurn <= turnIndex && (!canAvoidLast || entry.cardId !== lastId)) {
          const found = deck.find((c) => c.id === entry.cardId);
          if (found) {
            retryQueue.splice(i, 1);
            return { card: found, isRetry: true };
          }
          retryQueue.splice(i, 1);
          i -= 1;
        }
      }
    }

    const candidates = canAvoidLast ? deck.filter((c) => c.id !== lastId) : deck.slice();
    const map = cardsMap || {};
    let totalWeight = 0;
    const weights = candidates.map((c) => {
      let w = computeCardWeight(map[c.id]);
      if (secondLastId && c.id === secondLastId) {
        w *= 0.25;
      }
      w = Math.max(0.05, w);
      totalWeight += w;
      return w;
    });

    let roll = rand() * totalWeight;
    for (let i = 0; i < candidates.length; i += 1) {
      roll -= weights[i];
      if (roll <= 0) {
        return { card: candidates[i], isRetry: false };
      }
    }
    return { card: candidates[candidates.length - 1], isRetry: false };
  }

  function shouldReverseCard(card, cardState, isRetry, turnIndex, rng) {
    if (!card || isRetry || card.reversible === false) return false;
    if (!cardState) return false;
    const rand = typeof rng === 'function' ? rng : Math.random;
    const lvl = Number(cardState.level) || 0;

    if (lvl >= 3) return rand() < 0.55;
    if (lvl >= 2) return rand() < 0.4;
    if ((turnIndex || 0) >= 5 && lvl >= 1) return rand() < 0.25;
    return false;
  }

  function pickDistractor(deck, targetCard, isReverse, rng) {
    const rand = typeof rng === 'function' ? rng : Math.random;
    if (!Array.isArray(deck) || !targetCard) return null;

    const correctText = isReverse ? targetCard.cue : targetCard.answer;
    const valid = deck.filter((c) => {
      if (!c || c.id === targetCard.id) return false;
      const text = isReverse ? c.cue : c.answer;
      return text !== correctText;
    });

    if (valid.length === 0) return null;
    const sameCat = valid.filter((c) => c.category === targetCard.category);
    const pool = sameCat.length > 0 ? sameCat : valid;
    const idx = Math.min(pool.length - 1, Math.floor(rand() * pool.length));
    return pool[idx];
  }

  function shuffleLocal(arr, rng) {
    const rand = typeof rng === 'function' ? rng : Math.random;
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function parseCardYear(card) {
    if (!card || card.category !== 'date') return null;
    const m = String(card.cue || '').match(/\b(\d{3,4})\b/);
    return m ? Number(m[1]) : null;
  }

  function getDatedCards(deck) {
    const usedYears = new Set();
    const out = [];
    (deck || []).forEach((c) => {
      const y = parseCardYear(c);
      if (y === null || usedYears.has(y)) return;
      usedYears.add(y);
      out.push(Object.assign({}, c, { year: y }));
    });
    return out;
  }

  function pickMultipleDistractors(deck, targetCard, isReverse, count, rng) {
    const rand = typeof rng === 'function' ? rng : Math.random;
    const needed = Math.max(1, Number(count) || 1);
    if (!Array.isArray(deck) || !targetCard) return [];

    const correctText = isReverse ? targetCard.cue : targetCard.answer;
    const valid = deck.filter((c) => {
      if (!c || c.id === targetCard.id) return false;
      const text = isReverse ? c.cue : c.answer;
      return text !== correctText;
    });

    const sameCat = shuffleLocal(
      valid.filter((c) => c.category === targetCard.category),
      rand
    );
    const otherCat = shuffleLocal(
      valid.filter((c) => c.category !== targetCard.category),
      rand
    );

    const seenTexts = new Set([correctText]);
    const picked = [];
    sameCat.concat(otherCat).forEach((c) => {
      if (picked.length >= needed) return;
      const txt = isReverse ? c.cue : c.answer;
      if (!seenTexts.has(txt)) {
        seenTexts.add(txt);
        picked.push(c);
      }
    });
    return picked;
  }

  function computeMedal(score, correctCount, wrongCount) {
    const total = (correctCount || 0) + (wrongCount || 0);
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    if (score >= 2800 && correctCount >= 14 && accuracy >= 80) return 'gold';
    if (score >= 1400 && correctCount >= 9) return 'silver';
    if (score >= 500 || correctCount >= 5) return 'bronze';
    return '';
  }

  /* ==============================================================
     KONTROLER GIER ZRĘCZNOŚCIOWYCH (HOST + SPADAJĄCE KRONIKI)
     ============================================================== */
  const Arcade = {
    _initialized: false,
    _callbacks: {},
    _isOpen: false,
    _state: 'idle', // 'idle' | 'intro' | 'playing' | 'correction' | 'paused' | 'summary'
    _mode: 'challenge', // 'challenge' | 'practice'
    _selectedGameId: 'falling',
    _activePlugin: null,
    _pluginWaitingAdvance: false,
    _roundResolved: false,
    _hostApi: null,
    _level: null,
    _deck: [],
    _theme: 'gniezno',

    _rafId: null,
    _lastTs: 0,
    _elapsed: 0,

    _lives: MAX_CHALLENGE_LIVES,
    _score: 0,
    _streak: 0,
    _bestStreak: 0,
    _correctCount: 0,
    _wrongCount: 0,
    _turnIndex: 0,
    _slowBlocksLeft: 0,
    _retryQueue: [],
    _recentIds: [],
    _sessionMissedMap: {},

    _activeBlock: null,
    _spawnCooldown: 0,
    _correctionTimer: 0,
    _gateFlashTimer: 0,
    _heroJumpTimer: 0,
    _heroHurtTimer: 0,
    _screenShakeTimer: 0,
    _particles: [],
    _popups: [],

    _canvas: null,
    _ctx: null,
    _stars: [],

    _internals: {
      computeCardWeight: computeCardWeight,
      pickNextCard: pickNextCard,
      shouldReverseCard: shouldReverseCard,
      pickDistractor: pickDistractor,
      pickMultipleDistractors: pickMultipleDistractors,
      parseCardYear: parseCardYear,
      getDatedCards: getDatedCards,
      getRegisteredGames: getRegisteredGames,
      computeMedal: computeMedal,
      getDeck: getDeck
    },

    getMasterySummary: getMasterySummary,
    getRegisteredGames: getRegisteredGames,

    isOpen: function () {
      return this._isOpen;
    },

    init: function (callbacks) {
      this._callbacks = callbacks || {};
      if (this._initialized) return;
      this._initialized = true;

      if (typeof document === 'undefined') return;
      this._canvas = document.getElementById('arcade-canvas');
      this._ctx = this._canvas ? this._canvas.getContext('2d') : null;

      this._stars = [];
      for (let i = 0; i < 42; i += 1) {
        this._stars.push({
          x: (i * 73 + 19) % 1000 / 1000,
          y: (i * 41 + 7) % 580 / 1000,
          size: i % 3 === 0 ? 3 : 2,
          phase: i * 0.7
        });
      }

      this._bindEvents();
    },

    _bindEvents: function () {
      const bindClick = (id, fn) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('click', fn);
      };

      bindClick('btn-arcade-menu', () => this.close());
      bindClick('btn-arcade-intro-back', () => this.close());
      bindClick('btn-arcade-pause-menu', () => this.close());
      bindClick('btn-arcade-summary-menu', () => this.close());

      bindClick('btn-mode-challenge', () => this.startSession('challenge'));
      bindClick('btn-mode-practice', () => this.startSession('practice'));

      bindClick('btn-arcade-pause', () => {
        if (this._state === 'playing') {
          this.pause();
        } else if (this._state === 'paused') {
          this.resume();
        }
      });

      bindClick('btn-arcade-resume', () => this.resume());
      bindClick('btn-arcade-finish-now', () => this._finishSession());

      bindClick('btn-arcade-replay', () => this.startSession(this._mode));
      bindClick('btn-arcade-change-mode', () => this._showIntro());

      bindClick('btn-arcade-reset-mastery', () => {
        if (!this._level) return;
        if (window.confirm('Czy na pewno chcesz wyzerować opanowanie haseł i rekord dla tej lekcji?')) {
          HistGame.Storage.resetArcadeProgress(this._level.id);
          this._renderIntro();
          if (HistGame.UI && typeof HistGame.UI.renderMenu === 'function') {
            HistGame.UI.renderMenu();
          }
        }
      });

      bindClick('btn-arcade-correction-next', () => {
        if (this._state === 'correction') {
          this._finishCorrection();
        }
      });

      const steerOrDrop = (side) => {
        if (this._state !== 'playing' || !this._activeBlock) return;
        if (this._activeBlock.lane !== side) {
          this._setLane(side);
        } else {
          this._triggerFastDrop();
        }
      };

      bindClick('arcade-lane-left', () => steerOrDrop('left'));
      bindClick('arcade-lane-right', () => steerOrDrop('right'));
      bindClick('arcade-gate-left', () => steerOrDrop('left'));
      bindClick('arcade-gate-right', () => steerOrDrop('right'));

      bindClick('btn-arcade-left', () => {
        if (this._state === 'playing' && this._activeBlock) {
          this._setLane('left');
        }
      });
      bindClick('btn-arcade-right', () => {
        if (this._state === 'playing' && this._activeBlock) {
          this._setLane('right');
        }
      });
      bindClick('btn-arcade-drop', () => {
        if (this._state === 'playing' && this._activeBlock) {
          this._triggerFastDrop();
        }
      });

      window.addEventListener('keydown', (e) => {
        if (!this._isOpen) return;
        if (HistGame.UI && (
          (HistGame.UI.isSkinEditorOpen && HistGame.UI.isSkinEditorOpen()) ||
          (HistGame.UI.isVoiceSettingsOpen && HistGame.UI.isVoiceSettingsOpen())
        )) {
          return;
        }

        const code = e.code;

        if (code === 'KeyN') {
          e.preventDefault();
          HistGame.Audio.toggleMusic();
          if (HistGame.UI) HistGame.UI.syncAudioButtons();
          return;
        }

        if (code === 'Escape') {
          e.preventDefault();
          if (this._state === 'playing') {
            this.pause();
          } else if (this._state === 'paused') {
            this.resume();
          } else if (this._state === 'correction') {
            this._finishCorrection();
          } else {
            this.close();
          }
          return;
        }

        if (code === 'KeyP') {
          if (this._state === 'playing') {
            e.preventDefault();
            this.pause();
          } else if (this._state === 'paused') {
            e.preventDefault();
            this.resume();
          }
          return;
        }

        if (this._state === 'correction') {
          if (code === 'Space' || code === 'Enter') {
            e.preventDefault();
            this._finishCorrection();
          }
          return;
        }

        if (this._state !== 'playing') return;

        if (this._activePlugin) {
          if (!this._pluginWaitingAdvance && typeof this._activePlugin.onKeyDown === 'function') {
            this._activePlugin.onKeyDown(e, this._hostApi);
          }
          return;
        }

        if (!this._activeBlock) return;

        if (code === 'ArrowLeft' || code === 'KeyA') {
          e.preventDefault();
          this._setLane('left');
        } else if (code === 'ArrowRight' || code === 'KeyD') {
          e.preventDefault();
          this._setLane('right');
        } else if (code === 'ArrowDown' || code === 'KeyS' || code === 'Space' || code === 'Enter') {
          e.preventDefault();
          this._triggerFastDrop();
        }
      });

      document.addEventListener('visibilitychange', () => {
        if (document.hidden && this._isOpen && this._state === 'playing') {
          this.pause();
        }
      });
    },

    open: function (level) {
      if (!level) return;
      this.init(this._callbacks);

      this._level = level;
      this._deck = getDeck(level);
      this._theme = (level.arcade && level.arcade.theme) || 'gniezno';
      this._isOpen = true;
      this._particles = [];
      this._popups = [];
      this._activeBlock = null;

      if (HistGame.UI) {
        HistGame.UI.closeAllOverlays();
        HistGame.UI.showScreen('arcade');
        HistGame.UI.syncAudioButtons();
      }
      if (HistGame.Audio) {
        HistGame.Audio.playLevelMusic(level);
      }

      this._showIntro();
      this._startLoop();
    },

    close: function () {
      if (!this._isOpen) return;
      this._isOpen = false;
      this._state = 'idle';
      this._activeBlock = null;
      this._teardownActivePlugin();
      if (this._rafId) {
        cancelAnimationFrame(this._rafId);
        this._rafId = null;
      }
      this._hidePlayfield();
      this._setOverlayVisibility({ intro: false, pause: false, summary: false });

      if (typeof this._callbacks.onExitToMenu === 'function') {
        this._callbacks.onExitToMenu();
      } else if (HistGame.UI) {
        HistGame.UI.showScreen('menu');
      }
    },

    _startLoop: function () {
      if (this._rafId) cancelAnimationFrame(this._rafId);
      this._lastTs = performance.now();
      const step = (ts) => {
        if (!this._isOpen) return;
        const dt = Math.min((ts - this._lastTs) / 1000, 0.05);
        this._lastTs = ts;
        this._elapsed += dt;
        this._update(dt);
        this._renderCanvas();
        this._rafId = requestAnimationFrame(step);
      };
      this._rafId = requestAnimationFrame(step);
    },

    _setOverlayVisibility: function (vis) {
      const toggle = (id, show) => {
        const el = document.getElementById(id);
        if (el) el.classList.toggle('hidden', !show);
      };
      toggle('arcade-intro', Boolean(vis.intro));
      toggle('arcade-pause', Boolean(vis.pause));
      toggle('arcade-summary', Boolean(vis.summary));
    },

    _teardownActivePlugin: function () {
      if (this._activePlugin && typeof this._activePlugin.destroy === 'function') {
        try {
          this._activePlugin.destroy(this._hostApi);
        } catch (_) {
          // Ignore plugin cleanup errors
        }
      }
      this._activePlugin = null;
      this._pluginWaitingAdvance = false;
      this._roundResolved = false;
      this._hostApi = null;
      const customEl = document.getElementById('arcade-custom-stage');
      if (customEl) {
        customEl.innerHTML = '';
        customEl.className = 'arcade-custom-stage hidden';
      }
    },

    _hidePlayfield: function () {
      const pf = document.getElementById('arcade-playfield');
      if (pf) pf.classList.add('hidden');
      const customEl = document.getElementById('arcade-custom-stage');
      if (customEl) customEl.classList.add('hidden');
      const corr = document.getElementById('arcade-correction');
      if (corr) corr.classList.add('hidden');
    },

    _showIntro: function () {
      this._teardownActivePlugin();
      this._state = 'intro';
      this._score = 0;
      this._streak = 0;
      this._activeBlock = null;
      this._hidePlayfield();
      this._setOverlayVisibility({ intro: true, pause: false, summary: false });
      this._renderIntro();
      this._updateHud();
    },

    _renderIntro: function () {
      if (!this._level) return;
      const summary = getMasterySummary(this._level);
      const pct = summary.totalCount > 0 ? Math.round((summary.masteredCount / summary.totalCount) * 100) : 0;

      const games = getRegisteredGames();
      if (!games.some((g) => g.id === this._selectedGameId)) {
        this._selectedGameId = 'falling';
      }
      const selectedGame = games.find((g) => g.id === this._selectedGameId) || FALLING_GAME_META;

      const eraEl = document.getElementById('arcade-intro-era');
      const titleEl = document.getElementById('arcade-intro-title');
      const lvlEl = document.getElementById('arcade-intro-level');
      const subEl = document.getElementById('arcade-intro-subtitle');
      const mastTextEl = document.getElementById('arcade-intro-mastery-text');
      const mastBarEl = document.getElementById('arcade-intro-mastery-bar');
      const recEl = document.getElementById('arcade-intro-record-text');
      const pickerEl = document.getElementById('arcade-game-picker');
      const hintEl = document.getElementById('arcade-controls-hint');
      const resetBtn = document.getElementById('btn-arcade-reset-mastery');

      if (eraEl) eraEl.textContent = this._level.era || 'Gra zręcznościowa';
      if (titleEl) titleEl.textContent = selectedGame.icon + ' ' + selectedGame.name;
      if (lvlEl) lvlEl.textContent = this._level.title;
      if (subEl) {
        subEl.textContent =
          (this._level.arcade && this._level.arcade.subtitle) ||
          'Utrwalaj daty, postacie i pojęcia z tej lekcji.';
      }
      if (mastTextEl) {
        mastTextEl.textContent = 'Opanowane hasła: ' + summary.masteredCount + ' / ' + summary.totalCount;
      }
      if (mastBarEl) {
        mastBarEl.style.width = pct + '%';
      }
      if (recEl) {
        if (summary.bestScore > 0) {
          const medal = MEDAL_LABELS[summary.bestMedal] || MEDAL_LABELS[''];
          recEl.textContent = medal.icon + ' Rekord: ' + summary.bestScore + ' pkt';
          recEl.classList.remove('hidden');
        } else if (summary.totalPoints > 0) {
          recEl.textContent = '⭐ Zdobyte: ' + summary.totalPoints + ' pkt';
          recEl.classList.remove('hidden');
        } else {
          recEl.textContent = '';
          recEl.classList.add('hidden');
        }
      }
      if (hintEl) {
        hintEl.textContent = selectedGame.controlsHint || FALLING_GAME_META.controlsHint;
      }

      if (pickerEl) {
        pickerEl.innerHTML = '';
        games.forEach((g) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          const isSel = g.id === this._selectedGameId;
          btn.className = 'arcade-game-card' + (isSel ? ' is-selected' : '');
          btn.id = 'btn-arcade-game-' + g.id;
          btn.setAttribute('role', 'radio');
          btn.setAttribute('aria-checked', isSel ? 'true' : 'false');
          btn.title = g.shortDesc || g.name;
          btn.innerHTML =
            '<span class="arcade-game-icon">' +
            HistGame.escapeHtml(g.icon || '🎮') +
            '</span>' +
            '<span class="arcade-game-name">' +
            HistGame.escapeHtml(g.name) +
            '</span>';
          btn.addEventListener('click', () => {
            this._selectedGameId = g.id;
            if (HistGame.Audio && typeof HistGame.Audio.arcadeMove === 'function') {
              HistGame.Audio.arcadeMove();
            }
            this._renderIntro();
            this._updateHud();
          });
          pickerEl.appendChild(btn);
        });
      }

      if (resetBtn) {
        resetBtn.classList.toggle('hidden', summary.seenCount === 0 && summary.bestScore === 0);
      }
    },

    _buildHostApi: function () {
      const self = this;
      return {
        container: document.getElementById('arcade-custom-stage'),
        level: this._level,
        deck: this._deck,
        mode: this._mode,
        theme: this._theme,
        practiceTotal: PRACTICE_TOTAL_BLOCKS,
        get elapsed() {
          return self._elapsed;
        },
        getTurnIndex: function () {
          return self._turnIndex;
        },
        getLives: function () {
          return self._lives;
        },
        getMaxLives: function () {
          return MAX_CHALLENGE_LIVES;
        },
        getScore: function () {
          return self._score;
        },
        getStreak: function () {
          return self._streak;
        },
        escapeHtml: function (s) {
          return HistGame.escapeHtml(s);
        },
        getHeroCanvas: function (dir, frame) {
          if (!HistGame.Sprites || typeof HistGame.Sprites.getCharacterCanvas !== 'function') {
            return null;
          }
          const gender = HistGame.Storage ? HistGame.Storage.getHeroGender() : 'boy';
          const spriteId = gender === 'girl' ? 'hero_girl' : 'hero_boy';
          return HistGame.Sprites.getCharacterCanvas(spriteId, dir || 'down', frame || 0);
        },
        getDatedCards: function () {
          return getDatedCards(self._deck);
        },
        nextQuestion: function (opts) {
          if (self._mode === 'practice' && self._turnIndex >= PRACTICE_TOTAL_BLOCKS) {
            self._finishSession();
            return null;
          }
          self._turnIndex += 1;
          self._roundResolved = false;
          self._pluginWaitingAdvance = false;

          const arcadeProgress = HistGame.Storage.getArcadeProgress(self._level.id);
          const cardsMap = arcadeProgress.cards || {};
          const picked = pickNextCard(
            self._deck,
            cardsMap,
            self._retryQueue,
            self._turnIndex,
            self._recentIds,
            Math.random
          );
          if (!picked.card) {
            self._finishSession();
            return null;
          }

          const card = picked.card;
          self._recentIds.push(card.id);
          if (self._recentIds.length > 4) {
            self._recentIds.shift();
          }

          const cardState = cardsMap[card.id] || null;
          const allowReverse = !(opts && opts.allowReverse === false);
          const isReverse = allowReverse
            ? shouldReverseCard(card, cardState, picked.isRetry, self._turnIndex, Math.random)
            : false;

          const distractorCount = Math.max(1, Number(opts && opts.distractorCount) || 1);
          const distractorCards = pickMultipleDistractors(
            self._deck,
            card,
            isReverse,
            distractorCount,
            Math.random
          );

          const promptText = isReverse ? card.answer : card.cue;
          const correctText = isReverse ? card.cue : card.answer;
          const distractors = distractorCards.map((dc) => ({
            id: dc.id,
            text: isReverse ? dc.cue : dc.answer,
            isCorrect: false,
            card: dc
          }));

          const options = shuffleLocal(
            [{ id: card.id, text: correctText, isCorrect: true, card: card }].concat(distractors),
            Math.random
          );

          self._updateHud();

          return {
            card: card,
            isRetry: picked.isRetry,
            isReverse: isReverse,
            promptText: promptText,
            correctText: correctText,
            distractors: distractors,
            options: options,
            categoryMeta: CATEGORY_META[card.category] || CATEGORY_META.term
          };
        },
        nextChronologyQuestion: function (count) {
          const needed = Math.max(2, Number(count) || 3);
          const dated = getDatedCards(self._deck);
          if (dated.length < needed) return null;

          if (self._mode === 'practice' && self._turnIndex >= PRACTICE_TOTAL_BLOCKS) {
            self._finishSession();
            return null;
          }
          self._turnIndex += 1;
          self._roundResolved = false;
          self._pluginWaitingAdvance = false;

          const arcadeProgress = HistGame.Storage.getArcadeProgress(self._level.id);
          const cardsMap = arcadeProgress.cards || {};
          const recentSet = new Set(self._recentIds.slice(-1));

          // Wybierz pierwszą kartę ważoną (słabsze częściej), resztę dobierz losowo
          let pool = dated.slice();
          let first = pool[0];
          let totalW = 0;
          const weights = pool.map((c) => {
            let w = computeCardWeight(cardsMap[c.id]);
            if (recentSet.has(c.id)) w *= 0.2;
            totalW += w;
            return w;
          });
          let roll = Math.random() * totalW;
          for (let i = 0; i < pool.length; i += 1) {
            roll -= weights[i];
            if (roll <= 0) {
              first = pool[i];
              break;
            }
          }

          const rest = shuffleLocal(
            pool.filter((c) => c.id !== first.id),
            Math.random
          ).slice(0, needed - 1);
          const chosen = [first].concat(rest);

          let earliest = chosen[0];
          chosen.forEach((c) => {
            if (c.year < earliest.year) earliest = c;
          });

          self._recentIds.push(earliest.id);
          if (self._recentIds.length > 4) self._recentIds.shift();

          const options = shuffleLocal(chosen, Math.random).map((c) => ({
            id: c.id,
            text: c.answer,
            yearLabel: c.cue,
            year: c.year,
            isCorrect: c.id === earliest.id,
            card: c
          }));

          self._updateHud();

          return {
            card: earliest,
            options: options,
            isChronology: true
          };
        },
        recordHit: function (card, opts) {
          if (self._roundResolved || self._state !== 'playing' || !card) return 0;
          self._roundResolved = true;

          self._correctCount += 1;
          self._streak += 1;
          if (self._streak > self._bestStreak) {
            self._bestStreak = self._streak;
          }

          const mult = 1 + Math.min(4, Math.floor(self._streak / 3));
          const speedBonus = Math.max(0, Math.min(60, Math.round((opts && opts.speedBonus) || 0)));
          const extraMult = (opts && Number(opts.multiplier)) || 1;
          const pts = Math.round((100 + speedBonus) * mult * extraMult);

          self._score += pts;
          HistGame.Storage.saveArcadeCardResult(self._level.id, card.id, true);
          if (HistGame.Storage && typeof HistGame.Storage.addArcadePoints === 'function') {
            HistGame.Storage.addArcadePoints(self._level.id, pts);
          }

          if (extraMult > 1) {
            if (HistGame.Audio) HistGame.Audio.arcadePowerup();
          } else if (HistGame.Audio && typeof HistGame.Audio.arcadeCombo === 'function') {
            HistGame.Audio.arcadeCombo(self._streak);
          }

          self._heroJumpTimer = 0.36;
          const bx = opts && typeof opts.burstX === 'number' ? opts.burstX : 0.5;
          const by = opts && typeof opts.burstY === 'number' ? opts.burstY : 0.5;
          self._spawnParticles(bx, by, '#4ade80', 18);
          self._spawnPopup(bx, Math.max(0.18, by - 0.08), '+' + pts + ' pkt', '#86efac');
          if (opts && opts.extraPopup) {
            self._spawnPopup(0.5, 0.34, opts.extraPopup, '#f2c94c');
          } else if (mult > 1) {
            self._spawnPopup(0.5, 0.34, 'SERIA ×' + mult + '!', '#f2c94c');
          }

          self._updateHud();
          self._pluginWaitingAdvance = true;
          self._spawnCooldown =
            opts && typeof opts.autoAdvanceDelay === 'number' ? opts.autoAdvanceDelay : 0.48;
          return pts;
        },
        recordMiss: function (card, opts) {
          if (self._roundResolved || self._state !== 'playing' || !card) return;
          self._roundResolved = true;

          self._wrongCount += 1;
          self._streak = 0;

          HistGame.Storage.saveArcadeCardResult(self._level.id, card.id, false);
          self._sessionMissedMap[card.id] = {
            cue: card.cue,
            answer: card.answer
          };

          const alreadyQueued = self._retryQueue.some((r) => r.cardId === card.id);
          if (!alreadyQueued) {
            self._retryQueue.push({
              cardId: card.id,
              dueAtTurn: self._turnIndex + 2 + Math.floor(Math.random() * 2)
            });
          }

          if (self._mode === 'challenge') {
            self._lives = Math.max(0, self._lives - 1);
          }

          if (HistGame.Audio) HistGame.Audio.wrong();

          const bx = opts && typeof opts.burstX === 'number' ? opts.burstX : 0.5;
          const by = opts && typeof opts.burstY === 'number' ? opts.burstY : 0.5;
          self._spawnParticles(bx, by, '#f87171', 14);
          self._screenShakeTimer = 0.28;
          self._heroHurtTimer = 0.4;
          self._updateHud();

          self._state = 'correction';
          self._correctionTimer = 2.4;

          const corrEl = document.getElementById('arcade-correction');
          const tagEl = document.getElementById('arcade-correction-tag');
          const pairEl = document.getElementById('arcade-correction-pair');
          if (tagEl) {
            tagEl.textContent =
              (opts && opts.reasonText) || 'Zapamiętaj na przyszłość!';
          }
          if (pairEl) {
            pairEl.innerHTML =
              '<strong>' +
              HistGame.escapeHtml(card.cue) +
              '</strong>' +
              ' <span class="arcade-corr-arrow">→</span> ' +
              '<span>' +
              HistGame.escapeHtml(card.answer) +
              '</span>';
          }
          if (corrEl) corrEl.classList.remove('hidden');
        },
        playSound: function (kind) {
          if (HistGame.Audio && typeof HistGame.Audio[kind] === 'function') {
            HistGame.Audio[kind]();
          }
        },
        spawnParticles: function (nx, ny, color, count) {
          self._spawnParticles(nx, ny, color, count || 12);
        },
        spawnPopup: function (nx, ny, text, color) {
          self._spawnPopup(nx, ny, text, color);
        }
      };
    },

    startSession: function (mode) {
      if (!this._level || this._deck.length === 0) return;

      this._teardownActivePlugin();

      this._mode = mode === 'practice' ? 'practice' : 'challenge';
      this._state = 'playing';
      this._lives = MAX_CHALLENGE_LIVES;
      this._score = 0;
      this._streak = 0;
      this._bestStreak = 0;
      this._correctCount = 0;
      this._wrongCount = 0;
      this._turnIndex = 0;
      this._slowBlocksLeft = 0;
      this._retryQueue = [];
      this._recentIds = [];
      this._sessionMissedMap = {};
      this._activeBlock = null;
      this._spawnCooldown = 0;
      this._correctionTimer = 0;
      this._gateFlashTimer = 0;
      this._heroJumpTimer = 0;
      this._heroHurtTimer = 0;
      this._screenShakeTimer = 0;
      this._particles = [];
      this._popups = [];

      this._setOverlayVisibility({ intro: false, pause: false, summary: false });
      const corr = document.getElementById('arcade-correction');
      if (corr) corr.classList.add('hidden');

      const plugin =
        this._selectedGameId !== 'falling' && HistGame.ArcadeGames
          ? HistGame.ArcadeGames[this._selectedGameId]
          : null;

      const pf = document.getElementById('arcade-playfield');
      const customEl = document.getElementById('arcade-custom-stage');

      if (plugin) {
        if (pf) pf.classList.add('hidden');
        if (customEl) {
          customEl.innerHTML = '';
          customEl.className = 'arcade-custom-stage ' + (plugin.stageClass || '');
          customEl.classList.remove('hidden');
        }
        this._activePlugin = plugin;
        this._hostApi = this._buildHostApi();
        this._updateHud();
        if (typeof plugin.start === 'function') {
          plugin.start(this._hostApi);
        }
      } else {
        if (customEl) customEl.classList.add('hidden');
        if (pf) pf.classList.remove('hidden');
        this._clearGateVisuals();
        this._updateHud();
        this._spawnNextBlock();
      }
    },

    pause: function () {
      if (this._state !== 'playing') return;
      this._state = 'paused';
      this._setOverlayVisibility({ intro: false, pause: true, summary: false });
    },

    resume: function () {
      if (this._state !== 'paused') return;
      this._state = 'playing';
      this._setOverlayVisibility({ intro: false, pause: false, summary: false });
      this._lastTs = performance.now();
    },

    _clearGateVisuals: function () {
      ['arcade-gate-left', 'arcade-gate-right'].forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.remove('is-targeted', 'is-correct-flash', 'is-wrong-flash');
      });
    },

    _clearFlashClasses: function () {
      ['arcade-gate-left', 'arcade-gate-right'].forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.remove('is-correct-flash', 'is-wrong-flash');
      });
    },

    _spawnNextBlock: function () {
      if (this._mode === 'practice' && this._turnIndex >= PRACTICE_TOTAL_BLOCKS) {
        this._finishSession();
        return;
      }

      this._turnIndex += 1;
      const arcadeProgress = HistGame.Storage.getArcadeProgress(this._level.id);
      const cardsMap = arcadeProgress.cards || {};

      const picked = pickNextCard(
        this._deck,
        cardsMap,
        this._retryQueue,
        this._turnIndex,
        this._recentIds,
        Math.random
      );
      if (!picked.card) {
        this._finishSession();
        return;
      }

      const card = picked.card;
      this._recentIds.push(card.id);
      if (this._recentIds.length > 4) {
        this._recentIds.shift();
      }

      const cardState = cardsMap[card.id] || null;
      const isReverse = shouldReverseCard(card, cardState, picked.isRetry, this._turnIndex, Math.random);
      const distractor = pickDistractor(this._deck, card, isReverse, Math.random);

      const cueText = isReverse ? card.answer : card.cue;
      const correctText = isReverse ? card.cue : card.answer;
      const wrongText = distractor
        ? (isReverse ? distractor.cue : distractor.answer)
        : (isReverse ? 'Inna data z epoki' : 'Inne wydarzenie z lekcji');

      const correctSide = Math.random() < 0.5 ? 'left' : 'right';
      const leftText = correctSide === 'left' ? correctText : wrongText;
      const rightText = correctSide === 'right' ? correctText : wrongText;

      let specialType = null;
      if (
        this._mode === 'challenge' &&
        !picked.isRetry &&
        this._turnIndex >= 4 &&
        this._turnIndex % 5 === 0
      ) {
        if (this._lives < MAX_CHALLENGE_LIVES && Math.random() < 0.42) {
          specialType = 'heal';
        } else {
          specialType = Math.random() < 0.5 ? 'bonus' : 'slow';
        }
      }

      let fallDuration = 20.0;
      if (this._mode === 'challenge') {
        const base = 17.2;
        fallDuration = this._slowBlocksLeft > 0 ? base * 1.45 : base;
      }

      this._activeBlock = {
        card: card,
        isRetry: picked.isRetry,
        isReverse: isReverse,
        specialType: specialType,
        cueText: cueText,
        correctText: correctText,
        leftText: leftText,
        rightText: rightText,
        correctSide: correctSide,
        lane: 'center',
        visualX: 0.5,
        y: 0,
        fallDuration: fallDuration,
        fastDrop: false,
        dropStartY: 0
      };

      this._clearGateVisuals();
      this._renderActiveBlockDom();
      this._updateHud();
    },

    _renderActiveBlockDom: function () {
      const blk = this._activeBlock;
      const blockEl = document.getElementById('arcade-block');
      const badgeEl = document.getElementById('arcade-block-badge');
      const textEl = document.getElementById('arcade-block-text');
      const arrowsEl = document.getElementById('arcade-block-arrows');
      const leftGateText = document.getElementById('arcade-gate-left-text');
      const rightGateText = document.getElementById('arcade-gate-right-text');

      if (!blk || !blockEl) return;

      blockEl.classList.remove('hidden', 'is-bonus', 'is-slow', 'is-heal', 'is-reverse', 'is-retry', 'is-need-lane');

      let badgeText = '';
      if (blk.specialType === 'bonus') {
        badgeText = '✨ ZŁOTY ZWÓJ ×2';
        blockEl.classList.add('is-bonus');
      } else if (blk.specialType === 'slow') {
        badgeText = '⏳ KLEPSYDRA';
        blockEl.classList.add('is-slow');
      } else if (blk.specialType === 'heal') {
        badgeText = '❤️ DODATKOWE SERCE';
        blockEl.classList.add('is-heal');
      } else if (blk.isRetry) {
        badgeText = '↻ POWTÓRKA';
        blockEl.classList.add('is-retry');
      } else if (blk.isReverse) {
        badgeText = '🔄 DOPASUJ HASŁO';
        blockEl.classList.add('is-reverse');
      } else {
        const meta = CATEGORY_META[blk.card.category] || CATEGORY_META.term;
        badgeText = meta.icon + ' ' + meta.label;
      }

      if (badgeEl) badgeEl.textContent = badgeText;
      if (textEl) textEl.textContent = blk.cueText;
      if (arrowsEl) arrowsEl.classList.toggle('hidden', blk.lane !== 'center');
      if (leftGateText) leftGateText.textContent = blk.leftText;
      if (rightGateText) rightGateText.textContent = blk.rightText;

      this._positionBlockDom();
    },

    _positionBlockDom: function () {
      const blk = this._activeBlock;
      const pf = document.getElementById('arcade-playfield');
      const blockEl = document.getElementById('arcade-block');
      const gatesEl = pf ? pf.querySelector('.arcade-gates') : null;
      if (!blk || !pf || !blockEl || !gatesEl) return;

      const pfW = pf.clientWidth || 800;
      const gatesTop = gatesEl.offsetTop || (pf.clientHeight - 140);
      const blkW = blockEl.offsetWidth || 220;
      const blkH = blockEl.offsetHeight || 88;

      const topMargin = 10;
      const bottomLimit = Math.max(topMargin + 36, gatesTop - blkH - 10);
      const topPx = topMargin + blk.y * (bottomLimit - topMargin);

      const centerPx = blk.visualX * pfW;
      const minLeft = 10;
      const maxLeft = Math.max(minLeft, pfW - blkW - 10);
      const leftPx = Math.max(minLeft, Math.min(maxLeft, centerPx - blkW / 2));

      blockEl.style.left = Math.round(leftPx) + 'px';
      blockEl.style.top = Math.round(topPx) + 'px';
    },

    _setLane: function (side) {
      const blk = this._activeBlock;
      if (!blk || blk.lane === side) return;
      blk.lane = side;

      const arrowsEl = document.getElementById('arcade-block-arrows');
      if (arrowsEl) arrowsEl.classList.add('hidden');
      const blockEl = document.getElementById('arcade-block');
      if (blockEl) blockEl.classList.remove('is-need-lane');

      const leftGate = document.getElementById('arcade-gate-left');
      const rightGate = document.getElementById('arcade-gate-right');
      if (leftGate) leftGate.classList.toggle('is-targeted', side === 'left');
      if (rightGate) rightGate.classList.toggle('is-targeted', side === 'right');

      if (HistGame.Audio && typeof HistGame.Audio.arcadeMove === 'function') {
        HistGame.Audio.arcadeMove();
      }
    },

    _triggerFastDrop: function () {
      const blk = this._activeBlock;
      if (!blk) return;
      if (blk.lane === 'center') {
        const blockEl = document.getElementById('arcade-block');
        if (blockEl) {
          blockEl.classList.remove('is-need-lane');
          void blockEl.offsetWidth;
          blockEl.classList.add('is-need-lane');
        }
        return;
      }
      if (!blk.fastDrop) {
        blk.fastDrop = true;
        blk.dropStartY = blk.y;
      }
    },

    _resolveLanding: function () {
      const blk = this._activeBlock;
      if (!blk) return;

      const blockEl = document.getElementById('arcade-block');
      if (blockEl) blockEl.classList.add('hidden');
      this._activeBlock = null;

      const wasSlowed = this._slowBlocksLeft > 0;
      if (wasSlowed) {
        this._slowBlocksLeft -= 1;
      }

      const isCorrect = blk.lane === blk.correctSide;

      if (isCorrect) {
        this._correctCount += 1;
        this._streak += 1;
        if (this._streak > this._bestStreak) {
          this._bestStreak = this._streak;
        }

        const mult = 1 + Math.min(4, Math.floor(this._streak / 3));
        const speedBonus = blk.fastDrop ? Math.round((1 - blk.dropStartY) * 50) : 0;
        const specialMult = blk.specialType === 'bonus' ? 2 : 1;
        const pts = (100 + speedBonus) * mult * specialMult;
        let earnedPts = pts;

        HistGame.Storage.saveArcadeCardResult(this._level.id, blk.card.id, true);

        let popupExtra = '';
        let popupColor = '#f2c94c';
        if (blk.specialType === 'bonus') {
          popupExtra = '✨ ZŁOTY ZWÓJ ×2!';
          if (HistGame.Audio) HistGame.Audio.arcadePowerup();
        } else if (blk.specialType === 'slow') {
          this._slowBlocksLeft = 2;
          popupExtra = '⏳ WOLNIEJ (2×)!';
          popupColor = '#93c5fd';
          if (HistGame.Audio) HistGame.Audio.arcadePowerup();
        } else if (blk.specialType === 'heal') {
          if (this._mode === 'challenge' && this._lives < MAX_CHALLENGE_LIVES) {
            this._lives += 1;
            popupExtra = '❤️ +1 SERCE!';
            popupColor = '#fda4af';
          } else {
            earnedPts += 100;
            popupExtra = '❤️ PREMIA +100!';
            popupColor = '#fda4af';
          }
          if (HistGame.Audio) HistGame.Audio.arcadePowerup();
        } else {
          if (HistGame.Audio && typeof HistGame.Audio.arcadeCombo === 'function') {
            HistGame.Audio.arcadeCombo(this._streak);
          }
          if (mult > 1) {
            popupExtra = 'SERIA ×' + mult + '!';
          }
        }

        this._score += earnedPts;
        if (HistGame.Storage && typeof HistGame.Storage.addArcadePoints === 'function') {
          HistGame.Storage.addArcadePoints(this._level.id, earnedPts);
        }

        const gateId = blk.correctSide === 'left' ? 'arcade-gate-left' : 'arcade-gate-right';
        const gateEl = document.getElementById(gateId);
        if (gateEl) {
          gateEl.classList.remove('is-targeted');
          gateEl.classList.add('is-correct-flash');
        }
        this._gateFlashTimer = 0.42;
        this._heroJumpTimer = 0.36;

        const burstX = blk.correctSide === 'left' ? 0.25 : 0.75;
        this._spawnParticles(burstX, 0.76, blk.specialType === 'bonus' ? '#f6d25a' : '#4ade80', 18);
        this._spawnPopup(burstX, 0.68, '+' + pts + ' pkt', '#86efac');
        if (popupExtra) {
          this._spawnPopup(0.5, 0.56, popupExtra, popupColor);
        }

        this._updateHud();
        this._spawnCooldown = 0.28;
      } else {
        this._wrongCount += 1;
        this._streak = 0;

        HistGame.Storage.saveArcadeCardResult(this._level.id, blk.card.id, false);
        this._sessionMissedMap[blk.card.id] = {
          cue: blk.card.cue,
          answer: blk.card.answer
        };

        const alreadyQueued = this._retryQueue.some((r) => r.cardId === blk.card.id);
        if (!alreadyQueued) {
          this._retryQueue.push({
            cardId: blk.card.id,
            dueAtTurn: this._turnIndex + 2 + Math.floor(Math.random() * 2)
          });
        }

        if (this._mode === 'challenge') {
          this._lives = Math.max(0, this._lives - 1);
        }

        if (HistGame.Audio) HistGame.Audio.wrong();

        const rightGateId = blk.correctSide === 'left' ? 'arcade-gate-left' : 'arcade-gate-right';
        const rightGate = document.getElementById(rightGateId);
        if (rightGate) rightGate.classList.add('is-correct-flash');

        if (blk.lane === 'left' || blk.lane === 'right') {
          const chosenId = blk.lane === 'left' ? 'arcade-gate-left' : 'arcade-gate-right';
          const chosenGate = document.getElementById(chosenId);
          if (chosenGate) {
            chosenGate.classList.remove('is-targeted');
            chosenGate.classList.add('is-wrong-flash');
          }
          this._spawnParticles(blk.lane === 'left' ? 0.25 : 0.75, 0.76, '#f87171', 14);
        } else {
          this._spawnParticles(0.5, 0.72, '#f87171', 14);
        }

        this._gateFlashTimer = 2.4;
        this._screenShakeTimer = 0.28;
        this._heroHurtTimer = 0.4;
        this._updateHud();

        this._state = 'correction';
        this._correctionTimer = 2.4;

        const corrEl = document.getElementById('arcade-correction');
        const pairEl = document.getElementById('arcade-correction-pair');
        if (pairEl) {
          pairEl.innerHTML =
            '<strong>' + HistGame.escapeHtml(blk.card.cue) + '</strong>' +
            ' <span class="arcade-corr-arrow">→</span> ' +
            '<span>' + HistGame.escapeHtml(blk.card.answer) + '</span>';
        }
        if (corrEl) corrEl.classList.remove('hidden');
      }
    },

    _finishCorrection: function () {
      const corrEl = document.getElementById('arcade-correction');
      if (corrEl) corrEl.classList.add('hidden');
      const tagEl = document.getElementById('arcade-correction-tag');
      if (tagEl) tagEl.textContent = 'Zapamiętaj na przyszłość!';
      this._gateFlashTimer = 0;
      this._roundResolved = false;
      this._clearGateVisuals();

      if (this._mode === 'challenge' && this._lives <= 0) {
        this._finishSession();
        return;
      }
      if (this._mode === 'practice' && this._turnIndex >= PRACTICE_TOTAL_BLOCKS) {
        this._finishSession();
        return;
      }

      this._state = 'playing';
      if (this._activePlugin) {
        if (typeof this._activePlugin.onNextRound === 'function') {
          this._activePlugin.onNextRound(this._hostApi);
        }
      } else {
        this._spawnNextBlock();
      }
    },

    _finishSession: function () {
      this._state = 'summary';
      this._activeBlock = null;
      this._teardownActivePlugin();
      this._hidePlayfield();

      const prevBest = HistGame.Storage.getArcadeProgress(this._level.id).bestScore || 0;
      const medal =
        this._mode === 'challenge'
          ? computeMedal(this._score, this._correctCount, this._wrongCount)
          : '';
      const isNewRecord = this._mode === 'challenge' && this._score > 0 && this._score > prevBest;

      HistGame.Storage.saveArcadeSession(this._level.id, {
        mode: this._mode,
        score: this._score,
        bestStreak: this._bestStreak,
        medal: medal
      });

      if (this._mode === 'challenge' && medal && HistGame.Audio) {
        HistGame.Audio.levelWin();
      } else if (HistGame.Audio) {
        HistGame.Audio.questComplete();
      }

      this._renderSummary(medal, isNewRecord);
      this._setOverlayVisibility({ intro: false, pause: false, summary: true });

      if (HistGame.UI && typeof HistGame.UI.renderMenu === 'function') {
        HistGame.UI.renderMenu();
      }
    },

    _renderSummary: function (medal, isNewRecord) {
      const summary = getMasterySummary(this._level);
      const totalAns = this._correctCount + this._wrongCount;
      const accuracy = totalAns > 0 ? Math.round((this._correctCount / totalAns) * 100) : 0;
      const pct = summary.totalCount > 0 ? Math.round((summary.masteredCount / summary.totalCount) * 100) : 0;

      const sealEl = document.getElementById('arcade-summary-seal');
      const titleEl = document.getElementById('arcade-summary-title');
      const subEl = document.getElementById('arcade-summary-subtitle');
      const statsEl = document.getElementById('arcade-summary-stats');
      const mastTextEl = document.getElementById('arcade-summary-mastery-text');
      const mastBarEl = document.getElementById('arcade-summary-mastery-bar');
      const recBadgeEl = document.getElementById('arcade-summary-record-badge');
      const revTitleEl = document.getElementById('arcade-summary-review-title');
      const revListEl = document.getElementById('arcade-summary-review-list');

      if (this._mode === 'practice') {
        if (sealEl) sealEl.textContent = '📖';
        if (titleEl) titleEl.textContent = 'Spokojna powtórka ukończona!';
        if (subEl) subEl.textContent = this._level.title;
      } else {
        const m = MEDAL_LABELS[medal] || MEDAL_LABELS[''];
        if (sealEl) sealEl.textContent = m.icon;
        if (titleEl) titleEl.textContent = m.name + '!';
        if (subEl) subEl.textContent = this._level.title;
      }

      if (statsEl) {
        const totalAll =
          HistGame.Storage && typeof HistGame.Storage.getTotalArcadePoints === 'function'
            ? HistGame.Storage.getTotalArcadePoints()
            : this._score;
        const items = [];
        items.push('<div class="arcade-sum-stat"><span>Wynik rundy</span><strong>' + this._score + ' pkt</strong></div>');
        items.push('<div class="arcade-sum-stat"><span>Suma punktów</span><strong>' + totalAll + ' pkt</strong></div>');
        if (this._mode === 'challenge') {
          items.push('<div class="arcade-sum-stat"><span>Rekord</span><strong>' + summary.bestScore + ' pkt</strong></div>');
        } else {
          items.push('<div class="arcade-sum-stat"><span>Trafienia</span><strong>' + this._correctCount + ' / ' + totalAns + '</strong></div>');
        }
        items.push('<div class="arcade-sum-stat"><span>Najdłuższa seria</span><strong>' + this._bestStreak + '</strong></div>');
        items.push('<div class="arcade-sum-stat"><span>Celność</span><strong>' + accuracy + '%</strong></div>');
        statsEl.innerHTML = items.join('');
      }

      if (mastTextEl) {
        mastTextEl.textContent = 'Opanowane hasła: ' + summary.masteredCount + ' / ' + summary.totalCount;
      }
      if (mastBarEl) mastBarEl.style.width = pct + '%';
      if (recBadgeEl) recBadgeEl.classList.toggle('hidden', !isNewRecord);

      const missedList = Object.values(this._sessionMissedMap).slice(0, 4);
      if (revTitleEl && revListEl) {
        if (missedList.length === 0) {
          revTitleEl.textContent = 'Bezbłędna pamięć!';
          revListEl.innerHTML =
            '<li class="is-perfect">✨ Wszystkie napotkane hasła zostały dopasowane bezbłędnie!</li>';
        } else {
          revTitleEl.textContent = 'Warto jeszcze powtórzyć';
          revListEl.innerHTML = missedList
            .map(
              (m) =>
                '<li><strong>' +
                HistGame.escapeHtml(m.cue) +
                '</strong> → ' +
                HistGame.escapeHtml(m.answer) +
                '</li>'
            )
            .join('');
        }
      }
    },

    _updateHud: function () {
      const titleEl = document.getElementById('arcade-hud-title');
      const modeEl = document.getElementById('arcade-hud-mode-badge');
      const livesEl = document.getElementById('arcade-lives');
      const scoreEl = document.getElementById('arcade-score');
      const totalScoreEl = document.getElementById('arcade-total-score');
      const comboEl = document.getElementById('arcade-combo');
      const slowEl = document.getElementById('arcade-slow-badge');
      const pauseBtn = document.getElementById('btn-arcade-pause');

      const games = getRegisteredGames();
      const selectedGame = games.find((g) => g.id === this._selectedGameId) || FALLING_GAME_META;

      if (titleEl && this._level) {
        titleEl.textContent = this._level.title;
      }
      if (modeEl) {
        if (this._state === 'intro') {
          modeEl.textContent = selectedGame.icon + ' ' + selectedGame.name + ' — wybór trybu';
        } else {
          modeEl.textContent =
            selectedGame.icon +
            ' ' +
            selectedGame.name +
            ' · ' +
            (this._mode === 'practice' ? 'Spokojna powtórka' : 'Wyzwanie');
        }
      }

      if (livesEl) {
        if (this._mode === 'practice') {
          const prefix = this._selectedGameId === 'falling' ? 'Klocek ' : 'Runda ';
          livesEl.textContent =
            prefix + Math.min(this._turnIndex || 1, PRACTICE_TOTAL_BLOCKS) + ' / ' + PRACTICE_TOTAL_BLOCKS;
          livesEl.classList.add('is-practice');
          livesEl.setAttribute('aria-label', 'Postęp powtórki');
        } else {
          let hearts = '';
          for (let i = 0; i < MAX_CHALLENGE_LIVES; i += 1) {
            hearts += i < this._lives ? '♥' : '♡';
          }
          livesEl.textContent = hearts;
          livesEl.classList.remove('is-practice');
          livesEl.setAttribute('aria-label', 'Pozostałe życia');
        }
      }

      if (scoreEl) {
        scoreEl.textContent = '⭐ ' + this._score + ' pkt';
        scoreEl.classList.remove('hidden');
      }

      if (totalScoreEl) {
        const totalAll =
          HistGame.Storage && typeof HistGame.Storage.getTotalArcadePoints === 'function'
            ? HistGame.Storage.getTotalArcadePoints()
            : this._score;
        totalScoreEl.textContent = '🏆 Suma: ' + totalAll + ' pkt';
      }

      if (comboEl) {
        const mult = 1 + Math.min(4, Math.floor(this._streak / 3));
        comboEl.textContent =
          mult > 1 ? 'Seria: ' + this._streak + ' (×' + mult + ')' : 'Seria: ' + this._streak;
        comboEl.classList.toggle('is-hot', mult > 1);
      }

      if (slowEl) {
        slowEl.classList.toggle('hidden', this._slowBlocksLeft <= 0 || this._state !== 'playing');
      }

      if (pauseBtn) {
        pauseBtn.disabled = this._state !== 'playing' && this._state !== 'paused';
      }
    },

    _spawnParticles: function (nx, ny, color, count) {
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const speed = 60 + Math.random() * 140;
        this._particles.push({
          nx: nx,
          ny: ny,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 60,
          size: 4 + Math.floor(Math.random() * 4),
          color: color,
          life: 0.45 + Math.random() * 0.3,
          maxLife: 0.75
        });
      }
    },

    _spawnPopup: function (nx, ny, text, color) {
      this._popups.push({
        nx: nx,
        ny: ny,
        text: text,
        color: color || '#fff',
        life: 0.95,
        maxLife: 0.95
      });
    },

    _update: function (dt) {
      if (this._gateFlashTimer > 0) {
        this._gateFlashTimer -= dt;
        if (this._gateFlashTimer <= 0 && this._state === 'playing') {
          this._clearFlashClasses();
        }
      }
      if (this._heroJumpTimer > 0) this._heroJumpTimer = Math.max(0, this._heroJumpTimer - dt);
      if (this._heroHurtTimer > 0) this._heroHurtTimer = Math.max(0, this._heroHurtTimer - dt);
      if (this._screenShakeTimer > 0) this._screenShakeTimer = Math.max(0, this._screenShakeTimer - dt);

      for (let i = this._particles.length - 1; i >= 0; i -= 1) {
        const p = this._particles[i];
        p.life -= dt;
        if (p.life <= 0) {
          this._particles.splice(i, 1);
        } else {
          const w = (this._canvas && this._canvas.width) || 900;
          const h = (this._canvas && this._canvas.height) || 600;
          p.vy += 260 * dt;
          p.nx += (p.vx * dt) / w;
          p.ny += (p.vy * dt) / h;
        }
      }

      for (let i = this._popups.length - 1; i >= 0; i -= 1) {
        const pop = this._popups[i];
        pop.life -= dt;
        pop.ny -= dt * 0.08;
        if (pop.life <= 0) {
          this._popups.splice(i, 1);
        }
      }

      if (this._state === 'correction') {
        this._correctionTimer -= dt;
        if (this._correctionTimer <= 0) {
          this._finishCorrection();
        }
        return;
      }

      if (this._state !== 'playing') return;

      if (this._activePlugin) {
        if (this._pluginWaitingAdvance) {
          this._spawnCooldown -= dt;
          if (this._spawnCooldown <= 0) {
            this._pluginWaitingAdvance = false;
            if (this._mode === 'practice' && this._turnIndex >= PRACTICE_TOTAL_BLOCKS) {
              this._finishSession();
            } else if (typeof this._activePlugin.onNextRound === 'function') {
              this._activePlugin.onNextRound(this._hostApi);
            }
          }
          return;
        }
        if (typeof this._activePlugin.update === 'function') {
          this._activePlugin.update(dt, this._hostApi);
        }
        return;
      }

      if (!this._activeBlock) {
        if (this._spawnCooldown > 0) {
          this._spawnCooldown -= dt;
        }
        if (this._spawnCooldown <= 0) {
          this._spawnNextBlock();
        }
        return;
      }

      const blk = this._activeBlock;
      const targetX = blk.lane === 'left' ? 0.25 : blk.lane === 'right' ? 0.75 : 0.5;
      blk.visualX += (targetX - blk.visualX) * Math.min(1, dt * 16);

      if (blk.fastDrop) {
        blk.y += dt * 2.6;
      } else {
        blk.y += dt / blk.fallDuration;
      }

      if (blk.y >= 1) {
        blk.y = 1;
        this._positionBlockDom();
        this._resolveLanding();
      } else {
        this._positionBlockDom();
      }
    },

    _renderCanvas: function () {
      const canvas = this._canvas;
      const ctx = this._ctx;
      if (!canvas || !ctx) return;

      const stage = document.getElementById('arcade-stage');
      if (stage) {
        const rect = stage.getBoundingClientRect();
        const targetW = Math.max(320, Math.round(rect.width));
        const targetH = Math.max(320, Math.round(rect.height));
        if (canvas.width !== targetW || canvas.height !== targetH) {
          canvas.width = targetW;
          canvas.height = targetH;
        }
      }

      const w = canvas.width;
      const h = canvas.height;
      const pal = THEME_PALETTES[this._theme] || THEME_PALETTES.gniezno;

      ctx.save();
      if (this._screenShakeTimer > 0) {
        const mag = 5 * (this._screenShakeTimer / 0.28);
        ctx.translate((Math.random() - 0.5) * mag * 2, (Math.random() - 0.5) * mag * 2);
      }

      // 1. Niebo
      const grad = ctx.createLinearGradient(0, 0, 0, h * 0.78);
      grad.addColorStop(0, pal.skyTop);
      grad.addColorStop(1, pal.skyBot);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // 2. Gwiazdy / pyłki światła
      if (pal.starAlpha > 0) {
        for (let i = 0; i < this._stars.length; i += 1) {
          const st = this._stars[i];
          const twinkle = 0.55 + 0.45 * Math.sin(this._elapsed * 2.2 + st.phase);
          ctx.fillStyle = 'rgba(255, 245, 210, ' + (pal.starAlpha * twinkle).toFixed(3) + ')';
          ctx.fillRect(Math.round(st.x * w), Math.round(st.y * h), st.size, st.size);
        }
      }

      // 3. Panorama epoki
      this._drawEpochScenery(ctx, w, h, pal);

      // 4. Podłoże
      const horizonY = Math.round(h * 0.74);
      ctx.fillStyle = pal.groundTop;
      ctx.fillRect(0, horizonY, w, h - horizonY);
      ctx.fillStyle = pal.groundBot;
      ctx.fillRect(0, horizonY + Math.round((h - horizonY) * 0.38), w, h - horizonY);

      if (this._activePlugin) {
        if (
          (this._state === 'playing' || this._state === 'correction' || this._state === 'paused') &&
          typeof this._activePlugin.renderCanvas === 'function'
        ) {
          this._activePlugin.renderCanvas(ctx, w, h, this._hostApi);
        }
      } else {
        // 5. Pasy gry (lewy / prawy) gdy gramy
        if (this._state === 'playing' || this._state === 'correction' || this._state === 'paused') {
          ctx.save();
          ctx.strokeStyle = 'rgba(255, 238, 190, 0.14)';
          ctx.lineWidth = 2;
          ctx.setLineDash([8, 8]);
          ctx.beginPath();
          ctx.moveTo(Math.round(w / 2), 16);
          ctx.lineTo(Math.round(w / 2), horizonY);
          ctx.stroke();
          ctx.restore();

          if (this._activeBlock && (this._activeBlock.lane === 'left' || this._activeBlock.lane === 'right')) {
            const laneX = this._activeBlock.lane === 'left' ? 0 : Math.round(w / 2);
            const laneGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
            laneGrad.addColorStop(0, 'rgba(242, 201, 76, 0.02)');
            laneGrad.addColorStop(1, 'rgba(242, 201, 76, 0.22)');
            ctx.fillStyle = laneGrad;
            ctx.fillRect(laneX, 0, Math.round(w / 2), horizonY);
          }
        }

        // 6. Postać gracza pośrodku u dołu
        if (
          (this._state === 'playing' || this._state === 'correction' || this._state === 'paused') &&
          HistGame.Sprites &&
          typeof HistGame.Sprites.getCharacterCanvas === 'function'
        ) {
          const gender = HistGame.Storage ? HistGame.Storage.getHeroGender() : 'boy';
          const spriteId = gender === 'girl' ? 'hero_girl' : 'hero_boy';
          let heroDir = 'down';
          let walkFrame = 0;
          if (this._activeBlock) {
            if (this._activeBlock.lane === 'left') heroDir = 'left';
            else if (this._activeBlock.lane === 'right') heroDir = 'right';
            if (Math.abs((this._activeBlock.lane === 'left' ? 0.25 : this._activeBlock.lane === 'right' ? 0.75 : 0.5) - this._activeBlock.visualX) > 0.04) {
              walkFrame = Math.floor(this._elapsed * 10) % 2 === 0 ? 1 : 2;
            }
          }
          const sprite = HistGame.Sprites.getCharacterCanvas(spriteId, heroDir, walkFrame);
          const size = w < 520 ? 44 : 56;
          const jumpOffset = this._heroJumpTimer > 0 ? -Math.sin((this._heroJumpTimer / 0.36) * Math.PI) * 14 : 0;
          const hurtShift = this._heroHurtTimer > 0 ? Math.sin(this._elapsed * 55) * 4 : 0;
          const hx = Math.round(w / 2 - size / 2 + hurtShift);
          const hy = Math.round(h - (w < 520 ? 124 : 132) + jumpOffset);

          ctx.save();
          ctx.imageSmoothingEnabled = false;
          // Cień pod bohaterem
          ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
          ctx.beginPath();
          ctx.ellipse(Math.round(w / 2), hy + size - 3, size * 0.34, 5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.drawImage(sprite, 0, 0, 16, 16, hx, hy, size, size);
          ctx.restore();
        }
      }

      // 7. Cząsteczki pixel-art
      for (let i = 0; i < this._particles.length; i += 1) {
        const p = this._particles[i];
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life / p.maxLife));
        ctx.fillStyle = p.color;
        ctx.fillRect(Math.round(p.nx * w), Math.round(p.ny * h), p.size, p.size);
      }
      ctx.globalAlpha = 1;

      // 8. Unoszące się napisy punktowe
      ctx.font = '700 18px "Pixelify Sans", "Trebuchet MS", sans-serif';
      ctx.textAlign = 'center';
      for (let i = 0; i < this._popups.length; i += 1) {
        const pop = this._popups[i];
        ctx.globalAlpha = Math.max(0, Math.min(1, pop.life / pop.maxLife));
        const px = Math.round(pop.nx * w);
        const py = Math.round(pop.ny * h);
        ctx.fillStyle = 'rgba(20, 12, 6, 0.8)';
        ctx.fillText(pop.text, px + 2, py + 2);
        ctx.fillStyle = pop.color;
        ctx.fillText(pop.text, px, py);
      }
      ctx.globalAlpha = 1;

      ctx.restore();
    },

    _drawEpochScenery: function (ctx, w, h, pal) {
      const hy = Math.round(h * 0.74);

      if (this._theme === 'gniezno') {
        // Palisada piastowska i katedra na horyzoncie
        ctx.fillStyle = '#53351d';
        for (let x = 0; x < w; x += 26) {
          const ph = 42 + ((x * 7) % 14);
          ctx.fillRect(x, hy - ph, 20, ph);
          ctx.fillRect(x + 4, hy - ph - 8, 12, 8);
        }
        // Katedra po prawej
        ctx.fillStyle = '#9b8d7a';
        ctx.fillRect(Math.round(w * 0.68), hy - 98, 92, 98);
        ctx.fillStyle = '#8b2929';
        ctx.beginPath();
        ctx.moveTo(Math.round(w * 0.68) - 8, hy - 98);
        ctx.lineTo(Math.round(w * 0.68) + 46, hy - 148);
        ctx.lineTo(Math.round(w * 0.68) + 100, hy - 98);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.accent;
        ctx.fillRect(Math.round(w * 0.68) + 44, hy - 164, 4, 18);
        ctx.fillRect(Math.round(w * 0.68) + 39, hy - 158, 14, 4);
      } else if (this._theme === 'sejm') {
        // Łuki izby sejmowej i sztandary
        ctx.fillStyle = '#432919';
        for (let i = 0; i < 5; i += 1) {
          const cx = Math.round((w / 4) * i);
          ctx.fillRect(cx - 16, 0, 32, hy);
        }
        ctx.fillStyle = '#7d1e21';
        ctx.fillRect(Math.round(w * 0.18), 0, 44, 150);
        ctx.fillRect(Math.round(w * 0.82) - 44, 0, 44, 150);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(Math.round(w * 0.18) + 14, 34, 16, 20);
        ctx.fillRect(Math.round(w * 0.82) - 30, 34, 16, 20);
      } else if (this._theme === 'wisla') {
        // Dworek, wiatrak i szkuta na Wiśle
        ctx.fillStyle = '#d4c39f';
        ctx.fillRect(Math.round(w * 0.12), hy - 64, 110, 64);
        ctx.fillStyle = '#8c4b23';
        ctx.beginPath();
        ctx.moveTo(Math.round(w * 0.12) - 10, hy - 64);
        ctx.lineTo(Math.round(w * 0.12) + 55, hy - 102);
        ctx.lineTo(Math.round(w * 0.12) + 120, hy - 64);
        ctx.closePath();
        ctx.fill();
        // Wiatrak po prawej z kręcącymi się skrzydłami
        const mx = Math.round(w * 0.82);
        const my = hy - 74;
        ctx.fillStyle = '#7c5332';
        ctx.fillRect(mx - 18, hy - 86, 36, 86);
        ctx.save();
        ctx.translate(mx, my);
        ctx.rotate(this._elapsed * 0.9);
        ctx.fillStyle = '#f2e4c2';
        ctx.fillRect(-3, -44, 6, 88);
        ctx.fillRect(-44, -3, 88, 6);
        ctx.restore();
        // Szkuta płynąca po rzece
        const boatX = ((this._elapsed * 32) % (w + 140)) - 70;
        ctx.fillStyle = '#6c4223';
        ctx.fillRect(Math.round(boatX), hy + 18, 74, 16);
        ctx.fillStyle = '#f5ead0';
        ctx.fillRect(Math.round(boatX) + 32, hy - 22, 22, 36);
      } else if (this._theme === 'krakow') {
        // Sukiennice i dwie wieże Kościoła Mariackiego
        ctx.fillStyle = '#823f35';
        ctx.fillRect(Math.round(w * 0.18), hy - 78, Math.round(w * 0.64), 78);
        ctx.fillStyle = '#6a2626';
        ctx.fillRect(Math.round(w * 0.14), hy - 168, 36, 168);
        ctx.fillRect(Math.round(w * 0.82), hy - 144, 34, 144);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(Math.round(w * 0.14) + 14, hy - 188, 8, 22);
      } else if (this._theme === 'wawel') {
        // Orbity Kopernika na nocnym niebie + Kopuła Zygmuntowska
        ctx.save();
        ctx.strokeStyle = 'rgba(246, 210, 90, 0.16)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(Math.round(w * 0.5), Math.round(h * 0.34), 120, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(Math.round(w * 0.5), Math.round(h * 0.34), 190, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        // Zamek Wawel + złota kopuła
        ctx.fillStyle = '#734538';
        ctx.fillRect(Math.round(w * 0.2), hy - 84, Math.round(w * 0.6), 84);
        ctx.fillStyle = '#8d2a2b';
        ctx.fillRect(Math.round(w * 0.22), hy - 148, 42, 148);
        ctx.fillStyle = '#e5b93b';
        ctx.beginPath();
        ctx.arc(Math.round(w * 0.62), hy - 94, 28, Math.PI, 0);
        ctx.fill();
      } else if (this._theme === 'lublin') {
        // Zamek Lubelski i baszta donżon
        ctx.fillStyle = '#6f5c4e';
        ctx.fillRect(Math.round(w * 0.18), hy - 86, Math.round(w * 0.64), 86);
        ctx.fillStyle = '#8b7765';
        ctx.fillRect(Math.round(w * 0.72), hy - 146, 48, 146);
        ctx.fillStyle = '#8f2929';
        ctx.fillRect(Math.round(w * 0.72) - 4, hy - 158, 56, 14);
      } else if (this._theme === 'swiatynie') {
        // Sylwetki pięciu świątyń na horyzoncie
        const shapes = [0.14, 0.31, 0.5, 0.69, 0.85];
        shapes.forEach((rx, idx) => {
          const sx = Math.round(w * rx);
          ctx.fillStyle = idx % 2 === 0 ? '#5c4636' : '#735a44';
          ctx.fillRect(sx - 28, hy - 74, 56, 74);
          ctx.fillStyle = idx === 2 ? '#3d6347' : '#8b2f2f';
          if (idx === 0 || idx === 2) {
            ctx.beginPath();
            ctx.moveTo(sx - 32, hy - 74);
            ctx.lineTo(sx, hy - 122);
            ctx.lineTo(sx + 32, hy - 74);
            ctx.closePath();
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(sx, hy - 76, 22, Math.PI, 0);
            ctx.fill();
          }
        });
      } else if (this._theme === 'wola') {
        // Namioty szlacheckie i szopa senatorska na polu elekcyjnym
        const tents = [0.16, 0.34, 0.66, 0.84];
        tents.forEach((rx, idx) => {
          const tx = Math.round(w * rx);
          ctx.fillStyle = idx % 2 === 0 ? '#f0e2c4' : '#c84b4b';
          ctx.beginPath();
          ctx.moveTo(tx - 38, hy);
          ctx.lineTo(tx, hy - 68);
          ctx.lineTo(tx + 38, hy);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = pal.accent;
          ctx.fillRect(tx - 1, hy - 84, 3, 18);
        });
      }
    }
  };

  HistGame.Arcade = Arcade;
})();
