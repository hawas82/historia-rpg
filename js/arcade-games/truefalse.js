(function () {
  'use strict';

  const HistGame = typeof window !== 'undefined' ? window.HistGame : null;
  if (!HistGame || typeof HistGame.registerArcadeGame !== 'function') return;

  const STYLE_ID = 'arcade-style-truefalse';

  const CSS_TEXT = [
    '.arcade-stage-truefalse {',
    '  position: absolute;',
    '  inset: 0;',
    '  z-index: 2;',
    '  width: 100%;',
    '  height: 100%;',
    '  display: flex;',
    '  flex-direction: column;',
    '  overflow: hidden;',
    '  pointer-events: auto;',
    '}',
    '.arcade-stage-truefalse .tf-shell {',
    '  width: 100%;',
    '  height: 100%;',
    '  display: flex;',
    '  flex-direction: column;',
    '  justify-content: space-between;',
    '  align-items: center;',
    '  padding: 16px 20px 16px;',
    '  gap: 12px;',
    '  box-sizing: border-box;',
    '}',
    '.arcade-stage-truefalse .tf-arena {',
    '  flex: 1 1 auto;',
    '  min-height: 0;',
    '  width: 100%;',
    '  display: flex;',
    '  align-items: center;',
    '  justify-content: center;',
    '}',
    '.arcade-stage-truefalse .tf-card {',
    '  width: min(680px, 92%);',
    '  max-height: 100%;',
    '  overflow-y: auto;',
    '  display: flex;',
    '  flex-direction: column;',
    '  gap: 12px;',
    '  padding: 16px 22px 15px;',
    '  background: linear-gradient(180deg, #fcf5e3 0%, #f4e7ca 58%, #e8d2a4 100%);',
    '  color: #23170d;',
    '  border: 3px solid #3b2718;',
    '  border-radius: 12px;',
    '  box-shadow:',
    '    inset 0 0 0 2px #cfb079,',
    '    inset 0 0 24px rgba(139, 98, 45, 0.14),',
    '    0 12px 28px rgba(12, 7, 2, 0.56);',
    '  text-align: center;',
    '  box-sizing: border-box;',
    '  transform-origin: center bottom;',
    '  transition: transform 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease, background 0.16s ease;',
    '}',
    '.arcade-stage-truefalse .tf-card.is-hit {',
    '  background: linear-gradient(180deg, #ecfdf5 0%, #bbf7d0 100%);',
    '  border-color: #166534;',
    '  box-shadow:',
    '    inset 0 0 0 2px #86efac,',
    '    0 0 0 4px rgba(74, 222, 128, 0.52),',
    '    0 12px 28px rgba(12, 7, 2, 0.52);',
    '}',
    '.arcade-stage-truefalse .tf-card.is-hit.is-tilt-left {',
    '  transform: rotate(-1.8deg) scale(1.015);',
    '}',
    '.arcade-stage-truefalse .tf-card.is-hit.is-tilt-right {',
    '  transform: rotate(1.8deg) scale(1.015);',
    '}',
    '.arcade-stage-truefalse .tf-card.is-miss {',
    '  background: linear-gradient(180deg, #fef2f2 0%, #fecaca 100%);',
    '  border-color: #991b1b;',
    '  box-shadow:',
    '    inset 0 0 0 2px #fca5a5,',
    '    0 0 0 4px rgba(248, 113, 113, 0.5),',
    '    0 12px 28px rgba(12, 7, 2, 0.52);',
    '  animation: tfCardShake 0.34s ease;',
    '}',
    '.arcade-stage-truefalse .tf-card-badges {',
    '  display: flex;',
    '  flex-wrap: wrap;',
    '  align-items: center;',
    '  justify-content: center;',
    '  gap: 7px;',
    '}',
    '.arcade-stage-truefalse .tf-badge {',
    '  display: inline-flex;',
    '  align-items: center;',
    '  gap: 4px;',
    '  padding: 3px 10px;',
    '  border-radius: 999px;',
    '  font-family: var(--font-display, "Pixelify Sans", "Trebuchet MS", sans-serif);',
    '  font-size: 0.84rem;',
    '  font-weight: 700;',
    '  letter-spacing: 0.02em;',
    '  line-height: 1.25;',
    '  white-space: nowrap;',
    '}',
    '.arcade-stage-truefalse .tf-badge-main {',
    '  background: #3b2718;',
    '  color: #f2c94c;',
    '  border: 1px solid #d4a030;',
    '}',
    '.arcade-stage-truefalse .tf-badge-cat {',
    '  background: #fff6dc;',
    '  color: #3b2718;',
    '  border: 2px solid #b58328;',
    '}',
    '.arcade-stage-truefalse .tf-badge-retry {',
    '  background: #b45309;',
    '  color: #fef3c7;',
    '  border: 1px solid #78350f;',
    '}',
    '.arcade-stage-truefalse .tf-pair {',
    '  display: flex;',
    '  flex-direction: column;',
    '  align-items: stretch;',
    '  gap: 8px;',
    '}',
    '.arcade-stage-truefalse .tf-cue-box {',
    '  padding: 11px 16px;',
    '  background: linear-gradient(180deg, #fff9e3 0%, #f8e3a8 100%);',
    '  border: 2px solid #b58328;',
    '  border-radius: 8px;',
    '  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.78);',
    '}',
    '.arcade-stage-truefalse .tf-cue-text {',
    '  font-family: var(--font-display, "Pixelify Sans", "Trebuchet MS", sans-serif);',
    '  font-size: clamp(1.22rem, 2.7vw, 1.62rem);',
    '  font-weight: 700;',
    '  line-height: 1.24;',
    '  color: #731c1d;',
    '  overflow-wrap: break-word;',
    '  word-break: normal;',
    '}',
    '.arcade-stage-truefalse .tf-connector {',
    '  display: flex;',
    '  align-items: center;',
    '  justify-content: center;',
    '  gap: 10px;',
    '}',
    '.arcade-stage-truefalse .tf-connector-line {',
    '  height: 2px;',
    '  flex: 1;',
    '  max-width: 96px;',
    '  background: linear-gradient(90deg, transparent, #b58c52, transparent);',
    '}',
    '.arcade-stage-truefalse .tf-eq {',
    '  width: 34px;',
    '  height: 34px;',
    '  display: inline-grid;',
    '  place-items: center;',
    '  background: #3b2718;',
    '  color: #f2c94c;',
    '  border: 2px solid #d4a030;',
    '  border-radius: 999px;',
    '  font-family: var(--font-display, "Pixelify Sans", "Trebuchet MS", sans-serif);',
    '  font-size: 1.2rem;',
    '  font-weight: 700;',
    '  line-height: 1;',
    '  box-shadow: 0 2px 6px rgba(35, 23, 13, 0.25);',
    '}',
    '.arcade-stage-truefalse .tf-answer-box {',
    '  padding: 12px 16px;',
    '  background: rgba(255, 252, 243, 0.9);',
    '  border: 2px solid #cfb079;',
    '  border-radius: 8px;',
    '}',
    '.arcade-stage-truefalse .tf-answer-text {',
    '  font-family: var(--font-body, "Nunito", "Trebuchet MS", sans-serif);',
    '  font-size: clamp(1rem, 2.05vw, 1.24rem);',
    '  font-weight: 800;',
    '  line-height: 1.36;',
    '  color: #23170d;',
    '  overflow-wrap: break-word;',
    '  word-break: normal;',
    '}',
    '.arcade-stage-truefalse .tf-timer-wrap {',
    '  display: flex;',
    '  flex-direction: column;',
    '  gap: 5px;',
    '  margin-top: 2px;',
    '}',
    '.arcade-stage-truefalse .tf-timer-head {',
    '  display: flex;',
    '  align-items: center;',
    '  justify-content: space-between;',
    '  gap: 8px;',
    '  font-size: 0.85rem;',
    '  font-weight: 800;',
    '  color: #5d4732;',
    '}',
    '.arcade-stage-truefalse .tf-timer-sec {',
    '  font-family: var(--font-display, "Pixelify Sans", "Trebuchet MS", sans-serif);',
    '  font-size: 0.94rem;',
    '  color: #3b2718;',
    '}',
    '.arcade-stage-truefalse .tf-timer-track {',
    '  height: 12px;',
    '  background: #dfd0b0;',
    '  border: 2px solid #5a3b24;',
    '  border-radius: 999px;',
    '  overflow: hidden;',
    '}',
    '.arcade-stage-truefalse .tf-timer-fill {',
    '  height: 100%;',
    '  width: 100%;',
    '  border-radius: 999px;',
    '  background: linear-gradient(90deg, #2c6e49 0%, #4ade80 100%);',
    '  transition: background 0.25s ease;',
    '}',
    '.arcade-stage-truefalse .tf-timer-fill.is-warn {',
    '  background: linear-gradient(90deg, #b45309 0%, #f59e0b 100%);',
    '}',
    '.arcade-stage-truefalse .tf-timer-fill.is-urgent {',
    '  background: linear-gradient(90deg, #731c1d 0%, #ef4444 100%);',
    '}',
    '.arcade-stage-truefalse .tf-actions {',
    '  width: min(820px, 100%);',
    '  display: grid;',
    '  grid-template-columns: 1fr 84px 1fr;',
    '  align-items: stretch;',
    '  gap: 10px;',
    '  flex-shrink: 0;',
    '}',
    '.arcade-stage-truefalse .tf-hero-slot {',
    '  pointer-events: none;',
    '}',
    '.arcade-stage-truefalse .tf-btn {',
    '  display: flex;',
    '  flex-direction: column;',
    '  align-items: center;',
    '  justify-content: center;',
    '  gap: 5px;',
    '  min-height: 82px;',
    '  padding: 10px 14px;',
    '  border-radius: 10px;',
    '  border: 3px solid #3b2718;',
    '  border-bottom-width: 5px;',
    '  cursor: pointer;',
    '  text-align: center;',
    '  box-shadow: 0 6px 16px rgba(10, 6, 2, 0.48);',
    '  transition: transform 0.1s ease, filter 0.12s ease, box-shadow 0.12s ease, background 0.14s ease, border-color 0.14s ease;',
    '}',
    '.arcade-stage-truefalse .tf-btn:hover:not(:disabled) {',
    '  transform: translateY(-2px);',
    '  filter: brightness(1.03);',
    '}',
    '.arcade-stage-truefalse .tf-btn:active:not(:disabled) {',
    '  transform: translateY(1px);',
    '  border-bottom-width: 3px;',
    '}',
    '.arcade-stage-truefalse .tf-btn:disabled {',
    '  cursor: default;',
    '}',
    '.arcade-stage-truefalse .tf-btn:focus-visible {',
    '  outline: 3px solid #f2c94c;',
    '  outline-offset: 2px;',
    '}',
    '.arcade-stage-truefalse .tf-btn-false {',
    '  background: linear-gradient(180deg, #fff5f3 0%, #f3d4cd 100%);',
    '  border-color: #731c1d;',
    '  color: #4a1213;',
    '}',
    '.arcade-stage-truefalse .tf-btn-true {',
    '  background: linear-gradient(180deg, #f2fbf5 0%, #cdebd6 100%);',
    '  border-color: #1f5c3b;',
    '  color: #123824;',
    '}',
    '.arcade-stage-truefalse .tf-btn-key {',
    '  display: inline-block;',
    '  padding: 2px 9px;',
    '  border-radius: 4px;',
    '  font-family: var(--font-display, "Pixelify Sans", "Trebuchet MS", sans-serif);',
    '  font-size: 0.8rem;',
    '  font-weight: 700;',
    '  line-height: 1.2;',
    '  background: #3b2718;',
    '  color: #f2c94c;',
    '}',
    '.arcade-stage-truefalse .tf-btn-false .tf-btn-key {',
    '  background: #731c1d;',
    '  color: #fff2c2;',
    '}',
    '.arcade-stage-truefalse .tf-btn-true .tf-btn-key {',
    '  background: #1f5c3b;',
    '  color: #fff2c2;',
    '}',
    '.arcade-stage-truefalse .tf-btn-label {',
    '  font-family: var(--font-display, "Pixelify Sans", "Trebuchet MS", sans-serif);',
    '  font-size: clamp(1.04rem, 2.3vw, 1.3rem);',
    '  font-weight: 700;',
    '  line-height: 1.2;',
    '  letter-spacing: 0.02em;',
    '  white-space: nowrap;',
    '}',
    '.arcade-stage-truefalse .tf-btn.is-chosen-hit {',
    '  background: linear-gradient(180deg, #dcfce7 0%, #86efac 100%);',
    '  border-color: #166534;',
    '  color: #14532d;',
    '  box-shadow: 0 0 0 3px rgba(74, 222, 128, 0.78), 0 8px 18px rgba(10, 6, 2, 0.45);',
    '}',
    '.arcade-stage-truefalse .tf-btn.is-chosen-miss {',
    '  background: linear-gradient(180deg, #fee2e2 0%, #fca5a5 100%);',
    '  border-color: #991b1b;',
    '  color: #7f1d1d;',
    '  box-shadow: 0 0 0 3px rgba(248, 113, 113, 0.75), 0 8px 18px rgba(10, 6, 2, 0.45);',
    '  animation: tfCardShake 0.34s ease;',
    '}',
    '@keyframes tfCardShake {',
    '  0%, 100% { transform: translateX(0); }',
    '  25% { transform: translateX(-6px); }',
    '  75% { transform: translateX(6px); }',
    '}',
    '@media (max-width: 640px) {',
    '  .arcade-stage-truefalse .tf-shell {',
    '    padding: 10px 10px 12px;',
    '    gap: 8px;',
    '  }',
    '  .arcade-stage-truefalse .tf-card {',
    '    width: 100%;',
    '    padding: 12px 13px 11px;',
    '    gap: 9px;',
    '  }',
    '  .arcade-stage-truefalse .tf-badge {',
    '    font-size: 0.76rem;',
    '    padding: 2px 8px;',
    '  }',
    '  .arcade-stage-truefalse .tf-cue-box {',
    '    padding: 9px 11px;',
    '  }',
    '  .arcade-stage-truefalse .tf-cue-text {',
    '    font-size: clamp(1.1rem, 4.9vw, 1.32rem);',
    '  }',
    '  .arcade-stage-truefalse .tf-eq {',
    '    width: 28px;',
    '    height: 28px;',
    '    font-size: 1.05rem;',
    '  }',
    '  .arcade-stage-truefalse .tf-answer-box {',
    '    padding: 10px 11px;',
    '  }',
    '  .arcade-stage-truefalse .tf-answer-text {',
    '    font-size: clamp(0.95rem, 4.1vw, 1.08rem);',
    '    line-height: 1.32;',
    '  }',
    '  .arcade-stage-truefalse .tf-timer-head {',
    '    font-size: 0.8rem;',
    '  }',
    '  .arcade-stage-truefalse .tf-actions {',
    '    grid-template-columns: 1fr 56px 1fr;',
    '    gap: 6px;',
    '  }',
    '  .arcade-stage-truefalse .tf-btn {',
    '    min-height: 72px;',
    '    padding: 8px 6px;',
    '    gap: 4px;',
    '  }',
    '  .arcade-stage-truefalse .tf-btn-key {',
    '    font-size: 0.74rem;',
    '    padding: 1px 7px;',
    '  }',
    '  .arcade-stage-truefalse .tf-btn-label {',
    '    font-size: clamp(0.94rem, 4.1vw, 1.1rem);',
    '  }',
    '}'
  ].join('\n');

  let hostRef = null;
  let destroyed = false;
  let currentQ = null;
  let isTrue = true;
  let shownAnswer = '';
  let maxTime = 14;
  let timer = 14;
  let resolved = false;
  let heroDir = 'down';

  let rootEl = null;
  let cardEl = null;
  let badgeCatEl = null;
  let badgeRetryEl = null;
  let cueEl = null;
  let answerEl = null;
  let timerFillEl = null;
  let timerTextEl = null;
  let btnFalseEl = null;
  let btnTrueEl = null;
  let heroSlotEl = null;
  let onFalseClick = null;
  let onTrueClick = null;

  function ensureStyles() {
    if (typeof document === 'undefined') return;
    if (document.getElementById(STYLE_ID)) return;
    const head = document.head || document.getElementsByTagName('head')[0];
    if (!head) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = CSS_TEXT;
    head.appendChild(style);
  }

  function updateTimerDom() {
    const ratio = maxTime > 0 ? Math.max(0, Math.min(1, timer / maxTime)) : 0;
    if (timerFillEl) {
      timerFillEl.style.width = (ratio * 100).toFixed(2) + '%';
      timerFillEl.classList.toggle('is-warn', ratio <= 0.38 && ratio > 0.2);
      timerFillEl.classList.toggle('is-urgent', ratio <= 0.2);
    }
    if (timerTextEl) {
      timerTextEl.textContent = Math.max(0, Math.ceil(timer)) + ' s';
    }
  }

  function getCategoryFallback(card) {
    if (card && card.category === 'date') return { icon: '📅', label: 'DATA' };
    if (card && card.category === 'person') return { icon: '👤', label: 'POSTAĆ' };
    return { icon: '📜', label: 'POJĘCIE' };
  }

  function isOverlayBlocking() {
    if (typeof document === 'undefined') return false;
    const pauseEl = document.getElementById('arcade-pause');
    if (pauseEl && !pauseEl.classList.contains('hidden')) return true;
    const corrEl = document.getElementById('arcade-correction');
    if (corrEl && !corrEl.classList.contains('hidden')) return true;
    return false;
  }

  function loadRound(host) {
    if (destroyed || !host || typeof host.nextQuestion !== 'function') return;
    const q = host.nextQuestion({ distractorCount: 1, allowReverse: false });
    if (!q || !q.card || destroyed) return;

    currentQ = q;
    const distractorText =
      Array.isArray(q.distractors) && q.distractors[0] && q.distractors[0].text != null
        ? String(q.distractors[0].text)
        : '';
    const answerText = String(q.card.answer || '');
    const canBeFalse = Boolean(distractorText) && distractorText !== answerText;

    isTrue = canBeFalse ? Math.random() < 0.5 : true;
    shownAnswer = isTrue ? answerText : distractorText;

    maxTime = host.mode === 'practice' ? 19 : 14;
    timer = maxTime;
    resolved = false;
    heroDir = 'down';

    const catMeta = q.categoryMeta || getCategoryFallback(q.card);
    if (badgeCatEl) {
      badgeCatEl.textContent = catMeta.icon + ' ' + catMeta.label;
    }
    if (badgeRetryEl) {
      badgeRetryEl.classList.toggle('hidden', !q.isRetry);
    }
    if (cueEl) {
      cueEl.textContent = String(q.card.cue || '');
    }
    if (answerEl) {
      answerEl.textContent = shownAnswer;
    }
    if (cardEl) {
      cardEl.classList.remove('is-hit', 'is-miss', 'is-tilt-left', 'is-tilt-right');
      cardEl.scrollTop = 0;
    }
    if (btnFalseEl) {
      btnFalseEl.disabled = false;
      btnFalseEl.classList.remove('is-chosen-hit', 'is-chosen-miss');
      if (typeof btnFalseEl.blur === 'function') btnFalseEl.blur();
    }
    if (btnTrueEl) {
      btnTrueEl.disabled = false;
      btnTrueEl.classList.remove('is-chosen-hit', 'is-chosen-miss');
      if (typeof btnTrueEl.blur === 'function') btnTrueEl.blur();
    }

    updateTimerDom();
  }

  function choose(chosenTrue, host) {
    if (destroyed || resolved || !currentQ) return;
    if (isOverlayBlocking()) return;

    const activeHost = host || hostRef;
    if (!activeHost) return;

    resolved = true;
    heroDir = chosenTrue ? 'right' : 'left';

    if (btnFalseEl) btnFalseEl.disabled = true;
    if (btnTrueEl) btnTrueEl.disabled = true;

    const chosenBtn = chosenTrue ? btnTrueEl : btnFalseEl;
    const burstX = chosenTrue ? 0.72 : 0.28;
    const burstY = 0.74;
    const card = currentQ.card;

    if (Boolean(chosenTrue) === Boolean(isTrue)) {
      if (cardEl) {
        cardEl.classList.add('is-hit', chosenTrue ? 'is-tilt-right' : 'is-tilt-left');
      }
      if (chosenBtn) chosenBtn.classList.add('is-chosen-hit');
      const speedBonus = maxTime > 0 ? Math.round((timer / maxTime) * 55) : 0;
      if (typeof activeHost.recordHit === 'function') {
        activeHost.recordHit(card, {
          speedBonus: speedBonus,
          burstX: burstX,
          burstY: burstY
        });
      }
    } else {
      if (cardEl) {
        cardEl.classList.add('is-miss', chosenTrue ? 'is-tilt-right' : 'is-tilt-left');
      }
      if (chosenBtn) chosenBtn.classList.add('is-chosen-miss');
      if (typeof activeHost.recordMiss === 'function') {
        activeHost.recordMiss(card, {
          reasonText: isTrue ? 'To była PRAWDA!' : 'To był FAŁSZ! Poprawne połączenie:',
          burstX: burstX,
          burstY: burstY
        });
      }
    }
  }

  function drawArenaBanner(ctx, x, topY, groundY, bannerW, bannerH, sway, isRight, isHighlighted) {
    const poleX = Math.round(x);
    const poleTop = Math.round(topY);
    const poleBot = Math.round(groundY);

    ctx.save();
    ctx.globalAlpha = isHighlighted ? 0.88 : 0.62;

    // Drewniany drzewiec proporca
    ctx.fillStyle = '#4b301c';
    ctx.fillRect(poleX - 2, poleTop, 4, Math.max(20, poleBot - poleTop));

    // Złoty grot i poprzeczka
    ctx.fillStyle = '#f2c94c';
    ctx.beginPath();
    ctx.moveTo(poleX, poleTop - 10);
    ctx.lineTo(poleX + 5, poleTop);
    ctx.lineTo(poleX - 5, poleTop);
    ctx.closePath();
    ctx.fill();

    const barHalf = Math.round(bannerW * 0.56);
    ctx.fillStyle = '#6b472a';
    ctx.fillRect(poleX - barHalf, poleTop + 10, barHalf * 2, 4);

    // Chorągiew turniejowa (jaskółczy ogon)
    const bx = poleX - Math.round(bannerW / 2);
    const by = poleTop + 14;
    const tipInset = Math.round(bannerH * 0.24);

    ctx.fillStyle = isRight ? '#2c6e49' : '#9e2a2b';
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + bannerW, by);
    ctx.lineTo(bx + bannerW + sway, by + bannerH);
    ctx.lineTo(poleX + sway * 0.7, by + bannerH - tipInset);
    ctx.lineTo(bx + sway, by + bannerH);
    ctx.closePath();
    ctx.fill();

    // Złote obszycie proporca
    ctx.strokeStyle = isHighlighted ? '#fde047' : '#d4a030';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Symbol herbowy (krzyżyk / znak prawdy)
    const symY = by + Math.round(bannerH * 0.42);
    const symX = poleX + sway * 0.45;
    ctx.strokeStyle = '#fff5d6';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    if (isRight) {
      ctx.moveTo(symX - 6, symY);
      ctx.lineTo(symX - 1, symY + 5);
      ctx.lineTo(symX + 7, symY - 5);
    } else {
      ctx.moveTo(symX - 5, symY - 5);
      ctx.lineTo(symX + 5, symY + 5);
      ctx.moveTo(symX + 5, symY - 5);
      ctx.lineTo(symX - 5, symY + 5);
    }
    ctx.stroke();

    ctx.restore();
  }

  HistGame.registerArcadeGame({
    id: 'truefalse',
    order: 8,
    icon: '⚡',
    name: 'Prawda czy Fałsz',
    stageClass: 'arcade-stage-truefalse',
    shortDesc: 'Błyskawicznie oceń, czy połączenie faktów jest prawdziwe',
    controlsHint: 'Wybierz: ◀ / A — ❌ Fałsz albo D / ▶ — ✅ Prawda (lub kliknij przycisk poniżej).',

    start: function (host) {
      destroyed = false;
      hostRef = host || null;
      currentQ = null;
      isTrue = true;
      shownAnswer = '';
      maxTime = host && host.mode === 'practice' ? 19 : 14;
      timer = maxTime;
      resolved = false;
      heroDir = 'down';

      ensureStyles();

      if (typeof document !== 'undefined' && host && host.container) {
        const container = host.container;
        container.innerHTML =
          '<div class="tf-shell">' +
            '<div class="tf-arena">' +
              '<article class="tf-card" role="region" aria-live="polite">' +
                '<div class="tf-card-badges">' +
                  '<span class="tf-badge tf-badge-main">⚡ PRAWDA CZY FAŁSZ?</span>' +
                  '<span class="tf-badge tf-badge-cat">📜 POJĘCIE</span>' +
                  '<span class="tf-badge tf-badge-retry hidden">↻ POWTÓRKA</span>' +
                '</div>' +
                '<div class="tf-pair">' +
                  '<div class="tf-cue-box"><div class="tf-cue-text"></div></div>' +
                  '<div class="tf-connector" aria-hidden="true">' +
                    '<span class="tf-connector-line"></span>' +
                    '<span class="tf-eq">=</span>' +
                    '<span class="tf-connector-line"></span>' +
                  '</div>' +
                  '<div class="tf-answer-box"><div class="tf-answer-text"></div></div>' +
                '</div>' +
                '<div class="tf-timer-wrap" aria-label="Pozostały czas">' +
                  '<div class="tf-timer-head">' +
                    '<span class="tf-timer-label">⏳ Czas na decyzję</span>' +
                    '<span class="tf-timer-sec">14 s</span>' +
                  '</div>' +
                  '<div class="tf-timer-track">' +
                    '<div class="tf-timer-fill"></div>' +
                  '</div>' +
                '</div>' +
              '</article>' +
            '</div>' +
            '<div class="tf-actions">' +
              '<button type="button" class="tf-btn tf-btn-false" aria-label="Fałsz — klawisz A lub strzałka w lewo">' +
                '<span class="tf-btn-key">◀ A</span>' +
                '<span class="tf-btn-label">❌ FAŁSZ</span>' +
              '</button>' +
              '<div class="tf-hero-slot" aria-hidden="true"></div>' +
              '<button type="button" class="tf-btn tf-btn-true" aria-label="Prawda — klawisz D lub strzałka w prawo">' +
                '<span class="tf-btn-key">D ▶</span>' +
                '<span class="tf-btn-label">✅ PRAWDA</span>' +
              '</button>' +
            '</div>' +
          '</div>';

        rootEl = container.querySelector('.tf-shell');
        cardEl = container.querySelector('.tf-card');
        badgeCatEl = container.querySelector('.tf-badge-cat');
        badgeRetryEl = container.querySelector('.tf-badge-retry');
        cueEl = container.querySelector('.tf-cue-text');
        answerEl = container.querySelector('.tf-answer-text');
        timerFillEl = container.querySelector('.tf-timer-fill');
        timerTextEl = container.querySelector('.tf-timer-sec');
        btnFalseEl = container.querySelector('.tf-btn-false');
        btnTrueEl = container.querySelector('.tf-btn-true');
        heroSlotEl = container.querySelector('.tf-hero-slot');

        onFalseClick = function () {
          choose(false, hostRef);
        };
        onTrueClick = function () {
          choose(true, hostRef);
        };

        if (btnFalseEl) btnFalseEl.addEventListener('click', onFalseClick);
        if (btnTrueEl) btnTrueEl.addEventListener('click', onTrueClick);
      }

      loadRound(hostRef);
    },

    onNextRound: function (host) {
      if (destroyed) return;
      hostRef = host || hostRef;
      loadRound(hostRef);
    },

    update: function (dt, host) {
      if (destroyed || resolved || !currentQ) return;
      const step = typeof dt === 'number' && dt > 0 ? dt : 0;
      timer = Math.max(0, timer - step);
      updateTimerDom();

      if (timer <= 0) {
        resolved = true;
        heroDir = 'down';
        if (btnFalseEl) btnFalseEl.disabled = true;
        if (btnTrueEl) btnTrueEl.disabled = true;
        if (cardEl) cardEl.classList.add('is-miss');
        const activeHost = host || hostRef;
        if (activeHost && typeof activeHost.recordMiss === 'function') {
          activeHost.recordMiss(currentQ.card, { reasonText: 'Czas minął!' });
        }
      }
    },

    renderCanvas: function (ctx, w, h, host) {
      if (!ctx || destroyed) return;

      const elapsed = host && typeof host.elapsed === 'number' ? host.elapsed : 0;
      const compact = w < 520;
      const horizonY = Math.round(h * 0.74);

      // Subtelne chorągwie areny pojedynku (lewa: Fałsz, prawa: Prawda)
      const bannerW = compact ? 22 : 34;
      const bannerH = compact ? 64 : 96;
      const bannerXLeft = compact ? 18 : Math.max(36, Math.round(w * 0.08));
      const bannerXRight = w - bannerXLeft;
      const bannerTopY = Math.round(h * (compact ? 0.1 : 0.14));
      const bannerGroundY = horizonY + (compact ? 10 : 16);
      const swayL = Math.sin(elapsed * 2.1) * (compact ? 1.5 : 2.5);
      const swayR = Math.sin(elapsed * 2.1 + 1.4) * (compact ? 1.5 : 2.5);

      drawArenaBanner(ctx, bannerXLeft, bannerTopY, bannerGroundY, bannerW, bannerH, swayL, false, heroDir === 'left');
      drawArenaBanner(ctx, bannerXRight, bannerTopY, bannerGroundY, bannerW, bannerH, swayR, true, heroDir === 'right');

      // Pozycja bohatera pomiędzy dwoma dolnymi przyciskami
      const spriteSize = compact ? 44 : 56;
      let hxCenter = w / 2;
      let hyCenter = h - (compact ? 54 : 60);

      if (
        heroSlotEl &&
        host &&
        host.container &&
        typeof heroSlotEl.getBoundingClientRect === 'function' &&
        typeof host.container.getBoundingClientRect === 'function'
      ) {
        const sr = host.container.getBoundingClientRect();
        const hr = heroSlotEl.getBoundingClientRect();
        if (sr.width > 0 && sr.height > 0 && hr.width > 0 && hr.height > 0) {
          hxCenter = (hr.left + hr.width / 2 - sr.left) * (w / sr.width);
          hyCenter = (hr.top + hr.height / 2 - sr.top) * (h / sr.height);
        }
      }

      const hx = Math.round(hxCenter - spriteSize / 2);
      const hy = Math.round(hyCenter - spriteSize / 2);

      // Subtelny krąg pojedynkowy pod postacią
      ctx.save();
      ctx.fillStyle = 'rgba(242, 201, 76, 0.16)';
      ctx.beginPath();
      ctx.ellipse(Math.round(hxCenter), hy + spriteSize - 2, spriteSize * 0.52, 9, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
      ctx.beginPath();
      ctx.ellipse(Math.round(hxCenter), hy + spriteSize - 3, spriteSize * 0.34, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      const sprite = host && typeof host.getHeroCanvas === 'function' ? host.getHeroCanvas(heroDir, 0) : null;
      if (sprite) {
        const sw = sprite.width || 16;
        const sh = sprite.height || 16;
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(sprite, 0, 0, sw, sh, hx, hy, spriteSize, spriteSize);
        ctx.restore();
      }
    },

    onKeyDown: function (e, host) {
      if (destroyed || resolved || !currentQ || !e) return;
      if (e.repeat) return;

      const code = e.code;
      const key = e.key;
      if (code === 'ArrowLeft' || code === 'KeyA' || (!code && (key === 'ArrowLeft' || key === 'a' || key === 'A'))) {
        if (typeof e.preventDefault === 'function') e.preventDefault();
        choose(false, host);
      } else if (code === 'ArrowRight' || code === 'KeyD' || (!code && (key === 'ArrowRight' || key === 'd' || key === 'D'))) {
        if (typeof e.preventDefault === 'function') e.preventDefault();
        choose(true, host);
      }
    },

    destroy: function () {
      destroyed = true;
      if (btnFalseEl && onFalseClick) {
        btnFalseEl.removeEventListener('click', onFalseClick);
      }
      if (btnTrueEl && onTrueClick) {
        btnTrueEl.removeEventListener('click', onTrueClick);
      }
      if (rootEl && rootEl.parentNode) {
        rootEl.parentNode.removeChild(rootEl);
      }
      hostRef = null;
      currentQ = null;
      rootEl = null;
      cardEl = null;
      badgeCatEl = null;
      badgeRetryEl = null;
      cueEl = null;
      answerEl = null;
      timerFillEl = null;
      timerTextEl = null;
      btnFalseEl = null;
      btnTrueEl = null;
      heroSlotEl = null;
      onFalseClick = null;
      onTrueClick = null;
    }
  });
})();
