(function () {
  'use strict';

  const STYLE_ID = 'arcade-style-defense';
  const START_Y = 0.04;
  const WALL_Y = 0.62;
  const SHOT_FLASH_DURATION = 0.16;

  const state = {
    host: null,
    rootEl: null,
    orbEl: null,
    orbBadgeEl: null,
    orbTextEl: null,
    shieldsWrapEl: null,
    shieldButtons: [],
    question: null,
    orbY: START_Y,
    orbX: 0.5,
    roundElapsed: 0,
    fallDuration: 16,
    swayPhase: 0,
    locked: false,
    shot: null,
    embers: [],
    lastPlaqueLeft: null,
    lastPlaqueTop: null
  };

  function ensureStyles() {
    if (typeof document === 'undefined' || !document.head) return;
    if (document.getElementById(STYLE_ID)) return;

    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '.arcade-stage-defense {',
      '  position: absolute;',
      '  inset: 0;',
      '  z-index: 2;',
      '  width: 100%;',
      '  height: 100%;',
      '  display: flex;',
      '  flex-direction: column;',
      '  justify-content: flex-end;',
      '  overflow: hidden;',
      '  pointer-events: auto;',
      '}',
      '',
      '.arcade-stage-defense .defense-orb-plaque {',
      '  position: absolute;',
      '  left: 50%;',
      '  top: 10px;',
      '  z-index: 3;',
      '  width: min(340px, calc(100% - 24px));',
      '  padding: 8px 13px 10px;',
      '  background: linear-gradient(180deg, #fff8e7 0%, #f1daab 100%);',
      '  color: #23170d;',
      '  border: 3px solid #5a2218;',
      '  border-radius: 12px;',
      '  box-shadow:',
      '    inset 0 0 0 2px #d4a030,',
      '    0 0 22px rgba(245, 158, 11, 0.55),',
      '    0 8px 18px rgba(14, 8, 3, 0.62);',
      '  text-align: center;',
      '  pointer-events: none;',
      '  box-sizing: border-box;',
      '}',
      '',
      '.arcade-stage-defense .defense-orb-plaque.is-danger {',
      '  border-color: #9e2a2b;',
      '  box-shadow:',
      '    inset 0 0 0 2px #f2c94c,',
      '    0 0 26px rgba(220, 38, 38, 0.72),',
      '    0 8px 18px rgba(14, 8, 3, 0.68);',
      '}',
      '',
      '.arcade-stage-defense .defense-orb-plaque.is-parried {',
      '  opacity: 0;',
      '  transform: scale(1.06);',
      '  transition: opacity 0.1s ease, transform 0.1s ease;',
      '}',
      '',
      '.arcade-stage-defense .defense-orb-plaque.is-impact {',
      '  border-color: #991b1b;',
      '  background: linear-gradient(180deg, #fee2e2 0%, #fca5a5 100%);',
      '}',
      '',
      '.arcade-stage-defense .defense-orb-badge {',
      '  display: inline-block;',
      '  font-family: "Pixelify Sans", "Trebuchet MS", system-ui, sans-serif;',
      '  font-size: 0.76rem;',
      '  font-weight: 700;',
      '  line-height: 1.2;',
      '  padding: 2px 9px;',
      '  border-radius: 999px;',
      '  background: #3b2718;',
      '  color: #f2c94c;',
      '  margin-bottom: 4px;',
      '  letter-spacing: 0.02em;',
      '}',
      '',
      '.arcade-stage-defense .defense-orb-plaque.is-retry .defense-orb-badge {',
      '  background: #b45309;',
      '  color: #fef3c7;',
      '}',
      '',
      '.arcade-stage-defense .defense-orb-plaque.is-reverse .defense-orb-badge {',
      '  background: #4c1d95;',
      '  color: #ede9fe;',
      '}',
      '',
      '.arcade-stage-defense .defense-orb-text {',
      '  font-family: "Nunito", "Trebuchet MS", system-ui, sans-serif;',
      '  font-weight: 800;',
      '  font-size: clamp(0.9rem, 2.1vw, 1.12rem);',
      '  line-height: 1.26;',
      '  color: #23170d;',
      '  word-break: break-word;',
      '  overflow-wrap: break-word;',
      '}',
      '',
      '.arcade-stage-defense .defense-rampart-ui {',
      '  position: relative;',
      '  z-index: 4;',
      '  width: 100%;',
      '  max-width: 980px;',
      '  margin: auto auto 0;',
      '  padding: 0 14px 12px;',
      '  box-sizing: border-box;',
      '}',
      '',
      '.arcade-stage-defense .defense-shields-grid {',
      '  display: grid;',
      '  grid-template-columns: repeat(3, minmax(0, 1fr));',
      '  gap: 12px;',
      '  align-items: stretch;',
      '}',
      '',
      '.arcade-stage-defense .defense-shield {',
      '  position: relative;',
      '  min-width: 0;',
      '  display: flex;',
      '  flex-direction: column;',
      '  align-items: center;',
      '  justify-content: center;',
      '  gap: 5px;',
      '  min-height: 88px;',
      '  padding: 9px 11px 15px;',
      '  background: linear-gradient(180deg, #fbf3df 0%, #ead5a7 78%, #d7b980 100%);',
      '  color: #23170d;',
      '  border: 3px solid #3b2718;',
      '  border-bottom-width: 5px;',
      '  border-radius: 10px 10px 26px 26px;',
      '  box-shadow:',
      '    inset 0 0 0 2px #d4a030,',
      '    inset 0 2px 0 rgba(255, 255, 255, 0.52),',
      '    0 6px 14px rgba(10, 6, 2, 0.56);',
      '  font-family: "Nunito", "Trebuchet MS", system-ui, sans-serif;',
      '  text-align: center;',
      '  cursor: pointer;',
      '  touch-action: manipulation;',
      '  -webkit-tap-highlight-color: transparent;',
      '  transition: transform 0.1s ease, box-shadow 0.14s ease, border-color 0.14s ease, background 0.14s ease;',
      '  box-sizing: border-box;',
      '}',
      '',
      '.arcade-stage-defense .defense-shield:hover:not(:disabled) {',
      '  transform: translateY(-2px);',
      '  border-color: #7c4d08;',
      '  box-shadow:',
      '    inset 0 0 0 2px #f2c94c,',
      '    0 0 0 2px rgba(242, 201, 76, 0.45),',
      '    0 8px 18px rgba(10, 6, 2, 0.62);',
      '}',
      '',
      '.arcade-stage-defense .defense-shield:active:not(:disabled) {',
      '  transform: translateY(1px);',
      '  border-bottom-width: 3px;',
      '}',
      '',
      '.arcade-stage-defense .defense-shield:focus-visible {',
      '  outline: 3px solid #f2c94c;',
      '  outline-offset: 2px;',
      '}',
      '',
      '.arcade-stage-defense .defense-shield.is-firing {',
      '  background: linear-gradient(180deg, #fff8d6 0%, #f5d26b 100%);',
      '  border-color: #9e2a2b;',
      '  box-shadow:',
      '    inset 0 0 0 2px #fff2c2,',
      '    0 0 18px rgba(242, 201, 76, 0.9);',
      '  transform: translateY(-3px);',
      '  opacity: 1;',
      '}',
      '',
      '.arcade-stage-defense .defense-shield.is-correct {',
      '  background: linear-gradient(180deg, #dcfce7 0%, #86efac 100%);',
      '  border-color: #166534;',
      '  color: #14532d;',
      '  box-shadow:',
      '    inset 0 0 0 2px #bbf7d0,',
      '    0 0 16px rgba(74, 222, 128, 0.85);',
      '  opacity: 1;',
      '}',
      '',
      '.arcade-stage-defense .defense-shield.is-wrong {',
      '  background: linear-gradient(180deg, #fee2e2 0%, #fca5a5 100%);',
      '  border-color: #991b1b;',
      '  color: #7f1d1d;',
      '  box-shadow:',
      '    inset 0 0 0 2px #fecaca,',
      '    0 0 16px rgba(248, 113, 113, 0.85);',
      '  opacity: 1;',
      '  animation: defenseShieldShake 0.3s ease;',
      '}',
      '',
      '.arcade-stage-defense .defense-shield.is-dimmed {',
      '  opacity: 0.72;',
      '}',
      '',
      '.arcade-stage-defense .defense-shield-key {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  font-family: "Pixelify Sans", "Trebuchet MS", system-ui, sans-serif;',
      '  font-size: 0.82rem;',
      '  font-weight: 700;',
      '  line-height: 1.15;',
      '  padding: 1px 9px;',
      '  border-radius: 999px;',
      '  background: #3b2718;',
      '  color: #f2c94c;',
      '  border: 1px solid #d4a030;',
      '  flex-shrink: 0;',
      '}',
      '',
      '.arcade-stage-defense .defense-shield.is-correct .defense-shield-key {',
      '  background: #166534;',
      '  color: #ecfdf5;',
      '  border-color: #86efac;',
      '}',
      '',
      '.arcade-stage-defense .defense-shield.is-wrong .defense-shield-key {',
      '  background: #991b1b;',
      '  color: #fef2f2;',
      '  border-color: #fca5a5;',
      '}',
      '',
      '.arcade-stage-defense .defense-shield-text {',
      '  font-weight: 800;',
      '  font-size: clamp(0.82rem, 1.5vw, 0.98rem);',
      '  line-height: 1.26;',
      '  color: inherit;',
      '  word-break: break-word;',
      '  overflow-wrap: break-word;',
      '}',
      '',
      '@keyframes defenseShieldShake {',
      '  0%, 100% { transform: translateX(0); }',
      '  25% { transform: translateX(-5px); }',
      '  75% { transform: translateX(5px); }',
      '}',
      '',
      '@media (max-width: 640px) {',
      '  .arcade-stage-defense .defense-orb-plaque {',
      '    width: min(306px, calc(100% - 16px));',
      '    padding: 7px 10px 8px;',
      '  }',
      '',
      '  .arcade-stage-defense .defense-orb-badge {',
      '    font-size: 0.7rem;',
      '    padding: 1px 7px;',
      '    margin-bottom: 3px;',
      '  }',
      '',
      '  .arcade-stage-defense .defense-orb-text {',
      '    font-size: 0.88rem;',
      '    line-height: 1.24;',
      '  }',
      '',
      '  .arcade-stage-defense .defense-rampart-ui {',
      '    padding: 0 5px 8px;',
      '  }',
      '',
      '  .arcade-stage-defense .defense-shields-grid {',
      '    gap: 5px;',
      '  }',
      '',
      '  .arcade-stage-defense .defense-shield {',
      '    min-height: 76px;',
      '    padding: 6px 4px 10px;',
      '    border-radius: 8px 8px 18px 18px;',
      '    gap: 4px;',
      '  }',
      '',
      '  .arcade-stage-defense .defense-shield-key {',
      '    font-size: 0.72rem;',
      '    padding: 1px 7px;',
      '  }',
      '',
      '  .arcade-stage-defense .defense-shield-text {',
      '    font-size: 0.72rem;',
      '    line-height: 1.2;',
      '  }',
      '}'
    ].join('\n');

    document.head.appendChild(style);
  }

  function buildDom(host) {
    if (typeof document === 'undefined' || !host || !host.container) return;

    const container = host.container;
    container.innerHTML = '';

    const orbEl = document.createElement('div');
    orbEl.className = 'defense-orb-plaque';
    orbEl.setAttribute('role', 'status');
    orbEl.setAttribute('aria-live', 'polite');

    const badgeEl = document.createElement('div');
    badgeEl.className = 'defense-orb-badge';
    orbEl.appendChild(badgeEl);

    const textEl = document.createElement('div');
    textEl.className = 'defense-orb-text';
    orbEl.appendChild(textEl);

    const rampartUi = document.createElement('div');
    rampartUi.className = 'defense-rampart-ui';

    const grid = document.createElement('div');
    grid.className = 'defense-shields-grid';
    grid.setAttribute('role', 'group');
    grid.setAttribute('aria-label', 'Tarcze obronne na murze');

    const buttons = [];
    for (let i = 0; i < 3; i += 1) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'defense-shield';
      btn.setAttribute('data-shield-index', String(i));

      const keySpan = document.createElement('span');
      keySpan.className = 'defense-shield-key';
      keySpan.textContent = '🛡️ ' + (i + 1);

      const labelSpan = document.createElement('span');
      labelSpan.className = 'defense-shield-text';

      btn.appendChild(keySpan);
      btn.appendChild(labelSpan);

      (function (idx) {
        btn.addEventListener('click', function () {
          fireShield(idx, state.host);
        });
      })(i);

      grid.appendChild(btn);
      buttons.push(btn);
    }

    rampartUi.appendChild(grid);
    container.appendChild(orbEl);
    container.appendChild(rampartUi);

    state.rootEl = container;
    state.orbEl = orbEl;
    state.orbBadgeEl = badgeEl;
    state.orbTextEl = textEl;
    state.shieldsWrapEl = rampartUi;
    state.shieldButtons = buttons;
  }

  function computeOrbGeometry(w, h) {
    const safeW = Math.max(320, w || 900);
    const safeH = Math.max(320, h || 600);
    const orbEl = state.orbEl;
    const plaqueW = (orbEl && orbEl.offsetWidth) || Math.min(340, Math.max(220, safeW - 24));
    const plaqueH = (orbEl && orbEl.offsetHeight) || 74;

    const minCenterX = plaqueW / 2 + 10;
    const maxCenterX = Math.max(minCenterX, safeW - plaqueW / 2 - 10);
    const maxSwayPx = Math.max(0, (maxCenterX - minCenterX) / 2);
    const swayPx =
      Math.sin(state.roundElapsed * 1.45 + state.swayPhase) *
      Math.min(safeW * 0.14, maxSwayPx);
    const centerX = Math.max(minCenterX, Math.min(maxCenterX, safeW / 2 + swayPx));

    const t = Math.max(0, Math.min(1, (state.orbY - START_Y) / (WALL_Y - START_Y)));
    const wallTopY = Math.round(safeH * WALL_Y);
    const minTop = 10;
    const maxTop = Math.max(minTop + 12, wallTopY - plaqueH - 18);
    const plaqueTop = Math.round(minTop + t * (maxTop - minTop));
    const orbPxY = Math.round(plaqueTop + plaqueH + 9);

    return {
      orbPxX: Math.round(centerX),
      orbPxY: orbPxY,
      plaqueLeft: Math.round(centerX - plaqueW / 2),
      plaqueTop: plaqueTop,
      plaqueW: plaqueW,
      plaqueH: plaqueH,
      orbNormX: centerX / safeW
    };
  }

  function positionOrbDom(w, h) {
    if (!state.orbEl) return;
    const cw = w || (state.rootEl && state.rootEl.clientWidth) || 900;
    const ch = h || (state.rootEl && state.rootEl.clientHeight) || 600;
    const geom = computeOrbGeometry(cw, ch);
    state.orbX = geom.orbNormX;

    if (state.lastPlaqueLeft !== geom.plaqueLeft) {
      state.lastPlaqueLeft = geom.plaqueLeft;
      state.orbEl.style.left = geom.plaqueLeft + 'px';
    }
    if (state.lastPlaqueTop !== geom.plaqueTop) {
      state.lastPlaqueTop = geom.plaqueTop;
      state.orbEl.style.top = geom.plaqueTop + 'px';
    }
    state.orbEl.classList.toggle('is-danger', state.orbY >= 0.45 && !state.locked);
  }

  function renderQuestionDom(q) {
    if (!q) return;

    if (state.orbEl) {
      state.orbEl.classList.remove('is-retry', 'is-reverse', 'is-danger', 'is-parried', 'is-impact');
      if (q.isRetry) {
        state.orbEl.classList.add('is-retry');
      } else if (q.isReverse) {
        state.orbEl.classList.add('is-reverse');
      }
    }

    if (state.orbBadgeEl) {
      if (q.isRetry) {
        state.orbBadgeEl.textContent = '↻ POWTÓRKA';
      } else if (q.isReverse) {
        state.orbBadgeEl.textContent = '🔄 DOPASUJ HASŁO';
      } else {
        const meta = q.categoryMeta || { icon: '📜', label: 'POJĘCIE' };
        state.orbBadgeEl.textContent = meta.icon + ' ' + meta.label;
      }
    }

    if (state.orbTextEl) {
      state.orbTextEl.textContent = q.promptText || '';
    }

    const opts = Array.isArray(q.options) ? q.options : [];
    for (let i = 0; i < state.shieldButtons.length; i += 1) {
      const btn = state.shieldButtons[i];
      if (!btn) continue;
      btn.classList.remove('is-firing', 'is-correct', 'is-wrong', 'is-dimmed');

      const opt = opts[i];
      if (!opt) {
        btn.classList.add('hidden');
        btn.disabled = true;
        continue;
      }

      btn.classList.remove('hidden');
      btn.disabled = false;
      const textSpan = btn.querySelector('.defense-shield-text');
      if (textSpan) {
        textSpan.textContent = opt.text || '';
      }
      btn.setAttribute('aria-label', 'Tarcza ' + (i + 1) + ': ' + (opt.text || ''));
    }

    state.lastPlaqueLeft = null;
    state.lastPlaqueTop = null;
    positionOrbDom();
  }

  function loadRound(host) {
    if (!host || typeof host.nextQuestion !== 'function') return;
    const q = host.nextQuestion({ distractorCount: 2 });
    if (!q) return;

    state.question = q;
    state.orbY = START_Y;
    state.orbX = 0.5;
    state.roundElapsed = 0;
    state.fallDuration = host.mode === 'practice' ? 20 : 16;
    state.swayPhase = Math.random() * Math.PI * 2;
    state.locked = false;
    state.shot = null;
    state.embers = [];

    renderQuestionDom(q);
  }

  function fireShield(index, host) {
    if (state.locked || !state.question) return;
    const opts = state.question.options;
    if (!Array.isArray(opts) || index < 0 || index >= opts.length) return;
    const opt = opts[index];
    if (!opt) return;

    state.locked = true;
    for (let i = 0; i < state.shieldButtons.length; i += 1) {
      const btn = state.shieldButtons[i];
      if (!btn) continue;
      btn.disabled = true;
      if (i === index) {
        btn.classList.add('is-firing');
      }
    }

    if (host && typeof host.playSound === 'function') {
      host.playSound('arcadeMove');
    }

    state.shot = {
      index: index,
      isCorrect: Boolean(opt.isCorrect),
      timer: SHOT_FLASH_DURATION,
      duration: SHOT_FLASH_DURATION,
      resolved: false,
      resolvedAtElapsed: 0
    };
  }

  function resolveShot(host) {
    const shot = state.shot;
    const q = state.question;
    if (!shot || shot.resolved || !q) return;

    shot.resolved = true;
    shot.timer = 0;
    shot.resolvedAtElapsed = host && typeof host.elapsed === 'number' ? host.elapsed : 0;

    const chosenBtn = state.shieldButtons[shot.index];
    if (chosenBtn) {
      chosenBtn.classList.remove('is-firing');
    }

    const orbY = state.orbY;
    const burstY = orbY * 0.65;

    if (shot.isCorrect) {
      if (chosenBtn) chosenBtn.classList.add('is-correct');
      for (let i = 0; i < state.shieldButtons.length; i += 1) {
        if (state.shieldButtons[i] && i !== shot.index) {
          state.shieldButtons[i].classList.add('is-dimmed');
        }
      }
      if (state.orbEl) {
        state.orbEl.classList.remove('is-danger');
        state.orbEl.classList.add('is-parried');
      }
      if (host && typeof host.spawnParticles === 'function') {
        host.spawnParticles(0.5, burstY, '#f2c94c', 14);
        host.spawnParticles(state.orbX, orbY, '#facc15', 10);
      }
      if (host && typeof host.recordHit === 'function') {
        host.recordHit(q.card, {
          speedBonus: Math.round((1 - orbY) * 55),
          burstX: 0.5,
          burstY: burstY
        });
      }
    } else {
      if (chosenBtn) chosenBtn.classList.add('is-wrong');
      const opts = Array.isArray(q.options) ? q.options : [];
      for (let i = 0; i < state.shieldButtons.length; i += 1) {
        const btn = state.shieldButtons[i];
        if (!btn) continue;
        if (opts[i] && opts[i].isCorrect) {
          btn.classList.add('is-correct');
        } else if (i !== shot.index) {
          btn.classList.add('is-dimmed');
        }
      }
      if (host && typeof host.recordMiss === 'function') {
        host.recordMiss(q.card, {
          burstX: 0.5,
          burstY: burstY
        });
      }
    }
  }

  function handleWallImpact(host) {
    if (state.locked || !state.question) return;
    state.locked = true;
    state.orbY = WALL_Y;

    const q = state.question;
    const opts = Array.isArray(q.options) ? q.options : [];
    for (let i = 0; i < state.shieldButtons.length; i += 1) {
      const btn = state.shieldButtons[i];
      if (!btn) continue;
      btn.disabled = true;
      if (opts[i] && opts[i].isCorrect) {
        btn.classList.add('is-correct');
      } else {
        btn.classList.add('is-dimmed');
      }
    }

    if (state.orbEl) {
      state.orbEl.classList.remove('is-danger');
      state.orbEl.classList.add('is-impact');
    }

    if (host && typeof host.recordMiss === 'function') {
      host.recordMiss(q.card, {
        reasonText: 'Pocisk uderzył w mur grodu!',
        burstX: 0.5,
        burstY: WALL_Y
      });
    }
  }

  function getShieldsTopPx(h) {
    const container = state.host && state.host.container;
    const wrap = state.shieldsWrapEl;
    if (wrap && container && typeof wrap.getBoundingClientRect === 'function') {
      const cRect = container.getBoundingClientRect();
      const wRect = wrap.getBoundingClientRect();
      if (cRect.height > 0 && wRect.height > 0) {
        return ((wRect.top - cRect.top) / cRect.height) * h;
      }
    }
    return h * 0.8;
  }

  function getShieldOrigin(idx, w, h) {
    const btn = state.shieldButtons[idx];
    const container = state.host && state.host.container;
    if (btn && container && typeof btn.getBoundingClientRect === 'function') {
      const cRect = container.getBoundingClientRect();
      const bRect = btn.getBoundingClientRect();
      if (cRect.width > 0 && cRect.height > 0 && bRect.width > 0) {
        return {
          x: ((bRect.left + bRect.width / 2 - cRect.left) / cRect.width) * w,
          y: ((bRect.top - cRect.top + 6) / cRect.height) * h
        };
      }
    }
    const slots = [0.22, 0.5, 0.78];
    return {
      x: Math.round(w * (slots[idx] != null ? slots[idx] : 0.5)),
      y: Math.round(h * 0.82)
    };
  }

  function drawTorch(ctx, x, y, elapsed) {
    const flicker = Math.sin(elapsed * 16 + x) * 2;
    // Uchwyt pochodni
    ctx.fillStyle = '#3b2718';
    ctx.fillRect(x - 2, y, 4, 14);
    ctx.fillStyle = '#68462c';
    ctx.fillRect(x - 3, y - 2, 6, 4);

    // Łuna
    const glow = ctx.createRadialGradient(x, y - 6, 2, x, y - 6, 26);
    glow.addColorStop(0, 'rgba(251, 191, 36, 0.42)');
    glow.addColorStop(1, 'rgba(251, 191, 36, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y - 6, 26, 0, Math.PI * 2);
    ctx.fill();

    // Płomień
    ctx.fillStyle = '#ea580c';
    ctx.beginPath();
    ctx.arc(x, y - 5, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(x + flicker * 0.35, y - 8, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawRampartWall(ctx, w, h, wallTopY, elapsed) {
    const merlonH = w < 520 ? 13 : 17;
    const towerW = Math.min(184, Math.max(106, Math.round(w * 0.24)));
    const towerX = Math.round((w - towerW) / 2);
    const towerRise = Math.round(Math.max(18, Math.min(30, h * 0.038)));
    const towerTopY = wallTopY - towerRise;

    // 1. Centralna baszta grodu za bohaterem
    const towerGrad = ctx.createLinearGradient(0, towerTopY, 0, h);
    towerGrad.addColorStop(0, '#6a6054');
    towerGrad.addColorStop(0.5, '#4c443b');
    towerGrad.addColorStop(1, '#2f2923');
    ctx.fillStyle = towerGrad;
    ctx.fillRect(towerX, towerTopY, towerW, h - towerTopY);

    // Krenelaż baszty
    const tMerlonW = Math.round(towerW / 5);
    for (let i = 0; i < 3; i += 1) {
      const mx = towerX + i * tMerlonW * 2;
      ctx.fillStyle = '#6e6457';
      ctx.fillRect(mx, towerTopY - 12, tMerlonW, 12);
      ctx.fillStyle = '#998975';
      ctx.fillRect(mx, towerTopY - 12, tMerlonW, 3);
    }

    // Gzyms baszty
    ctx.fillStyle = '#8b7b66';
    ctx.fillRect(towerX - 4, towerTopY, towerW + 8, 6);
    ctx.fillStyle = '#2d251d';
    ctx.fillRect(towerX - 4, towerTopY + 6, towerW + 8, 3);

    // Sztandary królewskie po bokach baszty
    const bannerW = w < 520 ? 12 : 16;
    const bannerH = w < 520 ? 34 : 44;
    const bannerOffsets = [towerX + 10, towerX + towerW - bannerW - 10];
    for (let b = 0; b < bannerOffsets.length; b += 1) {
      const bx = bannerOffsets[b];
      const by = towerTopY + 12;
      ctx.fillStyle = '#9e2a2b';
      ctx.fillRect(bx, by, bannerW, bannerH);
      ctx.fillStyle = '#f2c94c';
      ctx.fillRect(bx + Math.floor(bannerW / 2) - 1, by + 5, 2, bannerH - 14);
      ctx.fillRect(bx + 3, by + 11, bannerW - 6, 2);
      ctx.fillStyle = '#2b190e';
      ctx.fillRect(bx - 1, by - 2, bannerW + 2, 3);
    }

    // 2. Krenelaż głównego muru obronnego
    const merlonW = w < 520 ? 28 : 38;
    const stepW = w < 520 ? 46 : 62;
    for (let x = 0; x < w; x += stepW) {
      if (x + merlonW > towerX - 4 && x < towerX + towerW + 4) continue;
      ctx.fillStyle = '#655b50';
      ctx.fillRect(x, wallTopY - merlonH, merlonW, merlonH);
      ctx.fillStyle = '#968672';
      ctx.fillRect(x, wallTopY - merlonH, merlonW, 3);
      ctx.fillStyle = '#423a32';
      ctx.fillRect(x + merlonW - 4, wallTopY - merlonH + 3, 4, merlonH - 3);
    }

    // 3. Korpus kamiennego muru w dolnym pasie za tarczami
    const wallGrad = ctx.createLinearGradient(0, wallTopY, 0, h);
    wallGrad.addColorStop(0, '#62584d');
    wallGrad.addColorStop(0.45, '#4a4138');
    wallGrad.addColorStop(1, '#2c251f');
    ctx.fillStyle = wallGrad;
    ctx.fillRect(0, wallTopY, w, h - wallTopY);

    // Gzyms / blanki muru
    ctx.fillStyle = '#8b7b66';
    ctx.fillRect(0, wallTopY, w, 7);
    ctx.fillStyle = '#a89780';
    ctx.fillRect(0, wallTopY, w, 2);
    ctx.fillStyle = '#2d251d';
    ctx.fillRect(0, wallTopY + 7, w, 3);

    // Zaprawa ciosów kamiennych
    const rowH = 18;
    const blockW = w < 520 ? 34 : 44;
    ctx.strokeStyle = 'rgba(24, 18, 13, 0.42)';
    ctx.lineWidth = 1;
    for (let ry = wallTopY + 10, row = 0; ry < h; ry += rowH, row += 1) {
      ctx.beginPath();
      ctx.moveTo(0, ry);
      ctx.lineTo(w, ry);
      ctx.stroke();

      const offset = (row % 2) * Math.floor(blockW / 2);
      for (let bx = offset; bx < w; bx += blockW) {
        ctx.beginPath();
        ctx.moveTo(bx, ry);
        ctx.lineTo(bx, Math.min(h, ry + rowH));
        ctx.stroke();

        if ((bx + row * 17) % 3 === 0) {
          ctx.fillStyle = 'rgba(235, 220, 190, 0.05)';
          ctx.fillRect(bx + 3, ry + 3, Math.max(6, blockW - 8), rowH - 6);
        }
      }
    }

    // Łukowata dębowa brama z okuciami pod centralną basztą
    const gateW = Math.min(72, Math.round(towerW * 0.46));
    const gateX = Math.round(w / 2 - gateW / 2);
    const gateY = wallTopY + 12;
    const shieldsTop = getShieldsTopPx(h);
    const gateBot = Math.max(gateY + 42, Math.min(Math.round(h * 0.78), Math.round(shieldsTop - 4)));
    const archR = Math.floor(gateW / 2);

    ctx.save();
    // Kamienna rama bramy
    ctx.fillStyle = '#8b7b66';
    ctx.beginPath();
    ctx.arc(w / 2, gateY + archR, archR + 5, Math.PI, 0);
    ctx.lineTo(gateX + gateW + 5, gateBot + 4);
    ctx.lineTo(gateX - 5, gateBot + 4);
    ctx.closePath();
    ctx.fill();

    // Dębowe wrota wewnątrz łuku
    ctx.fillStyle = '#4e311a';
    ctx.beginPath();
    ctx.arc(w / 2, gateY + archR, archR, Math.PI, 0);
    ctx.lineTo(gateX + gateW, gateBot);
    ctx.lineTo(gateX, gateBot);
    ctx.closePath();
    ctx.fill();

    // Pasy żelaznych okuć i deski
    ctx.strokeStyle = '#2b190d';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w / 2, gateY);
    ctx.lineTo(w / 2, gateBot);
    ctx.stroke();

    ctx.fillStyle = '#2d241e';
    ctx.fillRect(gateX + 3, gateY + archR + 6, gateW - 6, 3);
    ctx.fillRect(gateX + 3, gateBot - 16, gateW - 6, 3);

    // Kamienny próg pod strażnikiem
    ctx.fillStyle = '#998975';
    ctx.fillRect(gateX - 8, gateBot, gateW + 16, 6);
    ctx.restore();

    // Pochodnie na murze
    const torchY = wallTopY + 26;
    drawTorch(ctx, Math.round(w * 0.16), torchY, elapsed);
    drawTorch(ctx, Math.round(w * 0.84), torchY, elapsed);
  }

  function drawHeroGuard(ctx, w, h, wallTopY, elapsed, host) {
    if (!host || typeof host.getHeroCanvas !== 'function') return;
    const heroSprite = host.getHeroCanvas('up', 0);
    if (!heroSprite) return;

    const heroSize = Math.max(34, Math.min(w < 520 ? 44 : 54, Math.round(h * 0.085)));
    const shieldsTop = getShieldsTopPx(h);
    const heroBottom = Math.min(Math.round(h * 0.77), shieldsTop - 6);
    const heroY = Math.max(wallTopY - Math.round(heroSize * 0.14), heroBottom - heroSize);
    const heroX = Math.round(w / 2 - heroSize / 2);

    let bobY = 0;
    if (state.shot && state.shot.resolved && state.shot.isCorrect) {
      const since = elapsed - state.shot.resolvedAtElapsed;
      if (since >= 0 && since < 0.32) {
        bobY = -Math.sin((since / 0.32) * Math.PI) * 10;
      }
    }

    ctx.save();
    ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
    ctx.beginPath();
    ctx.ellipse(
      Math.round(w / 2),
      heroY + heroSize - 3,
      heroSize * 0.36,
      5,
      0,
      0,
      Math.PI * 2
    );
    ctx.fill();

    if (state.shot && !state.shot.resolved) {
      const aura = ctx.createRadialGradient(
        w / 2,
        heroY + heroSize / 2,
        4,
        w / 2,
        heroY + heroSize / 2,
        heroSize * 0.75
      );
      aura.addColorStop(0, 'rgba(242, 201, 76, 0.45)');
      aura.addColorStop(1, 'rgba(242, 201, 76, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(w / 2, heroY + heroSize / 2, heroSize * 0.75, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(heroSprite, 0, 0, 16, 16, heroX, Math.round(heroY + bobY), heroSize, heroSize);
    ctx.restore();
  }

  function drawProjectile(ctx, w, h, geom, elapsed) {
    const orbPxX = geom.orbPxX;
    const orbPxY = geom.orbPxY;

    // Celownik zagrożenia na murze, gdy pocisk jest blisko
    if (state.orbY >= 0.42 && !state.locked) {
      const dangerAlpha = Math.min(0.75, ((state.orbY - 0.42) / 0.2) * 0.75);
      const wallTopY = Math.round(h * WALL_Y);
      const pulse = 0.75 + 0.25 * Math.sin(elapsed * 14);
      ctx.save();
      ctx.strokeStyle = 'rgba(239, 68, 68, ' + (dangerAlpha * pulse).toFixed(3) + ')';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(orbPxX, wallTopY + 3, 28, 6, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Po trafieniu prawidłową tarczą rysujemy rozbłysk falowy zamiast pocisku
    if (state.shot && state.shot.resolved && state.shot.isCorrect) {
      const since = elapsed - state.shot.resolvedAtElapsed;
      if (since >= 0 && since < 0.28) {
        const p = since / 0.28;
        ctx.save();
        ctx.strokeStyle = 'rgba(250, 204, 21, ' + (1 - p).toFixed(3) + ')';
        ctx.lineWidth = 4 * (1 - p) + 1;
        ctx.beginPath();
        ctx.arc(orbPxX, orbPxY, 14 + p * 44, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      return;
    }

    // Ognisty ślad za opadającym pociskiem (ciągnie się aż ponad tabliczkę!)
    ctx.save();
    const trailHeight = (geom.plaqueH || 74) + (w < 520 ? 48 : 66);
    const trailTop = Math.max(0, orbPxY - trailHeight);
    const trailGrad = ctx.createLinearGradient(orbPxX, trailTop, orbPxX, orbPxY);
    trailGrad.addColorStop(0, 'rgba(185, 28, 28, 0)');
    trailGrad.addColorStop(0.35, 'rgba(234, 88, 12, 0.35)');
    trailGrad.addColorStop(0.78, 'rgba(245, 158, 11, 0.72)');
    trailGrad.addColorStop(1, 'rgba(254, 240, 138, 0.92)');

    const sway = Math.sin(elapsed * 18) * 4;
    ctx.fillStyle = trailGrad;
    ctx.beginPath();
    ctx.moveTo(orbPxX - 24, orbPxY - 4);
    ctx.quadraticCurveTo(orbPxX - 14 + sway, orbPxY - trailHeight * 0.55, orbPxX + sway * 1.4, trailTop);
    ctx.quadraticCurveTo(orbPxX + 14 + sway, orbPxY - trailHeight * 0.55, orbPxX + 24, orbPxY - 4);
    ctx.closePath();
    ctx.fill();

    // Złote ogniwo / wstęga łącząca tabliczkę z kulą ognistą
    ctx.fillStyle = '#9e2a2b';
    ctx.fillRect(orbPxX - 3, geom.plaqueTop + (geom.plaqueH || 74) - 2, 6, 12);
    ctx.fillStyle = '#f2c94c';
    ctx.fillRect(orbPxX - 1, geom.plaqueTop + (geom.plaqueH || 74) - 2, 2, 12);

    // Iskry w śladzie
    for (let i = 0; i < state.embers.length; i += 1) {
      const emb = state.embers[i];
      const alpha = Math.max(0, Math.min(1, emb.life / emb.maxLife));
      ctx.fillStyle = emb.color;
      ctx.globalAlpha = alpha;
      const ex = Math.round(emb.nx * w);
      const ey = Math.round(emb.ny * h);
      ctx.fillRect(ex, ey, emb.size, emb.size);
    }
    ctx.globalAlpha = 1;

    // Zewnętrzna poświata kuli oblężniczej
    const pulseR = 30 + Math.sin(elapsed * 10) * 3;
    const orbGlow = ctx.createRadialGradient(orbPxX, orbPxY, 4, orbPxX, orbPxY, pulseR);
    orbGlow.addColorStop(0, 'rgba(254, 240, 138, 0.96)');
    orbGlow.addColorStop(0.45, 'rgba(245, 158, 11, 0.65)');
    orbGlow.addColorStop(1, 'rgba(220, 38, 38, 0)');
    ctx.fillStyle = orbGlow;
    ctx.beginPath();
    ctx.arc(orbPxX, orbPxY, pulseR, 0, Math.PI * 2);
    ctx.fill();

    // Płonąca kula / pieczęć kruka
    ctx.fillStyle = '#991b1b';
    ctx.beginPath();
    ctx.arc(orbPxX, orbPxY, 14, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(orbPxX, orbPxY, 10, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fef9c3';
    ctx.beginPath();
    ctx.arc(orbPxX, orbPxY, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawParryBeam(ctx, w, h, orbPxX, orbPxY, elapsed) {
    const shot = state.shot;
    if (!shot) return;

    const origin = getShieldOrigin(shot.index, w, h);
    const sx = origin.x;
    const sy = origin.y;
    const tx = orbPxX;
    const ty = orbPxY;

    let alpha = 1;
    let reach = 1;

    if (!shot.resolved) {
      const p = Math.max(0, Math.min(1, 1 - shot.timer / shot.duration));
      reach = Math.min(1, p / 0.5);
    } else {
      const since = elapsed - shot.resolvedAtElapsed;
      if (since < 0 || since >= 0.22) return;
      alpha = 1 - since / 0.22;
    }

    const curX = sx + (tx - sx) * reach;
    const curY = sy + (ty - sy) * reach;

    ctx.save();
    ctx.lineCap = 'round';

    // Zewnętrzna złota łuna promienia
    ctx.strokeStyle =
      shot.resolved && !shot.isCorrect
        ? 'rgba(248, 113, 113, ' + (0.45 * alpha).toFixed(3) + ')'
        : 'rgba(242, 201, 76, ' + (0.45 * alpha).toFixed(3) + ')';
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(curX, curY);
    ctx.stroke();

    // Jasny złoty promień odbicia
    ctx.strokeStyle =
      shot.resolved && !shot.isCorrect
        ? 'rgba(252, 165, 165, ' + (0.88 * alpha).toFixed(3) + ')'
        : 'rgba(253, 224, 71, ' + (0.9 * alpha).toFixed(3) + ')';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(curX, curY);
    ctx.stroke();

    // Biało-złoty rdzeń
    ctx.strokeStyle = 'rgba(255, 251, 235, ' + (0.98 * alpha).toFixed(3) + ')';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(curX, curY);
    ctx.stroke();

    // Rozbłysk przy tarczy
    ctx.fillStyle = 'rgba(254, 240, 138, ' + (0.85 * alpha).toFixed(3) + ')';
    ctx.beginPath();
    ctx.arc(sx, sy, 10, 0, Math.PI * 2);
    ctx.fill();

    // Rozbłysk na czole promienia / trafieniu
    const tipGrad = ctx.createRadialGradient(curX, curY, 2, curX, curY, 28);
    tipGrad.addColorStop(0, 'rgba(255, 255, 240, ' + alpha.toFixed(3) + ')');
    tipGrad.addColorStop(0.5, 'rgba(250, 204, 21, ' + (0.75 * alpha).toFixed(3) + ')');
    tipGrad.addColorStop(1, 'rgba(250, 204, 21, 0)');
    ctx.fillStyle = tipGrad;
    ctx.beginPath();
    ctx.arc(curX, curY, 28, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  const DefenseGame = {
    id: 'defense',
    order: 5,
    icon: '🛡️',
    name: 'Obrona Grodu',
    stageClass: 'arcade-stage-defense',
    shortDesc: 'Odbij nadlatujący pocisk właściwą tarczą na murze',
    controlsHint:
      'Wybierz właściwą tarczę: kliknij / dotknij lub naciśnij 1, 2 albo 3, zanim pocisk uderzy w mur!',

    start: function (host) {
      ensureStyles();
      state.host = host || null;
      state.question = null;
      state.orbY = START_Y;
      state.orbX = 0.5;
      state.roundElapsed = 0;
      state.fallDuration = host && host.mode === 'practice' ? 20 : 16;
      state.locked = false;
      state.shot = null;
      state.embers = [];
      state.lastPlaqueLeft = null;
      state.lastPlaqueTop = null;

      buildDom(host);
      loadRound(host);
    },

    onNextRound: function (host) {
      state.host = host || state.host;
      loadRound(state.host);
    },

    update: function (dt, host) {
      if (!host || !state.question) return;
      state.host = host;

      const safeDt = Math.max(0, Number(dt) || 0);
      const emberDt = Math.min(safeDt, 0.1);

      // Aktualizuj iskry śladu
      for (let i = state.embers.length - 1; i >= 0; i -= 1) {
        const emb = state.embers[i];
        emb.life -= emberDt;
        if (emb.life <= 0) {
          state.embers.splice(i, 1);
        } else {
          emb.nx += emb.vx * emberDt;
          emb.ny += emb.vy * emberDt;
        }
      }

      if (state.shot) {
        if (!state.shot.resolved) {
          state.shot.timer -= safeDt;
          if (state.shot.timer <= 0) {
            resolveShot(host);
          }
        }
        return;
      }

      if (state.locked) return;

      state.roundElapsed += safeDt;
      const progress = Math.min(1, state.roundElapsed / state.fallDuration);
      state.orbY = START_Y + progress * (WALL_Y - START_Y);

      positionOrbDom();

      // Dodaj żarzące iskry za opadającym pociskiem
      if (state.embers.length < 28 && Math.random() < 0.65) {
        const cw = (state.rootEl && state.rootEl.clientWidth) || 900;
        const ch = (state.rootEl && state.rootEl.clientHeight) || 600;
        const geom = computeOrbGeometry(cw, ch);
        const colors = ['#fef08a', '#f59e0b', '#ef4444'];
        state.embers.push({
          nx: state.orbX + (Math.random() - 0.5) * 0.04,
          ny: geom.orbPxY / ch - 0.015,
          vx: (Math.random() - 0.5) * 0.05,
          vy: -(0.07 + Math.random() * 0.1),
          size: 2 + Math.floor(Math.random() * 3),
          color: colors[Math.floor(Math.random() * colors.length)],
          life: 0.28 + Math.random() * 0.28,
          maxLife: 0.56
        });
      }

      if (progress >= 1) {
        handleWallImpact(host);
      }
    },

    renderCanvas: function (ctx, w, h, host) {
      if (!ctx || !w || !h) return;
      const activeHost = host || state.host;
      const elapsed = activeHost && typeof activeHost.elapsed === 'number' ? activeHost.elapsed : 0;
      const wallTopY = Math.round(h * WALL_Y);

      const geom = computeOrbGeometry(w, h);
      state.orbX = geom.orbNormX;
      positionOrbDom(w, h);

      drawRampartWall(ctx, w, h, wallTopY, elapsed);
      drawHeroGuard(ctx, w, h, wallTopY, elapsed, activeHost);
      if (state.question) {
        drawProjectile(ctx, w, h, geom, elapsed);
        drawParryBeam(ctx, w, h, geom.orbPxX, geom.orbPxY, elapsed);
      }
    },

    onKeyDown: function (e, host) {
      if (!e || state.locked || !state.question) return;
      const code = e.code;
      const key = e.key;
      let idx = -1;

      if (code === 'Digit1' || code === 'Numpad1' || key === '1') {
        idx = 0;
      } else if (code === 'Digit2' || code === 'Numpad2' || key === '2') {
        idx = 1;
      } else if (code === 'Digit3' || code === 'Numpad3' || key === '3') {
        idx = 2;
      }

      if (idx >= 0) {
        if (typeof e.preventDefault === 'function') {
          e.preventDefault();
        }
        fireShield(idx, host || state.host);
      }
    },

    destroy: function () {
      if (state.rootEl) {
        state.rootEl.innerHTML = '';
      }
      state.host = null;
      state.rootEl = null;
      state.orbEl = null;
      state.orbBadgeEl = null;
      state.orbTextEl = null;
      state.shieldsWrapEl = null;
      state.shieldButtons = [];
      state.question = null;
      state.shot = null;
      state.embers = [];
      state.locked = true;
      state.lastPlaqueLeft = null;
      state.lastPlaqueTop = null;
    }
  };

  if (
    typeof window !== 'undefined' &&
    window.HistGame &&
    typeof window.HistGame.registerArcadeGame === 'function'
  ) {
    window.HistGame.registerArcadeGame(DefenseGame);
  }
})();
