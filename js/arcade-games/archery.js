(function () {
  'use strict';

  const HistGame = typeof window !== 'undefined' ? window.HistGame : null;
  if (!HistGame || typeof HistGame.registerArcadeGame !== 'function') {
    return;
  }

  const STYLE_ID = 'arcade-style-archery';
  const SHOT_DURATION = 0.18;
  const CHALLENGE_TIME = 18;
  const PRACTICE_TIME = 24;

  const state = {
    active: false,
    locked: false,
    host: null,
    question: null,
    maxTime: CHALLENGE_TIME,
    timer: CHALLENGE_TIME,
    targets: [],
    shot: null,
    impactedAt: null,
    resizeBound: false
  };

  let dom = null;

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function ensureStyles() {
    if (
      typeof document === 'undefined' ||
      !document.head ||
      typeof document.getElementById !== 'function' ||
      typeof document.createElement !== 'function'
    ) {
      return;
    }
    if (document.getElementById(STYLE_ID)) return;

    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '.arcade-stage-archery {',
      '  padding: 10px 16px 8px;',
      '  gap: 8px;',
      '  justify-content: space-between;',
      '  align-items: center;',
      '  user-select: none;',
      '  -webkit-user-select: none;',
      '}',
      '',
      '.arcade-stage-archery .arch-prompt-card {',
      '  width: min(740px, 100%);',
      '  flex-shrink: 0;',
      '  background: linear-gradient(180deg, var(--parchment-light, #faf1dc) 0%, var(--parchment, #f4e8cd) 65%, var(--parchment-mid, #e8d3a7) 100%);',
      '  color: var(--ink, #23170d);',
      '  border: 3px solid var(--wood-dark, #3b2718);',
      '  border-radius: var(--radius-md, 10px);',
      '  box-shadow:',
      '    inset 0 0 0 2px var(--parchment-edge, #cfb079),',
      '    0 8px 18px rgba(14, 8, 3, 0.5);',
      '  padding: 9px 14px 10px;',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 6px;',
      '}',
      '',
      '.arcade-stage-archery .arch-prompt-head {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  gap: 8px;',
      '}',
      '',
      '.arcade-stage-archery .arch-badge {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 5px;',
      '  padding: 2px 10px;',
      '  border-radius: 999px;',
      '  font-family: var(--font-display, "Pixelify Sans", sans-serif);',
      '  font-size: 0.82rem;',
      '  font-weight: 700;',
      '  letter-spacing: 0.03em;',
      '  background: var(--wood-dark, #3b2718);',
      '  color: var(--gold-bright, #f2c94c);',
      '}',
      '',
      '.arcade-stage-archery .arch-badge.is-reverse {',
      '  background: #4c1d95;',
      '  color: #ede9fe;',
      '}',
      '',
      '.arcade-stage-archery .arch-badge.is-retry {',
      '  background: var(--amber, #b45309);',
      '  color: var(--amber-soft, #fef3c7);',
      '}',
      '',
      '.arcade-stage-archery .arch-timer-label {',
      '  font-family: var(--font-display, "Pixelify Sans", sans-serif);',
      '  font-size: 0.88rem;',
      '  font-weight: 700;',
      '  color: var(--wood-dark, #3b2718);',
      '  padding: 1px 8px;',
      '  border-radius: 6px;',
      '  background: rgba(207, 176, 121, 0.35);',
      '  border: 1px solid var(--parchment-edge, #cfb079);',
      '  white-space: nowrap;',
      '}',
      '',
      '.arcade-stage-archery .arch-timer-label.is-warn {',
      '  color: #92400e;',
      '  background: var(--amber-soft, #fef3c7);',
      '  border-color: var(--gold, #d4a030);',
      '}',
      '',
      '.arcade-stage-archery .arch-timer-label.is-danger {',
      '  color: #fff;',
      '  background: var(--crimson, #9e2a2b);',
      '  border-color: var(--crimson-dark, #731c1d);',
      '}',
      '',
      '.arcade-stage-archery .arch-prompt-text {',
      '  font-family: var(--font-body, "Nunito", sans-serif);',
      '  font-weight: 800;',
      '  font-size: clamp(0.98rem, 2.2vw, 1.24rem);',
      '  line-height: 1.26;',
      '  color: var(--ink, #23170d);',
      '  text-align: center;',
      '  overflow-wrap: break-word;',
      '  word-break: normal;',
      '}',
      '',
      '.arcade-stage-archery .arch-timer-track {',
      '  width: 100%;',
      '  height: 9px;',
      '  background: rgba(59, 39, 24, 0.22);',
      '  border: 2px solid var(--wood-dark, #3b2718);',
      '  border-radius: 999px;',
      '  overflow: hidden;',
      '}',
      '',
      '.arcade-stage-archery .arch-timer-fill {',
      '  height: 100%;',
      '  width: 100%;',
      '  background: linear-gradient(90deg, var(--emerald, #2c6e49) 0%, var(--gold, #d4a030) 65%, var(--gold-bright, #f2c94c) 100%);',
      '  border-radius: 999px;',
      '}',
      '',
      '.arcade-stage-archery .arch-timer-fill.is-warn {',
      '  background: linear-gradient(90deg, #b45309 0%, #f59e0b 100%);',
      '}',
      '',
      '.arcade-stage-archery .arch-timer-fill.is-danger {',
      '  background: linear-gradient(90deg, var(--crimson-dark, #731c1d) 0%, #ef4444 100%);',
      '}',
      '',
      '.arcade-stage-archery .arch-rails {',
      '  width: min(1140px, 100%);',
      '  flex: 1 1 auto;',
      '  min-height: 0;',
      '  display: flex;',
      '  flex-direction: column;',
      '  justify-content: space-evenly;',
      '  gap: 8px;',
      '}',
      '',
      '.arcade-stage-archery .arch-rail {',
      '  position: relative;',
      '  flex: 1 1 0;',
      '  min-height: 58px;',
      '  display: flex;',
      '  align-items: center;',
      '  width: 100%;',
      '}',
      '',
      '.arcade-stage-archery .arch-target {',
      '  position: relative;',
      '  left: 0;',
      '  flex: 0 0 auto;',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 10px;',
      '  width: auto;',
      '  min-width: 176px;',
      '  max-width: min(420px, 44%);',
      '  padding: 7px 13px 8px 8px;',
      '  background: linear-gradient(180deg, var(--parchment-light, #faf1dc) 0%, var(--parchment-mid, #e8d3a7) 100%);',
      '  color: var(--ink, #23170d);',
      '  border: 3px solid var(--wood-dark, #3b2718);',
      '  border-bottom-width: 5px;',
      '  border-radius: var(--radius-md, 10px);',
      '  box-shadow:',
      '    inset 0 0 0 2px rgba(255, 250, 235, 0.65),',
      '    0 6px 14px rgba(14, 8, 3, 0.5);',
      '  cursor: pointer;',
      '  font-family: var(--font-body, "Nunito", sans-serif);',
      '  text-align: left;',
      '  touch-action: manipulation;',
      '  transition: border-color 0.14s ease, box-shadow 0.14s ease, filter 0.14s ease;',
      '}',
      '',
      '.arcade-stage-archery .arch-target:hover:not(.is-locked) {',
      '  border-color: var(--gold, #d4a030);',
      '  box-shadow:',
      '    0 0 0 3px rgba(242, 201, 76, 0.55),',
      '    0 8px 18px rgba(14, 8, 3, 0.58);',
      '  filter: brightness(1.03);',
      '}',
      '',
      '.arcade-stage-archery .arch-target:focus-visible {',
      '  outline: 3px solid var(--gold-bright, #f2c94c);',
      '  outline-offset: 2px;',
      '}',
      '',
      '.arcade-stage-archery .arch-target.is-locked {',
      '  cursor: default;',
      '}',
      '',
      '.arcade-stage-archery .arch-target.is-targeted {',
      '  border-color: var(--gold, #d4a030);',
      '  box-shadow:',
      '    0 0 0 3px rgba(242, 201, 76, 0.72),',
      '    0 8px 18px rgba(14, 8, 3, 0.58);',
      '}',
      '',
      '.arcade-stage-archery .arch-target.is-hit-correct {',
      '  background: linear-gradient(180deg, #dcfce7 0%, #86efac 100%);',
      '  border-color: #166534;',
      '  box-shadow:',
      '    inset 0 0 0 2px rgba(255, 255, 255, 0.55),',
      '    0 0 0 4px rgba(74, 222, 128, 0.78),',
      '    0 8px 20px rgba(14, 8, 3, 0.55);',
      '}',
      '',
      '.arcade-stage-archery .arch-target.is-hit-wrong {',
      '  background: linear-gradient(180deg, #fee2e2 0%, #fca5a5 100%);',
      '  border-color: var(--crimson, #9e2a2b);',
      '  box-shadow:',
      '    0 0 0 4px rgba(248, 113, 113, 0.75),',
      '    0 8px 18px rgba(14, 8, 3, 0.55);',
      '  animation: archTargetShake 0.32s ease;',
      '}',
      '',
      '.arcade-stage-archery .arch-bullseye {',
      '  position: relative;',
      '  flex-shrink: 0;',
      '  width: 42px;',
      '  height: 42px;',
      '  border-radius: 50%;',
      '  background: radial-gradient(',
      '    circle,',
      '    #f2c94c 0%,',
      '    #f2c94c 28%,',
      '    #9e2a2b 29%,',
      '    #9e2a2b 58%,',
      '    #faf1dc 59%,',
      '    #faf1dc 82%,',
      '    #3b2718 83%,',
      '    #3b2718 100%',
      '  );',
      '  border: 2px solid var(--wood-dark, #3b2718);',
      '  box-shadow: 0 2px 5px rgba(14, 8, 3, 0.35);',
      '  display: grid;',
      '  place-items: center;',
      '}',
      '',
      '.arcade-stage-archery .arch-key-num {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  min-width: 21px;',
      '  height: 21px;',
      '  padding: 0 4px;',
      '  border-radius: 999px;',
      '  background: var(--wood-dark, #3b2718);',
      '  color: var(--gold-bright, #f2c94c);',
      '  border: 2px solid var(--parchment-light, #faf1dc);',
      '  font-family: var(--font-display, "Pixelify Sans", sans-serif);',
      '  font-size: 0.88rem;',
      '  font-weight: 700;',
      '  line-height: 1;',
      '  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.45);',
      '}',
      '',
      '.arcade-stage-archery .arch-target.is-hit-correct .arch-key-num {',
      '  background: #166534;',
      '  color: #fff;',
      '}',
      '',
      '.arcade-stage-archery .arch-target.is-hit-wrong .arch-key-num {',
      '  background: var(--crimson-dark, #731c1d);',
      '  color: #fff;',
      '}',
      '',
      '.arcade-stage-archery .arch-target-text {',
      '  font-family: var(--font-body, "Nunito", sans-serif);',
      '  font-weight: 800;',
      '  font-size: clamp(0.84rem, 1.55vw, 1.02rem);',
      '  line-height: 1.24;',
      '  color: var(--ink, #23170d);',
      '  overflow-wrap: break-word;',
      '  word-break: normal;',
      '  white-space: normal;',
      '}',
      '',
      '.arcade-stage-archery .arch-hero-zone {',
      '  width: 100%;',
      '  height: 82px;',
      '  flex-shrink: 0;',
      '  pointer-events: none;',
      '}',
      '',
      '@keyframes archTargetShake {',
      '  0%, 100% { transform: translateX(0); }',
      '  22% { transform: translateX(-6px); }',
      '  50% { transform: translateX(6px); }',
      '  78% { transform: translateX(-4px); }',
      '}',
      '',
      '@media (max-width: 640px) {',
      '  .arcade-stage-archery {',
      '    padding: 7px 8px 6px;',
      '    gap: 6px;',
      '  }',
      '',
      '  .arcade-stage-archery .arch-prompt-card {',
      '    padding: 7px 10px 8px;',
      '    gap: 5px;',
      '  }',
      '',
      '  .arcade-stage-archery .arch-badge {',
      '    font-size: 0.74rem;',
      '    padding: 2px 8px;',
      '  }',
      '',
      '  .arcade-stage-archery .arch-timer-label {',
      '    font-size: 0.8rem;',
      '  }',
      '',
      '  .arcade-stage-archery .arch-prompt-text {',
      '    font-size: 0.94rem;',
      '    line-height: 1.24;',
      '  }',
      '',
      '  .arcade-stage-archery .arch-timer-track {',
      '    height: 8px;',
      '  }',
      '',
      '  .arcade-stage-archery .arch-rails {',
      '    gap: 6px;',
      '  }',
      '',
      '  .arcade-stage-archery .arch-rail {',
      '    min-height: 52px;',
      '  }',
      '',
      '  .arcade-stage-archery .arch-target {',
      '    gap: 8px;',
      '    min-width: 148px;',
      '    max-width: min(246px, 69%);',
      '    padding: 6px 10px 7px 7px;',
      '    border-width: 2px;',
      '    border-bottom-width: 4px;',
      '  }',
      '',
      '  .arcade-stage-archery .arch-bullseye {',
      '    width: 34px;',
      '    height: 34px;',
      '  }',
      '',
      '  .arcade-stage-archery .arch-key-num {',
      '    min-width: 19px;',
      '    height: 19px;',
      '    font-size: 0.78rem;',
      '  }',
      '',
      '  .arcade-stage-archery .arch-target-text {',
      '    font-size: 0.82rem;',
      '    line-height: 1.2;',
      '  }',
      '',
      '  .arcade-stage-archery .arch-hero-zone {',
      '    height: 66px;',
      '  }',
      '}'
    ].join('\n');

    document.head.appendChild(style);
  }

  function handleResize() {
    positionTargetsDom();
  }

  function bindResize() {
    if (typeof window === 'undefined' || typeof window.addEventListener !== 'function' || state.resizeBound) return;
    window.addEventListener('resize', handleResize);
    state.resizeBound = true;
  }

  function unbindResize() {
    if (typeof window === 'undefined' || typeof window.removeEventListener !== 'function' || !state.resizeBound) return;
    window.removeEventListener('resize', handleResize);
    state.resizeBound = false;
  }

  function buildDom(host) {
    if (typeof document === 'undefined' || !host || !host.container) return;
    const container = host.container;
    container.innerHTML = '';

    const promptCard = document.createElement('div');
    promptCard.className = 'arch-prompt-card';

    const promptHead = document.createElement('div');
    promptHead.className = 'arch-prompt-head';

    const badgeEl = document.createElement('span');
    badgeEl.className = 'arch-badge';

    const timerLabelEl = document.createElement('span');
    timerLabelEl.className = 'arch-timer-label';

    promptHead.appendChild(badgeEl);
    promptHead.appendChild(timerLabelEl);

    const promptTextEl = document.createElement('div');
    promptTextEl.className = 'arch-prompt-text';
    promptTextEl.setAttribute('role', 'status');
    promptTextEl.setAttribute('aria-live', 'polite');

    const timerTrack = document.createElement('div');
    timerTrack.className = 'arch-timer-track';
    timerTrack.setAttribute('aria-hidden', 'true');

    const timerFillEl = document.createElement('div');
    timerFillEl.className = 'arch-timer-fill';
    timerTrack.appendChild(timerFillEl);

    promptCard.appendChild(promptHead);
    promptCard.appendChild(promptTextEl);
    promptCard.appendChild(timerTrack);

    const railsWrap = document.createElement('div');
    railsWrap.className = 'arch-rails';

    const rails = [];
    const targets = [];
    const bullseyes = [];
    const targetTexts = [];

    for (let i = 0; i < 3; i += 1) {
      const rail = document.createElement('div');
      rail.className = 'arch-rail';
      rail.dataset.rail = String(i);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'arch-target';
      btn.dataset.index = String(i);
      btn.dataset.key = String(i + 1);

      const bullseye = document.createElement('span');
      bullseye.className = 'arch-bullseye';
      bullseye.setAttribute('aria-hidden', 'true');

      const keyNum = document.createElement('span');
      keyNum.className = 'arch-key-num';
      keyNum.textContent = String(i + 1);
      bullseye.appendChild(keyNum);

      const textSpan = document.createElement('span');
      textSpan.className = 'arch-target-text';

      btn.appendChild(bullseye);
      btn.appendChild(textSpan);

      btn.addEventListener('click', function () {
        fireAtTarget(i, state.host);
      });

      rail.appendChild(btn);
      railsWrap.appendChild(rail);

      rails.push(rail);
      targets.push(btn);
      bullseyes.push(bullseye);
      targetTexts.push(textSpan);
    }

    const heroZone = document.createElement('div');
    heroZone.className = 'arch-hero-zone';
    heroZone.setAttribute('aria-hidden', 'true');

    container.appendChild(promptCard);
    container.appendChild(railsWrap);
    container.appendChild(heroZone);

    dom = {
      promptCard: promptCard,
      badge: badgeEl,
      timerLabel: timerLabelEl,
      promptText: promptTextEl,
      timerFill: timerFillEl,
      railsWrap: railsWrap,
      rails: rails,
      targets: targets,
      bullseyes: bullseyes,
      targetTexts: targetTexts,
      heroZone: heroZone
    };
  }

  function updateTimerDom() {
    if (!dom) return;
    const ratio = state.maxTime > 0 ? clamp(state.timer / state.maxTime, 0, 1) : 0;
    const pct = (ratio * 100).toFixed(2) + '%';
    dom.timerFill.style.width = pct;

    const secs = Math.max(0, Math.ceil(state.timer));
    dom.timerLabel.textContent = '⏱ ' + secs + ' s';

    const isDanger = ratio <= 0.22;
    const isWarn = !isDanger && ratio <= 0.4;
    dom.timerFill.classList.toggle('is-warn', isWarn);
    dom.timerFill.classList.toggle('is-danger', isDanger);
    dom.timerLabel.classList.toggle('is-warn', isWarn);
    dom.timerLabel.classList.toggle('is-danger', isDanger);
  }

  function positionTargetsDom() {
    if (!dom || !dom.rails) return;
    for (let i = 0; i < state.targets.length; i += 1) {
      const t = state.targets[i];
      const railEl = dom.rails[i];
      const btnEl = dom.targets[i];
      if (!railEl || !btnEl) continue;

      const railW = railEl.clientWidth || 0;
      const btnW = btnEl.offsetWidth || 0;
      if (railW <= 0 || btnW <= 0) continue;

      const edgePad = railW < 420 ? 4 : 10;
      const maxTravel = Math.max(0, railW - btnW - edgePad * 2);
      const leftPx = edgePad + clamp(t.pos, 0, 1) * maxTravel;
      btnEl.style.left = leftPx.toFixed(1) + 'px';
    }
  }

  function updateTargetsMotion(dt) {
    for (let i = 0; i < state.targets.length; i += 1) {
      const t = state.targets[i];
      t.pos += t.dir * t.speed * dt;
      if (t.pos >= 1) {
        t.pos = 1 - (t.pos - 1);
        t.dir = -1;
      } else if (t.pos <= 0) {
        t.pos = -t.pos;
        t.dir = 1;
      }
      t.pos = clamp(t.pos, 0, 1);
    }
    positionTargetsDom();
  }

  function getRawNormalizedElementCenter(el, fallbackX, fallbackY) {
    if (typeof document === 'undefined' || typeof document.getElementById !== 'function' || !el) {
      return { nx: fallbackX, ny: fallbackY };
    }
    const canvasEl = document.getElementById('arcade-canvas');
    if (
      !canvasEl ||
      typeof canvasEl.getBoundingClientRect !== 'function' ||
      typeof el.getBoundingClientRect !== 'function'
    ) {
      return { nx: fallbackX, ny: fallbackY };
    }
    const cRect = canvasEl.getBoundingClientRect();
    const eRect = el.getBoundingClientRect();
    if (!cRect || cRect.width <= 0 || cRect.height <= 0 || !eRect || eRect.width <= 0 || eRect.height <= 0) {
      return { nx: fallbackX, ny: fallbackY };
    }
    return {
      nx: (eRect.left + eRect.width / 2 - cRect.left) / cRect.width,
      ny: (eRect.top + eRect.height / 2 - cRect.top) / cRect.height
    };
  }

  function getTargetCanvasPoint(idx, w, h) {
    const t = state.targets[idx];
    const fallbackX = 0.2 + (t ? t.pos : 0.5) * 0.6;
    const fallbackY = 0.28 + idx * 0.17;
    const el = dom && ((dom.bullseyes && dom.bullseyes[idx]) || (dom.targets && dom.targets[idx]));
    const norm = getRawNormalizedElementCenter(el, fallbackX, fallbackY);
    return {
      x: norm.nx * w,
      y: norm.ny * h
    };
  }

  function getBurstCoordinates(idx) {
    const t = state.targets[idx];
    const fallbackX = 0.2 + (t ? t.pos : 0.5) * 0.6;
    const fallbackY = 0.28 + idx * 0.17;
    const el = dom && ((dom.targets && dom.targets[idx]) || (dom.bullseyes && dom.bullseyes[idx]));
    const norm = getRawNormalizedElementCenter(el, fallbackX, fallbackY);
    return {
      burstX: clamp(norm.nx, 0.08, 0.92),
      burstY: clamp(norm.ny, 0.14, 0.86)
    };
  }

  function fireAtTarget(idx, host) {
    if (!state.active || state.locked || !state.question) return;
    if (idx < 0 || idx >= state.targets.length) return;
    const activeHost = host || state.host;
    if (!activeHost) return;

    state.locked = true;
    state.shot = {
      targetIndex: idx,
      elapsed: 0,
      remainingTime: state.timer,
      impacted: false
    };

    if (dom && dom.targets) {
      for (let i = 0; i < dom.targets.length; i += 1) {
        dom.targets[i].classList.add('is-locked');
        dom.targets[i].classList.toggle('is-targeted', i === idx);
      }
    }

    if (typeof activeHost.playSound === 'function') {
      activeHost.playSound('arcadeMove');
    }
  }

  function resolveShot(host) {
    const activeHost = host || state.host;
    const q = state.question;
    const shot = state.shot;
    if (!activeHost || !q || !shot) return;

    const idx = shot.targetIndex;
    const target = state.targets[idx];
    if (!target) return;

    state.impactedAt = typeof activeHost.elapsed === 'number' ? activeHost.elapsed : 0;
    const burst = getBurstCoordinates(idx);

    if (dom && dom.targets) {
      for (let i = 0; i < dom.targets.length; i += 1) {
        dom.targets[i].classList.remove('is-targeted');
      }
    }

    if (target.isCorrect) {
      if (dom && dom.targets[idx]) {
        dom.targets[idx].classList.add('is-hit-correct');
      }
      const speedBonus = state.maxTime > 0
        ? Math.round((shot.remainingTime / state.maxTime) * 50)
        : 0;
      if (typeof activeHost.recordHit === 'function') {
        activeHost.recordHit(q.card, {
          speedBonus: speedBonus,
          burstX: burst.burstX,
          burstY: burst.burstY
        });
      }
    } else {
      if (dom && dom.targets[idx]) {
        dom.targets[idx].classList.add('is-hit-wrong');
      }
      for (let i = 0; i < state.targets.length; i += 1) {
        if (state.targets[i].isCorrect && dom && dom.targets[i]) {
          dom.targets[i].classList.add('is-hit-correct');
        }
      }
      if (typeof activeHost.recordMiss === 'function') {
        activeHost.recordMiss(q.card, {
          burstX: burst.burstX,
          burstY: burst.burstY
        });
      }
    }
  }

  function buildTargetConfigs(options, mode) {
    const isPractice = mode === 'practice';
    const baseSpeeds = isPractice ? [0.16, 0.21, 0.13] : [0.23, 0.30, 0.19];
    const startPositions = [
      0.08 + Math.random() * 0.22,
      0.66 + Math.random() * 0.26,
      0.32 + Math.random() * 0.32
    ];
    const startDirs = Math.random() < 0.5 ? [1, -1, 1] : [-1, 1, -1];
    const speedOrder = Math.random() < 0.5 ? [0, 1, 2] : [1, 2, 0];

    const list = [];
    for (let i = 0; i < options.length && i < 3; i += 1) {
      const opt = options[i];
      list.push({
        index: i,
        text: String(opt && opt.text ? opt.text : ''),
        isCorrect: Boolean(opt && opt.isCorrect),
        pos: startPositions[i],
        dir: startDirs[i],
        speed: baseSpeeds[speedOrder[i]]
      });
    }
    return list;
  }

  function loadNextRound(host) {
    if (!state.active || !host) return;

    state.locked = false;
    state.shot = null;
    state.impactedAt = null;
    state.question = null;

    const q = typeof host.nextQuestion === 'function'
      ? host.nextQuestion({ distractorCount: 2 })
      : null;
    if (!q) return;

    state.question = q;
    state.maxTime = host.mode === 'practice' ? PRACTICE_TIME : CHALLENGE_TIME;
    state.timer = state.maxTime;
    state.targets = buildTargetConfigs(q.options || [], host.mode);

    if (dom) {
      dom.badge.className = 'arch-badge';
      if (q.isRetry) {
        dom.badge.classList.add('is-retry');
        dom.badge.textContent = '↻ POWTÓRKA';
      } else if (q.isReverse) {
        dom.badge.classList.add('is-reverse');
        dom.badge.textContent = '🔄 DOPASUJ HASŁO';
      } else {
        const meta = q.categoryMeta || { icon: '📜', label: 'POJĘCIE' };
        dom.badge.textContent = (meta.icon || '📜') + ' ' + (meta.label || 'POJĘCIE');
      }

      dom.promptText.textContent = q.promptText || '';

      for (let i = 0; i < dom.rails.length; i += 1) {
        const railEl = dom.rails[i];
        const btnEl = dom.targets[i];
        const textEl = dom.targetTexts[i];
        const t = state.targets[i];

        if (!t) {
          railEl.classList.add('hidden');
          continue;
        }

        railEl.classList.remove('hidden');
        btnEl.className = 'arch-target';
        btnEl.setAttribute('aria-label', 'Tarcza ' + (i + 1) + ': ' + t.text);
        textEl.textContent = t.text;
      }

      updateTimerDom();
      positionTargetsDom();
    }
  }

  function drawWoodenRails(ctx, w, h) {
    const canvasEl =
      typeof document !== 'undefined' && typeof document.getElementById === 'function'
        ? document.getElementById('arcade-canvas')
        : null;
    const cRect = canvasEl && typeof canvasEl.getBoundingClientRect === 'function' ? canvasEl.getBoundingClientRect() : null;
    const hasRect = Boolean(cRect && cRect.width > 0 && cRect.height > 0);
    const isNarrow = w < 520;
    const count = state.targets.length || 3;

    for (let i = 0; i < count; i += 1) {
      const railEl = dom && dom.rails ? dom.rails[i] : null;
      let railLeft = isNarrow ? 12 : Math.round(w * 0.06);
      let railRight = isNarrow ? w - 12 : Math.round(w * 0.94);
      let railY = Math.round(h * (0.28 + i * 0.17));

      if (hasRect && railEl && typeof railEl.getBoundingClientRect === 'function') {
        const rRect = railEl.getBoundingClientRect();
        if (rRect && rRect.height > 0 && rRect.width > 0) {
          railLeft = Math.round(((rRect.left - cRect.left) / cRect.width) * w);
          railRight = Math.round(((rRect.right - cRect.left) / cRect.width) * w);
          railY = Math.round(((rRect.top + rRect.height / 2 - cRect.top) / cRect.height) * h);
        }
      }

      const spanW = Math.max(40, railRight - railLeft);
      const beamH = isNarrow ? 8 : 10;
      const beamY = railY - Math.round(beamH / 2);

      // Cień pod belką
      ctx.fillStyle = 'rgba(14, 8, 3, 0.36)';
      ctx.fillRect(railLeft + 4, beamY + beamH, spanW - 8, 4);

      // Drewniana belka prowadnicy
      ctx.fillStyle = '#3b2718';
      ctx.fillRect(railLeft, beamY - 1, spanW, beamH + 2);
      ctx.fillStyle = '#5a3b24';
      ctx.fillRect(railLeft + 2, beamY, spanW - 4, beamH);
      ctx.fillStyle = '#7c5436';
      ctx.fillRect(railLeft + 2, beamY, spanW - 4, 2);

      // Rowek prowadnicy (podświetlony złotem dla wybranej tarczy)
      const isTargetedRail = state.shot && state.shot.targetIndex === i;
      ctx.fillStyle = isTargetedRail ? 'rgba(242, 201, 76, 0.72)' : '#2c1d12';
      ctx.fillRect(railLeft + 8, railY - 1, spanW - 16, 2);

      // Słupki krańcowe z mosiężnym okuciem
      const postW = isNarrow ? 8 : 10;
      const postH = isNarrow ? 26 : 32;
      const postY = railY - Math.round(postH / 2);
      const leftPostX = Math.max(2, railLeft - 2);
      const rightPostX = Math.min(w - postW - 2, railRight - postW + 2);

      [leftPostX, rightPostX].forEach(function (px) {
        ctx.fillStyle = '#23170d';
        ctx.fillRect(px - 1, postY - 1, postW + 2, postH + 2);
        ctx.fillStyle = '#4b3220';
        ctx.fillRect(px, postY, postW, postH);
        ctx.fillStyle = '#7c5436';
        ctx.fillRect(px + 1, postY + 1, 2, postH - 2);
        ctx.fillStyle = '#d4a030';
        ctx.fillRect(px + 2, railY - 2, postW - 4, 4);
      });
    }
  }

  function drawPixelBow(ctx, bowX, bowY, aimAngle, u, isNocked, recoilProgress) {
    ctx.save();
    ctx.translate(bowX, bowY);
    ctx.rotate(aimAngle + Math.PI / 2);

    // Cięciwa
    let pullY = u;
    if (isNocked) {
      pullY = 4.5 * u;
    } else if (recoilProgress < 1) {
      pullY = u + Math.sin(recoilProgress * Math.PI * 3) * (1 - recoilProgress) * 1.6 * u;
    }

    ctx.strokeStyle = '#faf1dc';
    ctx.lineWidth = Math.max(1.5, u * 0.75);
    ctx.beginPath();
    ctx.moveTo(-6.5 * u, u);
    ctx.lineTo(0, pullY);
    ctx.lineTo(6.5 * u, u);
    ctx.stroke();

    // Ciemna obwódka łuku
    ctx.fillStyle = '#23170d';
    ctx.fillRect(-7.5 * u, -0.5 * u, 2 * u, 2.5 * u);
    ctx.fillRect(5.5 * u, -0.5 * u, 2 * u, 2.5 * u);
    ctx.fillRect(-6 * u, -2.5 * u, 2.5 * u, 2 * u);
    ctx.fillRect(3.5 * u, -2.5 * u, 2.5 * u, 2 * u);
    ctx.fillRect(-4 * u, -4 * u, 8 * u, 2 * u);

    // Drewno łuku
    ctx.fillStyle = '#8d5b34';
    ctx.fillRect(-7 * u, 0, 1.5 * u, 1.5 * u);
    ctx.fillRect(5.5 * u, 0, 1.5 * u, 1.5 * u);
    ctx.fillRect(-5.5 * u, -2 * u, 2 * u, 1.5 * u);
    ctx.fillRect(3.5 * u, -2 * u, 2 * u, 1.5 * u);
    ctx.fillRect(-3.5 * u, -3.5 * u, 7 * u, 1.5 * u);

    // Złoty uchwyt i końcówki
    ctx.fillStyle = '#d4a030';
    ctx.fillRect(-1.5 * u, -3.5 * u, 3 * u, 1.5 * u);
    ctx.fillStyle = '#f2c94c';
    ctx.fillRect(-7 * u, u, u, u);
    ctx.fillRect(6 * u, u, u, u);

    // Naciągnięta strzała gotowa do strzału
    if (isNocked) {
      ctx.fillStyle = '#23170d';
      ctx.fillRect(-0.8 * u, -7 * u, 1.6 * u, 11.5 * u);
      ctx.fillStyle = '#c99c52';
      ctx.fillRect(-0.5 * u, -6.5 * u, u, 10.5 * u);

      // Złoty grot
      ctx.fillStyle = '#d4a030';
      ctx.fillRect(-1.5 * u, -7.5 * u, 3 * u, 1.5 * u);
      ctx.fillStyle = '#f2c94c';
      ctx.fillRect(-u, -9 * u, 2 * u, 2 * u);
      ctx.fillStyle = '#fff8dc';
      ctx.fillRect(-0.5 * u, -9.5 * u, u, u);

      // Lotki
      ctx.fillStyle = '#9e2a2b';
      ctx.fillRect(-1.5 * u, 2.5 * u, u, 2 * u);
      ctx.fillRect(0.5 * u, 2.5 * u, u, 2 * u);
    }

    ctx.restore();
  }

  function drawFlyingArrow(ctx, x, y, angle, u, isInFlight) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle + Math.PI / 2);

    if (isInFlight) {
      ctx.fillStyle = 'rgba(250, 241, 220, 0.55)';
      ctx.fillRect(-0.5 * u, 9 * u, u, 3 * u);
      ctx.fillStyle = 'rgba(242, 201, 76, 0.4)';
      ctx.fillRect(-1.5 * u, 11 * u, u, 2 * u);
      ctx.fillRect(0.5 * u, 12 * u, u, 2 * u);
    }

    // Lotki (pióra)
    ctx.fillStyle = '#731c1d';
    ctx.fillRect(-2 * u, 4.5 * u, u, 3.5 * u);
    ctx.fillRect(u, 4.5 * u, u, 3.5 * u);
    ctx.fillStyle = '#9e2a2b';
    ctx.fillRect(-1.5 * u, 4 * u, u, 3 * u);
    ctx.fillRect(0.5 * u, 4 * u, u, 3 * u);
    ctx.fillStyle = '#faf1dc';
    ctx.fillRect(-u, 5.5 * u, 2 * u, u);

    // Drzewce strzały
    ctx.fillStyle = '#23170d';
    ctx.fillRect(-0.85 * u, -3.5 * u, 1.7 * u, 10.5 * u);
    ctx.fillStyle = '#c99c52';
    ctx.fillRect(-0.5 * u, -3 * u, u, 9.5 * u);

    // Złoty grot
    ctx.fillStyle = '#3b2718';
    ctx.fillRect(-2 * u, -5 * u, 4 * u, 2 * u);
    ctx.fillStyle = '#d4a030';
    ctx.fillRect(-1.5 * u, -5.5 * u, 3 * u, 2 * u);
    ctx.fillStyle = '#f2c94c';
    ctx.fillRect(-u, -7 * u, 2 * u, 2.5 * u);
    ctx.fillStyle = '#fff8dc';
    ctx.fillRect(-0.5 * u, -8 * u, u, 1.5 * u);

    ctx.restore();
  }

  function renderCanvas(ctx, w, h, host) {
    if (!state.active || !ctx) return;

    const isNarrow = w < 520;
    const u = isNarrow ? 2 : 3;

    // 1. Drewniane prowadnice tarcz
    drawWoodenRails(ctx, w, h);

    // 2. Stanowisko łucznika u dołu ekranu
    const heroSize = isNarrow ? 48 : 60;
    const heroX = Math.round(w * 0.5);
    const heroBottom = Math.round(h - (isNarrow ? 10 : 14));
    const heroTop = heroBottom - heroSize;

    // Linia stanowiska
    ctx.fillStyle = 'rgba(250, 241, 220, 0.2)';
    ctx.fillRect(heroX - heroSize, heroTop - 4, heroSize * 2, 2);

    // Cień pod bohaterem
    ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
    ctx.beginPath();
    ctx.ellipse(heroX, heroBottom - 3, heroSize * 0.36, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Postać gracza (plecami do gracza, skierowana na tarcze)
    const sprite = host && typeof host.getHeroCanvas === 'function'
      ? host.getHeroCanvas('up', 0)
      : null;
    if (sprite) {
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(sprite, 0, 0, 16, 16, Math.round(heroX - heroSize / 2), heroTop, heroSize, heroSize);
      ctx.restore();
    }

    // Łuk w rękach bohatera
    const elapsedTime = host && typeof host.elapsed === 'number' ? host.elapsed : 0;
    const bob = state.shot ? 0 : Math.sin(elapsedTime * 3.2) * 1.2;
    const bowX = heroX;
    const bowY = Math.round(heroTop + heroSize * 0.26 + bob);

    let aimAngle = -Math.PI / 2;
    let targetPoint = null;
    if (state.shot) {
      targetPoint = getTargetCanvasPoint(state.shot.targetIndex, w, h);
      aimAngle = Math.atan2(targetPoint.y - bowY, targetPoint.x - bowX);
    }

    const flightProgress = state.shot ? clamp(state.shot.elapsed / SHOT_DURATION, 0, 1) : 0;
    drawPixelBow(ctx, bowX, bowY, aimAngle, u, !state.shot, flightProgress);

    // 3. Lecąca lub wbita strzała
    if (state.shot && targetPoint) {
      if (!state.shot.impacted) {
        const eased = 1 - Math.pow(1 - flightProgress, 1.25);
        const ax = bowX + (targetPoint.x - bowX) * eased;
        const ay = bowY + (targetPoint.y - bowY) * eased;
        drawFlyingArrow(ctx, ax, ay, aimAngle, u, true);
      } else {
        const age = Math.max(0, elapsedTime - (state.impactedAt != null ? state.impactedAt : elapsedTime));
        const quiver = Math.sin(age * 45) * 0.05 * Math.max(0, 1 - age * 2.2);
        drawFlyingArrow(ctx, targetPoint.x, targetPoint.y, aimAngle + quiver, u, false);

        if (age < 0.5) {
          const t = state.targets[state.shot.targetIndex];
          const ringColor = t && t.isCorrect ? 'rgba(74, 222, 128, ' : 'rgba(248, 113, 113, ';
          const alpha = (1 - age / 0.5) * 0.85;
          ctx.save();
          ctx.strokeStyle = ringColor + alpha.toFixed(3) + ')';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(targetPoint.x, targetPoint.y, 10 + age * 52, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      }
    }
  }

  function start(host) {
    ensureStyles();
    unbindResize();

    state.active = true;
    state.locked = false;
    state.host = host || null;
    state.question = null;
    state.targets = [];
    state.shot = null;
    state.impactedAt = null;

    buildDom(host);
    bindResize();
    loadNextRound(host);
  }

  function onNextRound(host) {
    state.host = host || state.host;
    if (!state.active) return;
    loadNextRound(state.host);
  }

  function update(dt, host) {
    if (!state.active || !state.question) return;
    const activeHost = host || state.host;
    const safeDt = Math.max(0, Number(dt) || 0);

    if (state.shot) {
      if (!state.shot.impacted) {
        updateTargetsMotion(safeDt);
        state.shot.elapsed += safeDt;
        if (state.shot.elapsed >= SHOT_DURATION) {
          state.shot.elapsed = SHOT_DURATION;
          state.shot.impacted = true;
          resolveShot(activeHost);
        }
      }
      return;
    }

    if (state.locked) return;

    updateTargetsMotion(safeDt);

    state.timer = Math.max(0, state.timer - safeDt);
    updateTimerDom();

    if (state.timer <= 0) {
      state.locked = true;
      if (dom && dom.targets) {
        for (let i = 0; i < dom.targets.length; i += 1) {
          dom.targets[i].classList.add('is-locked');
          if (state.targets[i] && state.targets[i].isCorrect) {
            dom.targets[i].classList.add('is-hit-correct');
          }
        }
      }
      if (activeHost && typeof activeHost.recordMiss === 'function') {
        activeHost.recordMiss(state.question.card, { reasonText: 'Czas minął!' });
      }
    }
  }

  function onKeyDown(e, host) {
    if (!state.active || state.locked || !state.question || !e) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    const code = e.code;
    const key = e.key;
    let idx = -1;

    if (code === 'Digit1' || code === 'Numpad1' || (!code && key === '1')) {
      idx = 0;
    } else if (code === 'Digit2' || code === 'Numpad2' || (!code && key === '2')) {
      idx = 1;
    } else if (code === 'Digit3' || code === 'Numpad3' || (!code && key === '3')) {
      idx = 2;
    }

    if (idx >= 0 && idx < state.targets.length) {
      if (typeof e.preventDefault === 'function') e.preventDefault();
      fireAtTarget(idx, host);
    }
  }

  function destroy(host) {
    unbindResize();
    state.active = false;
    state.locked = false;
    state.question = null;
    state.targets = [];
    state.shot = null;
    state.impactedAt = null;
    state.host = null;
    dom = null;

    const targetHost = host;
    if (targetHost && targetHost.container) {
      targetHost.container.innerHTML = '';
    }
  }

  HistGame.registerArcadeGame({
    id: 'archery',
    order: 2,
    icon: '🏹',
    name: 'Turniej Łuczniczy',
    stageClass: 'arcade-stage-archery',
    shortDesc: 'Strzelaj do ruchomych tarcz z pasującą odpowiedzią',
    controlsHint: 'Kliknij lub dotknij właściwą tarczę albo naciśnij klawisz 1, 2 lub 3.',
    start: start,
    onNextRound: onNextRound,
    update: update,
    renderCanvas: renderCanvas,
    onKeyDown: onKeyDown,
    destroy: destroy
  });
})();
