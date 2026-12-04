(function () {
  'use strict';

  const HistGame = window.HistGame;

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function shuffleNotEqual(arr, getKey) {
    if (arr.length <= 1) return arr.slice();
    let candidate = shuffleArray(arr);
    const sameOrder = candidate.every((item, idx) => getKey(item) === getKey(arr[idx]));
    if (sameOrder) {
      // Przesuń cyklicznie o 1, żeby na pewno nie było gotowego rozwiązania
      candidate = candidate.slice(1).concat(candidate[0]);
    }
    return candidate;
  }

  const Minigames = {
    _isOpen: false,
    _def: null,
    _onPass: null,
    _onMistake: null,
    _onClose: null,

    isOpen: function () {
      return this._isOpen;
    },

    open: function (def, callbacks) {
      if (!def) return;
      const cb = callbacks || {};
      this._def = def;
      this._onPass = cb.onPass || function () {};
      this._onMistake = cb.onMistake || function () {};
      this._onClose = cb.onClose || function () {};
      this._isOpen = true;

      const overlay = document.getElementById('minigame-overlay');
      const titleEl = document.getElementById('minigame-title');
      const subtitleEl = document.getElementById('minigame-subtitle');
      const feedbackEl = document.getElementById('minigame-feedback');

      titleEl.textContent = def.title || 'Zadanie historyczne';
      subtitleEl.textContent = def.subtitle || '';
      feedbackEl.className = 'minigame-feedback hidden';
      feedbackEl.innerHTML = '';

      if (def.type === 'quiz') {
        this._renderQuiz(def);
      } else if (def.type === 'match') {
        this._renderMatch(def);
      } else if (def.type === 'timeline') {
        this._renderTimeline(def);
      }

      overlay.classList.remove('hidden');
    },

    close: function (didPass) {
      if (!this._isOpen) return;
      this._isOpen = false;
      const overlay = document.getElementById('minigame-overlay');
      overlay.classList.add('hidden');
      const bodyEl = document.getElementById('minigame-body');
      bodyEl.innerHTML = '';

      if (didPass) {
        this._onPass();
      } else {
        this._onClose();
      }
    },

    _setFeedback: function (kind, richText) {
      const feedbackEl = document.getElementById('minigame-feedback');
      if (!richText) {
        feedbackEl.className = 'minigame-feedback hidden';
        feedbackEl.innerHTML = '';
        return;
      }
      feedbackEl.className = 'minigame-feedback ' + (kind === 'success' ? 'is-success' : 'is-hint');
      feedbackEl.innerHTML = HistGame.formatRichText(richText);
    },

    _renderQuiz: function (def) {
      const questions = def.questions || [];
      let currentIdx = 0;

      const renderQuestion = () => {
        const q = questions[currentIdx];
        const bodyEl = document.getElementById('minigame-body');
        this._setFeedback('', '');

        if (!q) {
          this.close(true);
          return;
        }

        const total = questions.length;
        const optionsHtml = q.options
          .map(
            (opt, idx) =>
              '<button type="button" class="quiz-option" data-idx="' +
              idx +
              '">' +
              HistGame.escapeHtml(opt) +
              '</button>'
          )
          .join('');

        bodyEl.innerHTML =
          '<div class="quiz-progress">Pytanie ' +
          (currentIdx + 1) +
          ' z ' +
          total +
          '</div>' +
          '<p class="quiz-question">' +
          HistGame.formatRichText(q.question) +
          '</p>' +
          '<div class="quiz-options">' +
          optionsHtml +
          '</div>' +
          '<div class="minigame-actions-row">' +
          '<button type="button" id="btn-quiz-next" class="btn btn-gold hidden">' +
          (currentIdx + 1 < total ? 'Następne pytanie ▶' : 'Zakończ zadanie ✓') +
          '</button>' +
          '</div>';

        const optionBtns = Array.from(bodyEl.querySelectorAll('.quiz-option'));
        const nextBtn = document.getElementById('btn-quiz-next');
        let solved = false;

        optionBtns.forEach((btn) => {
          btn.addEventListener('click', () => {
            if (solved) return;
            const chosenIdx = Number(btn.getAttribute('data-idx'));
            if (chosenIdx === q.correctIndex) {
              solved = true;
              btn.classList.add('is-correct');
              optionBtns.forEach((b) => {
                b.disabled = true;
              });
              HistGame.Audio.correct();
              this._setFeedback('success', 'Brawo! ' + (q.explanation || 'Poprawna odpowiedź!'));
              nextBtn.classList.remove('hidden');
              nextBtn.focus();
            } else {
              btn.disabled = true;
              btn.classList.add('is-wrong');
              HistGame.Audio.wrong();
              this._onMistake();
              this._setFeedback(
                'hint',
                'Podpowiedź: ' + (q.hint || 'Zajrzyj do Kroniki wiedzy — znajdziesz tam odpowiedź!')
              );
            }
          });
        });

        nextBtn.addEventListener('click', () => {
          currentIdx += 1;
          if (currentIdx < total) {
            renderQuestion();
          } else {
            this.close(true);
          }
        });
      };

      renderQuestion();
    },

    _renderMatch: function (def) {
      const pairs = (def.pairs || []).map((p, idx) => ({
        id: idx,
        left: p.left,
        right: p.right
      }));
      const rightShuffled = shuffleNotEqual(pairs, (p) => p.id);

      let selectedLeft = null;
      let selectedRight = null;
      const matchedIds = new Set();
      const pairNumbers = {};
      let nextPairNum = 1;

      const bodyEl = document.getElementById('minigame-body');
      bodyEl.innerHTML =
        '<p class="match-instructions">' +
        HistGame.formatRichText(
          def.instructions || 'Kliknij lub dotknij element z lewej kolumny, a następnie pasujący opis z prawej.'
        ) +
        '</p>' +
        '<div class="match-columns">' +
        '<div class="match-col" id="match-col-left"><div class="match-col-title">' +
        HistGame.escapeHtml(def.leftTitle || 'Postać / pojęcie') +
        '</div></div>' +
        '<div class="match-col" id="match-col-right"><div class="match-col-title">' +
        HistGame.escapeHtml(def.rightTitle || 'Rola w historii') +
        '</div></div>' +
        '</div>' +
        '<div class="minigame-actions-row">' +
        '<button type="button" id="btn-match-done" class="btn btn-gold hidden">Zakończ zadanie ✓</button>' +
        '</div>';

      const leftCol = document.getElementById('match-col-left');
      const rightCol = document.getElementById('match-col-right');
      const doneBtn = document.getElementById('btn-match-done');

      const leftBtns = {};
      const rightBtns = {};

      const clearSelections = () => {
        Object.values(leftBtns).forEach((b) => b.classList.remove('is-selected', 'is-wrong'));
        Object.values(rightBtns).forEach((b) => b.classList.remove('is-selected', 'is-wrong'));
      };

      const checkPair = () => {
        if (selectedLeft === null || selectedRight === null) return;
        const lBtn = leftBtns[selectedLeft];
        const rBtn = rightBtns[selectedRight];

        if (selectedLeft === selectedRight) {
          const id = selectedLeft;
          matchedIds.add(id);
          pairNumbers[id] = nextPairNum;
          nextPairNum += 1;

          lBtn.classList.remove('is-selected');
          rBtn.classList.remove('is-selected');
          lBtn.classList.add('is-matched');
          rBtn.classList.add('is-matched');
          lBtn.disabled = true;
          rBtn.disabled = true;

          const badge = '<span class="pair-num">' + pairNumbers[id] + '</span>';
          lBtn.innerHTML = badge + '<span>' + HistGame.escapeHtml(pairs[id].left) + '</span>';
          rBtn.innerHTML = badge + '<span>' + HistGame.escapeHtml(pairs[id].right) + '</span>';

          selectedLeft = null;
          selectedRight = null;
          HistGame.Audio.correct();

          if (matchedIds.size === pairs.length) {
            this._setFeedback('success', def.successMessage || 'Świetnie! Wszystkie pary zostały połączone poprawnie.');
            doneBtn.classList.remove('hidden');
            doneBtn.focus();
          } else {
            this._setFeedback('success', 'Dobrze! Połączono parę (' + matchedIds.size + ' / ' + pairs.length + ').');
          }
        } else {
          lBtn.classList.remove('is-selected');
          rBtn.classList.remove('is-selected');
          lBtn.classList.add('is-wrong');
          rBtn.classList.add('is-wrong');
          HistGame.Audio.wrong();
          this._onMistake();
          this._setFeedback(
            'hint',
            def.wrongHint || 'To nie ta para. Spróbuj ponownie — w razie potrzeby zajrzyj do Kroniki wiedzy!'
          );
          const lRef = lBtn;
          const rRef = rBtn;
          selectedLeft = null;
          selectedRight = null;
          setTimeout(() => {
            lRef.classList.remove('is-wrong');
            rRef.classList.remove('is-wrong');
          }, 420);
        }
      };

      pairs.forEach((p) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'match-item';
        btn.textContent = p.left;
        btn.addEventListener('click', () => {
          if (matchedIds.has(p.id)) return;
          clearSelections();
          selectedLeft = selectedLeft === p.id ? null : p.id;
          if (selectedLeft !== null) btn.classList.add('is-selected');
          if (selectedRight !== null) rightBtns[selectedRight].classList.add('is-selected');
          checkPair();
        });
        leftBtns[p.id] = btn;
        leftCol.appendChild(btn);
      });

      rightShuffled.forEach((p) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'match-item';
        btn.textContent = p.right;
        btn.addEventListener('click', () => {
          if (matchedIds.has(p.id)) return;
          clearSelections();
          selectedRight = selectedRight === p.id ? null : p.id;
          if (selectedRight !== null) btn.classList.add('is-selected');
          if (selectedLeft !== null) leftBtns[selectedLeft].classList.add('is-selected');
          checkPair();
        });
        rightBtns[p.id] = btn;
        rightCol.appendChild(btn);
      });

      doneBtn.addEventListener('click', () => this.close(true));
    },

    _renderTimeline: function (def) {
      const sorted = (def.events || []).slice().sort((a, b) => a.year - b.year);
      let currentOrder = shuffleNotEqual(sorted, (e) => e.id);
      const lockedIndices = new Set();
      const misplacedIndices = new Set();
      let allSolved = false;

      const bodyEl = document.getElementById('minigame-body');
      bodyEl.innerHTML =
        '<p class="match-instructions">' +
        HistGame.formatRichText(
          def.instructions || 'Ułóż wydarzenia od najdawniejszego (u góry) do najpóźniejszego (na dole).'
        ) +
        '</p>' +
        '<div id="timeline-list" class="timeline-list"></div>' +
        '<div class="minigame-actions-row">' +
        '<button type="button" id="btn-timeline-check" class="btn btn-crimson">Sprawdź kolejność</button>' +
        '<button type="button" id="btn-timeline-done" class="btn btn-gold hidden">Zakończ zadanie ✓</button>' +
        '</div>';

      const listEl = document.getElementById('timeline-list');
      const checkBtn = document.getElementById('btn-timeline-check');
      const doneBtn = document.getElementById('btn-timeline-done');

      const findNextUnlocked = (startIdx, dir) => {
        let i = startIdx + dir;
        while (i >= 0 && i < currentOrder.length) {
          if (!lockedIndices.has(i)) return i;
          i += dir;
        }
        return -1;
      };

      const drawList = () => {
        listEl.innerHTML = '';
        currentOrder.forEach((ev, idx) => {
          const isLocked = lockedIndices.has(idx);
          const isMisplaced = misplacedIndices.has(idx);

          const card = document.createElement('div');
          card.className = 'timeline-card' + (isLocked ? ' is-locked' : '') + (isMisplaced ? ' is-misplaced' : '');

          const pos = document.createElement('div');
          pos.className = 'timeline-pos';
          pos.textContent = (idx + 1) + '.';

          const info = document.createElement('div');
          info.className = 'timeline-info';
          const title = document.createElement('div');
          title.className = 'timeline-event-title';
          title.textContent = ev.title;
          info.appendChild(title);

          if (isLocked || allSolved) {
            const yearBadge = document.createElement('span');
            yearBadge.className = 'timeline-year-badge';
            yearBadge.textContent = ev.yearLabel || String(ev.year) + ' r.';
            info.appendChild(yearBadge);
          }

          const controls = document.createElement('div');
          controls.className = 'timeline-controls';

          const upTarget = findNextUnlocked(idx, -1);
          const downTarget = findNextUnlocked(idx, 1);

          const upBtn = document.createElement('button');
          upBtn.type = 'button';
          upBtn.className = 'btn btn-subtle btn-sm timeline-move-btn';
          upBtn.setAttribute('aria-label', 'Przesuń wyżej: ' + ev.title);
          upBtn.textContent = '▲';
          upBtn.disabled = isLocked || allSolved || upTarget < 0;
          upBtn.addEventListener('click', () => {
            if (upTarget < 0) return;
            const tmp = currentOrder[idx];
            currentOrder[idx] = currentOrder[upTarget];
            currentOrder[upTarget] = tmp;
            misplacedIndices.clear();
            drawList();
          });

          const downBtn = document.createElement('button');
          downBtn.type = 'button';
          downBtn.className = 'btn btn-subtle btn-sm timeline-move-btn';
          downBtn.setAttribute('aria-label', 'Przesuń niżej: ' + ev.title);
          downBtn.textContent = '▼';
          downBtn.disabled = isLocked || allSolved || downTarget < 0;
          downBtn.addEventListener('click', () => {
            if (downTarget < 0) return;
            const tmp = currentOrder[idx];
            currentOrder[idx] = currentOrder[downTarget];
            currentOrder[downTarget] = tmp;
            misplacedIndices.clear();
            drawList();
          });

          controls.appendChild(upBtn);
          controls.appendChild(downBtn);

          card.appendChild(pos);
          card.appendChild(info);
          card.appendChild(controls);
          listEl.appendChild(card);
        });
      };

      checkBtn.addEventListener('click', () => {
        misplacedIndices.clear();
        let wrongCount = 0;

        currentOrder.forEach((ev, idx) => {
          if (ev.id === sorted[idx].id) {
            lockedIndices.add(idx);
          } else {
            misplacedIndices.add(idx);
            wrongCount += 1;
          }
        });

        if (wrongCount === 0) {
          allSolved = true;
          HistGame.Audio.correct();
          this._setFeedback(
            'success',
            def.successMessage || 'Wspaniale! Znasz już dokładną kolejność wydarzeń na osi czasu.'
          );
          checkBtn.classList.add('hidden');
          doneBtn.classList.remove('hidden');
          drawList();
          doneBtn.focus();
        } else {
          HistGame.Audio.wrong();
          this._onMistake();
          this._setFeedback(
            'hint',
            def.wrongHint ||
              'Zielone wydarzenia są już na dobrych miejscach! Popraw podświetlone na żółto i sprawdź ponownie (możesz zajrzeć do Kroniki).'
          );
          drawList();
        }
      });

      doneBtn.addEventListener('click', () => this.close(true));
      drawList();
    }
  };

  HistGame.Minigames = Minigames;
})();
