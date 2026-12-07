(function () {
  'use strict';

  const HistGame = window.HistGame;

  let zoneTimer = null;
  let touchForced = null; // null = auto media query, true = forced on, false = forced off

  const UI = {
    _callbacks: {},
    _dialogueState: null,
    _currentLevel: null,

    init: function (callbacks) {
      this._callbacks = callbacks || {};
      this._renderHeroPreviews();
      this._bindEvents();
      if (HistGame.Speech && typeof HistGame.Speech.onStateChange === 'function') {
        HistGame.Speech.onStateChange((speaking) => {
          this.syncDialogueSpeechUi(speaking);
        });
      }
      if (HistGame.Speech && typeof HistGame.Speech.onVoicesChange === 'function') {
        HistGame.Speech.onVoicesChange(() => {
          if (this.isVoiceSettingsOpen()) {
            this.renderVoiceSettings();
          }
        });
      }
      if (HistGame.SkinEditor && typeof HistGame.SkinEditor.init === 'function') {
        HistGame.SkinEditor.init({
          onSaved: () => {
            this._renderHeroPreviews();
            this._updateGenderButtons();
          }
        });
      }
      this.syncAudioButtons();
      this.syncDialogueSpeechUi(false);
    },

    _renderHeroPreviews: function () {
      const drawPreview = (canvasId, spriteId) => {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const sprite = HistGame.Sprites.getCharacterCanvas(spriteId, 'down', 0);
        ctx.drawImage(sprite, 0, 0, 16, 16, 4, 4, 56, 56);
      };
      drawPreview('hero-boy-preview', 'hero_boy');
      drawPreview('hero-girl-preview', 'hero_girl');
    },

    _bindEvents: function () {
      const boyBtn = document.getElementById('hero-boy-btn');
      const girlBtn = document.getElementById('hero-girl-btn');

      const setGender = (gender) => {
        HistGame.Storage.setHeroGender(gender);
        HistGame.Audio.talk();
        this._updateGenderButtons();
      };

      boyBtn.addEventListener('click', () => setGender('boy'));
      girlBtn.addEventListener('click', () => setGender('girl'));

      ['btn-edit-skin', 'btn-hud-skin'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          el.addEventListener('click', () => {
            if (HistGame.SkinEditor && typeof HistGame.SkinEditor.open === 'function') {
              HistGame.SkinEditor.open(HistGame.Storage.getHeroGender());
            }
          });
        }
      });

      document.getElementById('btn-reset-save').addEventListener('click', () => {
        if (window.confirm('Czy na pewno chcesz wyczyścić wszystkie zapisane postępy i gwiazdki?')) {
          HistGame.Storage.resetAll();
          if (HistGame.Sprites && HistGame.Sprites.applyHeroSkinsFromStorage) {
            HistGame.Sprites.applyHeroSkinsFromStorage();
          }
          this._renderHeroPreviews();
          HistGame.Audio.syncFromStorage();
          if (HistGame.Speech) HistGame.Speech.syncFromStorage();
          this.syncAudioButtons();
          this.renderMenu();
        }
      });

      document.getElementById('btn-menu').addEventListener('click', () => {
        this.closeAllOverlays(false);
        if (this._callbacks.onExitToMenu) this._callbacks.onExitToMenu();
      });

      document.getElementById('btn-quests').addEventListener('click', () => {
        if (this.isQuestsOpen()) {
          this.closeQuests();
        } else {
          this.openQuests();
        }
      });

      document.getElementById('btn-chronicle').addEventListener('click', () => {
        if (this.isChronicleOpen()) {
          this.closeChronicle();
        } else {
          this.openChronicle();
        }
      });

      document.getElementById('btn-minigame-chronicle').addEventListener('click', () => {
        this.openChronicle();
      });

      document.getElementById('btn-minigame-close').addEventListener('click', () => {
        HistGame.Minigames.close(false);
      });

      document.getElementById('btn-quests-close').addEventListener('click', () => this.closeQuests());
      document.getElementById('btn-chronicle-close').addEventListener('click', () => this.closeChronicle());

      document.getElementById('btn-dialogue-next').addEventListener('click', () => {
        this.advanceDialogue();
      });

      const speakBtn = document.getElementById('btn-dialogue-speak');
      if (speakBtn) {
        speakBtn.addEventListener('click', () => {
          this.toggleSpeakCurrentDialogue();
        });
      }

      const openVoiceHandler = () => {
        this.openVoiceSettings();
      };

      ['btn-menu-voice-settings', 'btn-dialogue-voice-settings'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('click', openVoiceHandler);
      });

      const voiceCloseBtn = document.getElementById('btn-voice-close');
      if (voiceCloseBtn) {
        voiceCloseBtn.addEventListener('click', () => this.closeVoiceSettings());
      }

      const maleSelect = document.getElementById('voice-male-select');
      if (maleSelect) {
        maleSelect.addEventListener('change', (e) => {
          HistGame.Storage.setPreferredVoice('male', e.target.value);
          this.renderVoiceSettings();
        });
      }

      const femaleSelect = document.getElementById('voice-female-select');
      if (femaleSelect) {
        femaleSelect.addEventListener('change', (e) => {
          HistGame.Storage.setPreferredVoice('female', e.target.value);
          this.renderVoiceSettings();
        });
      }

      const testMaleBtn = document.getElementById('btn-test-male-voice');
      if (testMaleBtn) {
        testMaleBtn.addEventListener('click', () => {
          this._testVoiceGender('male');
        });
      }

      const testFemaleBtn = document.getElementById('btn-test-female-voice');
      if (testFemaleBtn) {
        testFemaleBtn.addEventListener('click', () => {
          this._testVoiceGender('female');
        });
      }

      const onToggleMute = () => {
        HistGame.Audio.toggleMute();
        this.syncAudioButtons();
      };

      const onToggleMusic = () => {
        HistGame.Audio.toggleMusic();
        this.syncAudioButtons();
      };

      const onToggleVoice = () => {
        this.toggleVoicePreference();
      };

      ['btn-mute', 'btn-menu-mute', 'btn-arcade-mute'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('click', onToggleMute);
      });

      ['btn-music', 'btn-menu-music', 'btn-arcade-music'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('click', onToggleMusic);
      });

      ['btn-voice', 'btn-menu-voice'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('click', onToggleVoice);
      });

      document.getElementById('btn-touch-toggle').addEventListener('click', () => {
        if (touchForced === null) {
          const currentlyShown = window.matchMedia('(pointer: coarse), (max-width: 900px)').matches;
          touchForced = !currentlyShown;
        } else {
          touchForced = !touchForced;
        }
        document.body.classList.toggle('force-touch-controls', touchForced === true);
        document.body.classList.toggle('hide-touch-controls', touchForced === false);
      });

      document.getElementById('btn-replay-level').addEventListener('click', () => {
        this.closeVictory();
        if (this._currentLevel && this._callbacks.onStartLevel) {
          this._callbacks.onStartLevel(this._currentLevel.id, true);
        }
      });

      const victoryArcadeBtn = document.getElementById('btn-victory-arcade');
      if (victoryArcadeBtn) {
        victoryArcadeBtn.addEventListener('click', () => {
          this.closeVictory();
          if (this._currentLevel && this._callbacks.onStartArcade) {
            this._callbacks.onStartArcade(this._currentLevel.id);
          }
        });
      }

      document.getElementById('btn-victory-menu').addEventListener('click', () => {
        this.closeVictory();
        if (this._callbacks.onExitToMenu) this._callbacks.onExitToMenu();
      });
    },

    _updateGenderButtons: function () {
      const gender = HistGame.Storage.getHeroGender();
      const boyBtn = document.getElementById('hero-boy-btn');
      const girlBtn = document.getElementById('hero-girl-btn');
      boyBtn.classList.toggle('is-selected', gender === 'boy');
      boyBtn.setAttribute('aria-pressed', gender === 'boy' ? 'true' : 'false');
      girlBtn.classList.toggle('is-selected', gender === 'girl');
      girlBtn.setAttribute('aria-pressed', gender === 'girl' ? 'true' : 'false');
    },

    syncMuteButton: function () {
      this.syncAudioButtons();
    },

    toggleVoicePreference: function () {
      if (!HistGame.Speech) return false;
      const enabled = HistGame.Speech.toggleEnabled();
      this.syncAudioButtons();
      if (enabled && this._dialogueState && HistGame.Speech.isSupported() && !HistGame.Audio.isMuted()) {
        HistGame.Speech.speak(this._dialogueState.pages[this._dialogueState.index], this._dialogueState.npc);
      }
      return enabled;
    },

    syncAudioButtons: function () {
      const muted = HistGame.Audio.isMuted();
      const musicMuted = muted || HistGame.Audio.isMusicMuted();
      const trackTitle = HistGame.Audio.getCurrentTrackTitle ? HistGame.Audio.getCurrentTrackTitle() : '';

      const speech = HistGame.Speech;
      const voiceSupported = speech ? speech.isSupported() : false;
      const voiceOn = Boolean(voiceSupported && !muted && speech.isEnabled());

      ['btn-mute', 'btn-menu-mute', 'btn-arcade-mute'].forEach((id) => {
        const btn = document.getElementById(id);
        if (!btn) return;
        btn.textContent = muted ? '🔇' : '🔊';
        btn.classList.toggle('is-muted', muted);
        btn.setAttribute('aria-pressed', muted ? 'true' : 'false');
        btn.title = muted ? 'Włącz wszystkie dźwięki' : 'Wycisz wszystkie dźwięki';
      });

      ['btn-music', 'btn-menu-music', 'btn-arcade-music'].forEach((id) => {
        const btn = document.getElementById(id);
        if (!btn) return;
        btn.textContent = '🎵';
        btn.classList.toggle('is-muted', musicMuted);
        btn.setAttribute('aria-pressed', musicMuted ? 'true' : 'false');
        if (musicMuted) {
          btn.title = trackTitle
            ? 'Włącz muzykę w tle (N) — ' + trackTitle
            : 'Włącz muzykę w tle (N)';
        } else {
          btn.title = trackTitle
            ? 'Wycisz muzykę w tle (N) — Teraz gra: ' + trackTitle
            : 'Wycisz muzykę w tle (N)';
        }
      });

      ['btn-voice', 'btn-menu-voice'].forEach((id) => {
        const btn = document.getElementById(id);
        if (!btn) return;
        btn.textContent = '🗣️';
        if (!voiceSupported) {
          btn.disabled = true;
          btn.classList.add('is-muted');
          btn.setAttribute('aria-pressed', 'false');
          btn.title = 'Twoja przeglądarka nie obsługuje syntezatora mowy';
          return;
        }
        btn.disabled = false;
        btn.classList.toggle('is-muted', !voiceOn);
        btn.setAttribute('aria-pressed', voiceOn ? 'true' : 'false');
        btn.title = voiceOn
          ? 'Wyłącz automatyczne czytanie rozmów (L)'
          : 'Włącz automatyczne czytanie rozmów (L)';
      });

      ['btn-menu-voice-settings', 'btn-dialogue-voice-settings'].forEach((id) => {
        const btn = document.getElementById(id);
        if (!btn) return;
        btn.classList.toggle('hidden', !voiceSupported);
        btn.disabled = !voiceSupported;
      });
    },

    showScreen: function (screenName) {
      document.getElementById('screen-menu').classList.toggle('hidden', screenName !== 'menu');
      document.getElementById('screen-game').classList.toggle('hidden', screenName !== 'game');
      const arcadeEl = document.getElementById('screen-arcade');
      if (arcadeEl) arcadeEl.classList.toggle('hidden', screenName !== 'arcade');
      if (screenName === 'menu') {
        HistGame.Audio.playMenuMusic();
        this.syncAudioButtons();
        this.renderMenu();
      }
    },

    renderMenu: function () {
      this._updateGenderButtons();
      const totalPtsEl = document.getElementById('menu-total-points');
      if (totalPtsEl) {
        const totalPoints =
          HistGame.Storage && typeof HistGame.Storage.getTotalArcadePoints === 'function'
            ? HistGame.Storage.getTotalArcadePoints()
            : 0;
        totalPtsEl.textContent = '🏆 Suma punktów: ' + totalPoints + ' pkt';
      }

      const list = document.getElementById('level-list');
      list.innerHTML = '';

      HistGame.levels.forEach((lvl) => {
        const progress = HistGame.Storage.getLevelProgress(lvl.id);
        const starsHtml = [1, 2, 3]
          .map((n) =>
            n <= (progress.bestStars || 0)
              ? '<span>★</span>'
              : '<span class="star-empty">☆</span>'
          )
          .join('');

        const hasSaved = Boolean(progress.inProgress);
        const unlockedEntries = (progress.unlockedChronicleIds || []).length;
        const totalEntries = (lvl.chronicle || []).length;

        const arcadeSummary =
          HistGame.Arcade && typeof HistGame.Arcade.getMasterySummary === 'function'
            ? HistGame.Arcade.getMasterySummary(lvl)
            : { masteredCount: 0, totalCount: 0, bestScore: 0, bestMedal: '', totalPoints: 0 };
        const medalEmoji =
          arcadeSummary.bestMedal === 'gold'
            ? '🥇'
            : arcadeSummary.bestMedal === 'silver'
            ? '🥈'
            : arcadeSummary.bestMedal === 'bronze'
            ? '🥉'
            : '🏆';
        const arcadeMetaHtml =
          '<span>🎮 Opanowane: ' +
          arcadeSummary.masteredCount +
          ' / ' +
          arcadeSummary.totalCount +
          '</span>' +
          (arcadeSummary.totalPoints > 0
            ? '<span>⭐ Punkty: ' + arcadeSummary.totalPoints + ' pkt</span>'
            : '') +
          (arcadeSummary.bestScore > 0
            ? '<span>' + medalEmoji + ' Rekord: ' + arcadeSummary.bestScore + ' pkt</span>'
            : '');

        const card = document.createElement('article');
        card.className = 'level-card';
        card.innerHTML =
          '<div class="level-card-top">' +
          '<div>' +
          '<span class="level-era">' +
          HistGame.escapeHtml(lvl.era || 'Historia Polski') +
          '</span>' +
          '<h3>' +
          HistGame.escapeHtml(lvl.title) +
          '</h3>' +
          '</div>' +
          '<div class="level-stars" aria-label="Najlepszy wynik: ' +
          (progress.bestStars || 0) +
          ' z 3 gwiazdek">' +
          starsHtml +
          '</div>' +
          '</div>' +
          '<p class="level-desc">' +
          HistGame.escapeHtml(lvl.description || '') +
          '</p>' +
          '<div class="level-meta">' +
          '<span>🗺️ Misje: ' +
          (lvl.quests || []).length +
          '</span>' +
          '<span>📖 Kronika: ' +
          unlockedEntries +
          ' / ' +
          totalEntries +
          '</span>' +
          (progress.completed ? '<span>✅ Ukończono</span>' : '<span>✨ Gotowy do odkrycia</span>') +
          arcadeMetaHtml +
          '</div>' +
          '<div class="level-actions"></div>';

        const actions = card.querySelector('.level-actions');

        if (hasSaved) {
          const contBtn = document.createElement('button');
          contBtn.type = 'button';
          contBtn.className = 'btn btn-gold';
          contBtn.id = 'btn-continue-' + lvl.id;
          contBtn.textContent = 'Kontynuuj przygodę ▶';
          contBtn.addEventListener('click', () => {
            if (this._callbacks.onStartLevel) this._callbacks.onStartLevel(lvl.id, false);
          });

          const restartBtn = document.createElement('button');
          restartBtn.type = 'button';
          restartBtn.className = 'btn btn-wood';
          restartBtn.id = 'btn-restart-' + lvl.id;
          restartBtn.textContent = 'Zacznij od nowa';
          restartBtn.addEventListener('click', () => {
            if (this._callbacks.onStartLevel) this._callbacks.onStartLevel(lvl.id, true);
          });

          actions.appendChild(contBtn);
          actions.appendChild(restartBtn);
        } else {
          const playBtn = document.createElement('button');
          playBtn.type = 'button';
          playBtn.className = 'btn btn-gold';
          playBtn.id = 'btn-play-' + lvl.id;
          playBtn.textContent = progress.completed ? 'Zagraj ponownie ▶' : 'Rozpocznij lekcję ▶';
          playBtn.addEventListener('click', () => {
            if (this._callbacks.onStartLevel) this._callbacks.onStartLevel(lvl.id, true);
          });
          actions.appendChild(playBtn);
        }

        const arcadeBtn = document.createElement('button');
        arcadeBtn.type = 'button';
        arcadeBtn.className = 'btn btn-crimson';
        arcadeBtn.id = 'btn-arcade-' + lvl.id;
        arcadeBtn.textContent = '🎮 Gry zręcznościowe';
        arcadeBtn.addEventListener('click', () => {
          if (this._callbacks.onStartArcade) this._callbacks.onStartArcade(lvl.id);
        });
        actions.appendChild(arcadeBtn);

        list.appendChild(card);
      });

      // Zapowiedź miejsca na kolejną lekcję z podręcznika
      const nextNum = HistGame.levels.length + 1;
      const placeholder = document.createElement('article');
      placeholder.className = 'level-card is-placeholder';
      placeholder.innerHTML =
        '<div class="level-card-top">' +
        '<div>' +
        '<span class="level-era">Kolejny rozdział</span>' +
        '<h3>Poziom ' +
        nextNum +
        ' — Miejsce na kolejną lekcję z książki</h3>' +
        '</div>' +
        '<div class="level-stars" aria-hidden="true">🔒</div>' +
        '</div>' +
        '<p class="level-desc">Gdy przygotujesz notatki z następnego tematu w podręczniku, wystarczy dodać plik poziomu w katalogu <code>levels/</code> (na podstawie szablonu <code>_template-level.js</code>).</p>';
      list.appendChild(placeholder);
    },

    setLevel: function (level) {
      this._currentLevel = level;
      this.updateHud(level);
    },

    updateHud: function (level) {
      const lvl = level || this._currentLevel;
      if (!lvl) return;

      const qs = HistGame.QuestSystem;
      document.getElementById('hud-level-title').textContent = lvl.title;
      document.getElementById('hud-progress').textContent =
        'Misje: ' + qs.getCompletedCount() + '/' + qs.getTotalQuestCount();
      document.getElementById('hud-active-quest-text').textContent = qs.getActiveQuestSummary();

      const badge = document.getElementById('chronicle-badge');
      if (qs.unreadChronicleCount > 0) {
        badge.textContent = String(qs.unreadChronicleCount);
        badge.classList.remove('hidden');
      } else {
        badge.classList.add('hidden');
      }

      // Pasek ekwipunku
      const invEl = document.getElementById('hud-inventory');
      invEl.innerHTML = '';
      if (qs.inventory.length === 0) {
        invEl.classList.add('hidden');
      } else {
        invEl.classList.remove('hidden');
        qs.inventory.forEach((itemId) => {
          const itemDef = (lvl.items || []).find((it) => it.id === itemId);
          if (!itemDef) return;
          const chip = document.createElement('div');
          chip.className = 'inv-chip';
          const img = document.createElement('img');
          img.className = 'pixel-img';
          img.src = HistGame.Sprites.getItemDataUrl(itemDef.icon);
          img.alt = '';
          const span = document.createElement('span');
          span.textContent = itemDef.name;
          chip.appendChild(img);
          chip.appendChild(span);
          invEl.appendChild(chip);
        });
      }
    },

    updateActionButton: function (label, highlight) {
      const btn = document.getElementById('btn-action');
      if (!btn) return;
      btn.textContent = label || 'Działaj';
      btn.classList.toggle('is-highlight', Boolean(highlight));
    },

    showZoneBanner: function (name) {
      const el = document.getElementById('zone-banner');
      if (!el || !name) return;
      el.textContent = name;
      el.classList.remove('hidden');
      if (zoneTimer) clearTimeout(zoneTimer);
      zoneTimer = setTimeout(() => {
        el.classList.add('hidden');
      }, 2500);
    },

    showToast: function (message, kind) {
      const container = document.getElementById('toast-container');
      if (!container || !message) return;
      const toast = document.createElement('div');
      toast.className = 'toast' + (kind === 'success' ? ' is-success' : '');
      toast.textContent = message;
      container.appendChild(toast);
      setTimeout(() => {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 3400);
    },

    /* DIALOGI */
    isDialogueOpen: function () {
      return Boolean(this._dialogueState);
    },

    showDialogue: function (npc, pages, onDone) {
      if (HistGame.Speech) HistGame.Speech.stop();
      const safePages = Array.isArray(pages) && pages.length > 0 ? pages : ['Witaj, wędrowcze!'];
      this._dialogueState = {
        npc: npc,
        pages: safePages,
        index: 0,
        onDone: onDone || function () {}
      };

      const overlay = document.getElementById('dialogue-overlay');
      const portrait = document.getElementById('dialogue-portrait');
      const speaker = document.getElementById('dialogue-speaker');
      const role = document.getElementById('dialogue-role');

      portrait.src = HistGame.Sprites.getPortraitDataUrl(npc.sprite || 'wedrowiec');
      portrait.alt = npc.name || 'Postać';
      speaker.textContent = npc.name || 'Postać';
      role.textContent = npc.role || '';

      overlay.classList.remove('hidden');
      this.syncDialogueSpeechUi(false);
      this._renderDialoguePage();
    },

    _renderDialoguePage: function () {
      const st = this._dialogueState;
      if (!st) return;
      const textEl = document.getElementById('dialogue-text');
      const pageEl = document.getElementById('dialogue-page');
      const nextBtn = document.getElementById('btn-dialogue-next');

      const rawPage = st.pages[st.index];
      textEl.innerHTML = HistGame.formatRichText(rawPage);
      pageEl.textContent = (st.index + 1) + ' / ' + st.pages.length;
      nextBtn.textContent = st.index + 1 < st.pages.length ? 'Dalej ▶' : 'Zamknij ✓';

      const speech = HistGame.Speech;
      if (speech && speech.isSupported() && speech.isEnabled() && !HistGame.Audio.isMuted()) {
        const started = speech.speak(rawPage, st.npc);
        if (!started) {
          HistGame.Audio.talk();
        }
      } else {
        if (speech) speech.stop();
        HistGame.Audio.talk();
      }
    },

    toggleSpeakCurrentDialogue: function () {
      const st = this._dialogueState;
      const speech = HistGame.Speech;
      if (!st || !speech || !speech.isSupported()) return;

      if (speech.isSpeaking()) {
        speech.stop();
        this.syncDialogueSpeechUi(false);
        return;
      }

      if (HistGame.Audio && HistGame.Audio.isMuted()) {
        HistGame.Audio.toggleMute();
        this.syncAudioButtons();
      }
      speech.speak(st.pages[st.index], st.npc, { force: true });
    },

    syncDialogueSpeechUi: function (isSpeaking) {
      const overlay = document.getElementById('dialogue-overlay');
      const box = overlay ? overlay.querySelector('.dialogue-box') : null;
      const speakBtn = document.getElementById('btn-dialogue-speak');
      const supported = Boolean(HistGame.Speech && HistGame.Speech.isSupported());
      const active = Boolean(isSpeaking && this._dialogueState);

      if (box) {
        box.classList.toggle('is-speaking', active);
      }
      if (speakBtn) {
        speakBtn.classList.toggle('hidden', !supported);
        speakBtn.classList.toggle('is-speaking', active);
        speakBtn.textContent = active ? '⏹ Zatrzymaj' : '🗣️ Odsłuchaj';
        speakBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
      }
    },

    advanceDialogue: function () {
      const st = this._dialogueState;
      if (!st) return;
      if (st.index + 1 < st.pages.length) {
        st.index += 1;
        this._renderDialoguePage();
      } else {
        const done = st.onDone;
        if (HistGame.Speech) HistGame.Speech.stop();
        this._dialogueState = null;
        this.syncDialogueSpeechUi(false);
        document.getElementById('dialogue-overlay').classList.add('hidden');
        done();
      }
    },

    closeDialogueImmediate: function () {
      if (HistGame.Speech) HistGame.Speech.stop();
      if (!this._dialogueState) return;
      this._dialogueState = null;
      this.syncDialogueSpeechUi(false);
      document.getElementById('dialogue-overlay').classList.add('hidden');
    },

    /* DZIENNIK MISJI */
    isQuestsOpen: function () {
      return !document.getElementById('quests-overlay').classList.contains('hidden');
    },

    openQuests: function () {
      if (!this._currentLevel) return;
      const body = document.getElementById('quests-body');
      const qs = HistGame.QuestSystem;
      const quests = this._currentLevel.quests || [];

      const statusLabels = {
        active: ['W trakcie', 'is-active'],
        ready_to_turn_in: ['Gotowa do oddania!', 'is-available'],
        available: ['Dostępna', 'is-available'],
        completed: ['Ukończona ✓', 'is-done'],
        locked: ['Zablokowana', 'is-locked']
      };

      const html = quests
        .map((q) => {
          const st = qs.getQuestState(q.id);
          const [label, cls] = statusLabels[st] || ['Nieznana', 'is-locked'];
          const cardCls =
            'quest-card' +
            (st === 'completed' ? ' is-completed' : st === 'locked' ? ' is-locked' : '');

          const stepsHtml =
            st !== 'locked' && q.steps && q.steps.length > 0
              ? '<ul class="quest-steps">' +
                q.steps
                  .map((s) => {
                    const done = qs.isStepDone(s.id) || st === 'completed';
                    return (
                      '<li class="' +
                      (done ? 'is-done' : '') +
                      '">' +
                      HistGame.escapeHtml(s.description) +
                      '</li>'
                    );
                  })
                  .join('') +
                '</ul>'
              : '';

          const giver = (this._currentLevel.npcs || []).find((n) => n.id === q.giverNpcId);
          const giverHint =
            st === 'available' || st === 'ready_to_turn_in'
              ? '<p class="modal-subtitle">Rozmawiaj z: <strong>' +
                HistGame.escapeHtml(giver ? giver.name : q.giverNpcId) +
                '</strong></p>'
              : '';

          return (
            '<article class="' +
            cardCls +
            '">' +
            '<div class="quest-card-head">' +
            '<h3>' +
            HistGame.escapeHtml(q.title) +
            '</h3>' +
            '<span class="quest-status-pill ' +
            cls +
            '">' +
            label +
            '</span>' +
            '</div>' +
            '<p>' +
            HistGame.escapeHtml(st === 'locked' ? 'Ukończ wcześniejsze misje, aby odblokować to zadanie.' : q.summary) +
            '</p>' +
            giverHint +
            stepsHtml +
            '</article>'
          );
        })
        .join('');

      body.innerHTML = '<div class="quest-list">' + html + '</div>';
      document.getElementById('quests-overlay').classList.remove('hidden');
    },

    closeQuests: function () {
      document.getElementById('quests-overlay').classList.add('hidden');
    },

    /* KRONIKA WIEDZY */
    isChronicleOpen: function () {
      return !document.getElementById('chronicle-overlay').classList.contains('hidden');
    },

    openChronicle: function () {
      if (!this._currentLevel) return;
      const qs = HistGame.QuestSystem;
      qs.markChronicleRead();
      this.updateHud(this._currentLevel);

      const entries = this._currentLevel.chronicle || [];
      const unlocked = qs.unlockedChronicleIds;

      document.getElementById('chronicle-stats').textContent =
        'Odkryte wpisy: ' + unlocked.length + ' / ' + entries.length;

      const body = document.getElementById('chronicle-body');
      body.innerHTML = entries
        .map((entry) => {
          const isUnlocked = unlocked.includes(entry.id);
          if (!isUnlocked) {
            return (
              '<article class="chronicle-entry is-locked">' +
              '<span class="chronicle-year">???</span>' +
              '<h3>Nieodkryty wpis</h3>' +
              '<p>' +
              HistGame.escapeHtml(entry.lockedHint || 'Wykonuj misje i rozmawiaj z postaciami, aby odblokować ten fakt.') +
              '</p>' +
              '</article>'
            );
          }

          return (
            '<article class="chronicle-entry">' +
            '<span class="chronicle-year">' +
            HistGame.escapeHtml(entry.year || 'Historia') +
            '</span>' +
            '<h3>' +
            HistGame.escapeHtml(entry.title) +
            '</h3>' +
            '<p>' +
            HistGame.formatRichText(entry.text) +
            '</p>' +
            '</article>'
          );
        })
        .join('');

      document.getElementById('chronicle-overlay').classList.remove('hidden');
    },

    closeChronicle: function () {
      document.getElementById('chronicle-overlay').classList.add('hidden');
    },

    /* EKRAN ZWYCIĘSTWA */
    isVictoryOpen: function () {
      return !document.getElementById('victory-overlay').classList.contains('hidden');
    },

    showVictory: function (level) {
      const qs = HistGame.QuestSystem;
      const stars = qs.computeStars();
      const score = Math.max(0, 10 - qs.mistakes);
      HistGame.Storage.completeLevel(level.id, stars, score, 10, qs.unlockedChronicleIds);
      HistGame.Audio.levelWin();

      document.getElementById('victory-level-name').textContent = level.title + ' (' + level.era + ')';

      const starsHtml = [1, 2, 3]
        .map((n, idx) => {
          const filled = n <= stars;
          return (
            '<span class="star-pop" style="animation-delay:' +
            idx * 0.12 +
            's">' +
            (filled ? '★' : '☆') +
            '</span>'
          );
        })
        .join('');
      document.getElementById('victory-stars').innerHTML = starsHtml;

      document.getElementById('victory-stats').innerHTML =
        '<span class="stat-item">Ukończone misje: <strong>' +
        qs.getCompletedCount() +
        '/' +
        qs.getTotalQuestCount() +
        '</strong></span>' +
        '<span class="stat-item">Wpisy w Kronice: <strong>' +
        qs.unlockedChronicleIds.length +
        '/' +
        (level.chronicle || []).length +
        '</strong></span>' +
        '<span class="stat-item">Pomyłki w zadaniach: <strong>' +
        qs.mistakes +
        '</strong></span>';

      const factsEl = document.getElementById('victory-facts');
      const facts = (level.chronicle || []).filter((c) => qs.unlockedChronicleIds.includes(c.id));
      factsEl.innerHTML = facts
        .map(
          (f) =>
            '<li><strong>' +
            HistGame.escapeHtml(f.year) +
            ' — ' +
            HistGame.escapeHtml(f.title) +
            ':</strong> ' +
            HistGame.formatRichText(f.shortRecap || f.text) +
            '</li>'
        )
        .join('');

      document.getElementById('victory-overlay').classList.remove('hidden');
    },

    closeVictory: function () {
      document.getElementById('victory-overlay').classList.add('hidden');
    },

    /* USTAWIENIA GŁOSÓW LEKTORA */
    isVoiceSettingsOpen: function () {
      const el = document.getElementById('voice-overlay');
      return Boolean(el && !el.classList.contains('hidden'));
    },

    openVoiceSettings: function () {
      this.renderVoiceSettings();
      const el = document.getElementById('voice-overlay');
      if (el) el.classList.remove('hidden');
    },

    closeVoiceSettings: function () {
      const el = document.getElementById('voice-overlay');
      if (el) el.classList.add('hidden');
    },

    _testVoiceGender: function (gender) {
      if (!HistGame.Speech || !HistGame.Speech.isSupported()) return;
      if (HistGame.Audio && HistGame.Audio.isMuted()) {
        HistGame.Audio.toggleMute();
        this.syncAudioButtons();
      }
      if (gender === 'female') {
        HistGame.Speech.speak(
          'Witaj! Jestem Dobrawa i opowiem Ci o dziejach Polski.',
          { name: 'Księżna Dobrawa', role: 'Czeska księżniczka', sprite: 'dobrawa' },
          { force: true }
        );
      } else {
        HistGame.Speech.speak(
          'Witaj w Gnieźnie! Jestem Mieszko Pierwszy z rodu Piastów.',
          { name: 'Książę Mieszko I', role: 'Władca Polski', sprite: 'mieszko' },
          { force: true }
        );
      }
    },

    renderVoiceSettings: function () {
      const speech = HistGame.Speech;
      const voices = speech && speech.getPolishVoices ? speech.getPolishVoices() : [];
      const maleSelect = document.getElementById('voice-male-select');
      const femaleSelect = document.getElementById('voice-female-select');
      const noteEl = document.getElementById('voice-status-note');

      const fillSelect = (selectEl, gender) => {
        if (!selectEl) return;
        const saved = HistGame.Storage ? HistGame.Storage.getPreferredVoice(gender) : '';
        selectEl.innerHTML = '';

        const autoOpt = document.createElement('option');
        autoOpt.value = '';
        autoOpt.textContent = 'Automatycznie (zalecane)';
        selectEl.appendChild(autoOpt);

        voices.forEach((v) => {
          const opt = document.createElement('option');
          opt.value = v.name;
          const gLabel = v.gender === 'male' ? 'męski' : v.gender === 'female' ? 'żeński' : 'nieokreślony';
          opt.textContent = v.name + ' (' + gLabel + ')';
          selectEl.appendChild(opt);
        });

        const hasSaved = saved && voices.some((v) => v.name === saved);
        selectEl.value = hasSaved ? saved : '';
      };

      fillSelect(maleSelect, 'male');
      fillSelect(femaleSelect, 'female');

      if (noteEl && speech) {
        noteEl.className = 'voice-status-note';
        const maleInfo = speech.getSelectedVoiceInfo ? speech.getSelectedVoiceInfo('male') : { voice: null, isNativeGenderMatch: false };
        const hasNativeMale = speech.hasNativePolishVoice ? speech.hasNativePolishVoice('male') : false;

        if (voices.length === 0) {
          noteEl.classList.add('is-warn');
          noteEl.textContent =
            'Twoja przeglądarka nie zgłosiła jeszcze listy polskich głosów. Upewnij się, że w systemie zainstalowano polski pakiet mowy.';
        } else if (maleInfo.isNativeGenderMatch || hasNativeMale) {
          const activeName = maleInfo.voice ? maleInfo.voice.name : 'głos męski';
          noteEl.classList.add('is-ok');
          noteEl.textContent =
            'Aktywny głos męski: ' + activeName + '. Postacie męskie i żeńskie mówią różnymi głosami.';
        } else {
          noteEl.classList.add('is-warn');
          noteEl.textContent =
            'Ta przeglądarka udostępnia tylko żeńskie głosy polskie (' +
            voices.map((v) => v.name).join(', ') +
            '). Gra automatycznie obniża ton lokalnego głosu dla męskich postaci. Pełny naturalny głos męski (Microsoft Marek) działa od razu w przeglądarce Microsoft Edge lub na telefonie z Androidem / iOS.';
        }
      }
    },

    /* EDYTOR SKINA */
    isSkinEditorOpen: function () {
      return Boolean(HistGame.SkinEditor && HistGame.SkinEditor.isOpen());
    },

    isAnyModalOpen: function () {
      return (
        this.isSkinEditorOpen() ||
        this.isVoiceSettingsOpen() ||
        this.isDialogueOpen() ||
        HistGame.Minigames.isOpen() ||
        this.isQuestsOpen() ||
        this.isChronicleOpen() ||
        this.isVictoryOpen()
      );
    },

    closeTopOverlay: function () {
      if (this.isSkinEditorOpen()) {
        HistGame.SkinEditor.close();
        return true;
      }
      if (this.isVoiceSettingsOpen()) {
        this.closeVoiceSettings();
        return true;
      }
      if (this.isChronicleOpen()) {
        this.closeChronicle();
        return true;
      }
      if (this.isQuestsOpen()) {
        this.closeQuests();
        return true;
      }
      if (this.isDialogueOpen()) {
        this.closeDialogueImmediate();
        return true;
      }
      if (HistGame.Minigames.isOpen()) {
        HistGame.Minigames.close(false);
        return true;
      }
      return false;
    },

    closeAllOverlays: function () {
      if (HistGame.SkinEditor) HistGame.SkinEditor.close();
      this.closeVoiceSettings();
      this.closeChronicle();
      this.closeQuests();
      this.closeDialogueImmediate();
      if (HistGame.Minigames.isOpen()) {
        HistGame.Minigames.close(false);
      }
      this.closeVictory();
    }
  };

  HistGame.UI = UI;
})();
