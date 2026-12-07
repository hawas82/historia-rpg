(function () {
  'use strict';

  const HistGame = window.HistGame;
  if (!HistGame || typeof HistGame.registerArcadeGame !== 'function') return;

  const STYLE_ID = 'arcade-style-catcher';
  const LANE_COUNT = 3;
  const STAGGER_Y = [0.0, -0.30, -0.60];
  const CHALLENGE_FALL_SEC = 11.0;
  const PRACTICE_FALL_SEC = 13.5;
  const BOOST_MULT = 3.2;

  const state = {
    host: null,
    container: null,
    bannerEl: null,
    badgesEl: null,
    promptEl: null,
    playfieldEl: null,
    laneEls: [],
    scrollsLayerEl: null,
    controlsEl: null,
    ctrlBtns: [],
    boostBtn: null,
    question: null,
    scrolls: [],
    boatLane: 1,
    visualX: 0.5,
    boatTilt: 0,
    roundResolved: false,
    boostTimer: 0,
    boostPointerDown: false,
    animTime: 0,
    onResize: null,
    onPointerUpGlobal: null
  };

  function ensureStyles() {
    if (typeof document === 'undefined') return;
    if (document.getElementById(STYLE_ID)) return;
    const head = document.head || document.getElementsByTagName('head')[0];
    if (!head) return;

    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent =
      '.arcade-stage-catcher {' +
      '  display: flex;' +
      '  flex-direction: column;' +
      '  width: 100%;' +
      '  height: 100%;' +
      '  overflow: hidden;' +
      '  user-select: none;' +
      '  -webkit-user-select: none;' +
      '}' +
      '.arcade-stage-catcher .catcher-banner {' +
      '  flex-shrink: 0;' +
      '  position: relative;' +
      '  z-index: 5;' +
      '  margin: 8px 14px 4px;' +
      '  padding: 8px 16px 9px;' +
      '  background: linear-gradient(180deg, var(--parchment-light, #faf1dc) 0%, var(--parchment-mid, #e8d3a7) 100%);' +
      '  color: var(--ink, #23170d);' +
      '  border: 3px solid var(--wood-dark, #3b2718);' +
      '  border-radius: var(--radius-md, 10px);' +
      '  box-shadow: inset 0 0 0 2px var(--parchment-edge, #cfb079), 0 6px 14px rgba(14, 8, 3, 0.45);' +
      '  display: flex;' +
      '  flex-direction: column;' +
      '  align-items: center;' +
      '  gap: 4px;' +
      '  text-align: center;' +
      '}' +
      '.arcade-stage-catcher .catcher-banner-badges {' +
      '  display: flex;' +
      '  flex-wrap: wrap;' +
      '  align-items: center;' +
      '  justify-content: center;' +
      '  gap: 6px;' +
      '}' +
      '.arcade-stage-catcher .catcher-badge {' +
      '  display: inline-flex;' +
      '  align-items: center;' +
      '  gap: 4px;' +
      '  padding: 2px 9px;' +
      '  border-radius: 999px;' +
      '  font-family: var(--font-display, "Pixelify Sans", "Trebuchet MS", sans-serif);' +
      '  font-size: 0.78rem;' +
      '  font-weight: 700;' +
      '  letter-spacing: 0.03em;' +
      '  line-height: 1.25;' +
      '}' +
      '.arcade-stage-catcher .catcher-badge.is-main {' +
      '  background: var(--wood-dark, #3b2718);' +
      '  color: var(--gold-bright, #f2c94c);' +
      '}' +
      '.arcade-stage-catcher .catcher-badge.is-cat {' +
      '  background: var(--parchment, #f4e8cd);' +
      '  color: var(--wood-dark, #3b2718);' +
      '  border: 1.5px solid var(--wood-mid, #5a3b24);' +
      '}' +
      '.arcade-stage-catcher .catcher-badge.is-reverse {' +
      '  background: #4c1d95;' +
      '  color: #ede9fe;' +
      '}' +
      '.arcade-stage-catcher .catcher-badge.is-retry {' +
      '  background: #b45309;' +
      '  color: #fef3c7;' +
      '}' +
      '.arcade-stage-catcher .catcher-banner-prompt {' +
      '  font-family: var(--font-body, "Nunito", "Trebuchet MS", sans-serif);' +
      '  font-weight: 800;' +
      '  font-size: clamp(0.95rem, 2vw, 1.22rem);' +
      '  line-height: 1.26;' +
      '  color: var(--ink, #23170d);' +
      '  overflow-wrap: break-word;' +
      '  word-break: normal;' +
      '  max-width: 100%;' +
      '}' +
      '.arcade-stage-catcher .catcher-playfield {' +
      '  position: relative;' +
      '  flex: 1;' +
      '  min-height: 0;' +
      '  overflow: hidden;' +
      '}' +
      '.arcade-stage-catcher .catcher-lanes {' +
      '  position: absolute;' +
      '  inset: 0;' +
      '  display: grid;' +
      '  grid-template-columns: repeat(3, 1fr);' +
      '  z-index: 1;' +
      '}' +
      '.arcade-stage-catcher .catcher-lane {' +
      '  position: relative;' +
      '  background: transparent;' +
      '  border: none;' +
      '  padding: 0;' +
      '  margin: 0;' +
      '  cursor: pointer;' +
      '  outline: none;' +
      '  transition: background 0.14s ease;' +
      '}' +
      '.arcade-stage-catcher .catcher-lane:hover {' +
      '  background: rgba(255, 242, 194, 0.06);' +
      '}' +
      '.arcade-stage-catcher .catcher-lane.is-active {' +
      '  background: linear-gradient(180deg, rgba(242, 201, 76, 0.02) 0%, rgba(242, 201, 76, 0.14) 100%);' +
      '}' +
      '.arcade-stage-catcher .catcher-lane:focus-visible {' +
      '  box-shadow: inset 0 0 0 3px var(--gold-bright, #f2c94c);' +
      '}' +
      '.arcade-stage-catcher .catcher-lane-buoy {' +
      '  position: absolute;' +
      '  left: 50%;' +
      '  bottom: 24%;' +
      '  transform: translateX(-50%);' +
      '  padding: 1px 8px;' +
      '  border-radius: 999px;' +
      '  font-family: var(--font-display, "Pixelify Sans", "Trebuchet MS", sans-serif);' +
      '  font-size: 0.74rem;' +
      '  font-weight: 700;' +
      '  background: rgba(26, 17, 9, 0.56);' +
      '  color: rgba(250, 241, 220, 0.72);' +
      '  border: 1px solid rgba(207, 176, 121, 0.35);' +
      '  pointer-events: none;' +
      '  transition: background 0.14s ease, color 0.14s ease, border-color 0.14s ease;' +
      '}' +
      '.arcade-stage-catcher .catcher-lane.is-active .catcher-lane-buoy {' +
      '  background: rgba(59, 39, 24, 0.88);' +
      '  color: var(--gold-bright, #f2c94c);' +
      '  border-color: var(--gold-bright, #f2c94c);' +
      '}' +
      '.arcade-stage-catcher .catcher-scrolls-layer {' +
      '  position: absolute;' +
      '  inset: 0;' +
      '  pointer-events: none;' +
      '  z-index: 3;' +
      '}' +
      '.arcade-stage-catcher .catcher-scroll {' +
      '  position: absolute;' +
      '  width: min(296px, 31%);' +
      '  padding: 7px 12px 8px;' +
      '  background: linear-gradient(180deg, #fff9ea 0%, #f4e2b8 65%, #e6cb8e 100%);' +
      '  color: var(--ink, #23170d);' +
      '  border: 2.5px solid var(--wood-dark, #3b2718);' +
      '  border-top: 6px solid #8d5b34;' +
      '  border-bottom: 6px solid #8d5b34;' +
      '  border-radius: 8px;' +
      '  box-shadow: inset 0 0 0 1.5px var(--parchment-edge, #cfb079), 0 6px 14px rgba(14, 8, 3, 0.45);' +
      '  text-align: center;' +
      '  pointer-events: none;' +
      '  transition: border-color 0.12s ease, box-shadow 0.12s ease;' +
      '}' +
      '.arcade-stage-catcher .catcher-scroll.is-aligned {' +
      '  box-shadow: inset 0 0 0 2px var(--gold-bright, #f2c94c), 0 0 0 2px rgba(242, 201, 76, 0.55), 0 8px 16px rgba(14, 8, 3, 0.5);' +
      '}' +
      '.arcade-stage-catcher .catcher-scroll.is-hit {' +
      '  background: linear-gradient(180deg, #dcfce7 0%, #86efac 100%);' +
      '  border-color: #166534;' +
      '  border-top-color: #15803d;' +
      '  border-bottom-color: #15803d;' +
      '  box-shadow: 0 0 0 3px rgba(74, 222, 128, 0.85), 0 8px 18px rgba(20, 83, 45, 0.45);' +
      '  transform: scale(1.04);' +
      '}' +
      '.arcade-stage-catcher .catcher-scroll.is-miss {' +
      '  background: linear-gradient(180deg, #fee2e2 0%, #fca5a5 100%);' +
      '  border-color: #991b1b;' +
      '  border-top-color: #7f1d1d;' +
      '  border-bottom-color: #7f1d1d;' +
      '  box-shadow: 0 0 0 3px rgba(248, 113, 113, 0.82), 0 8px 18px rgba(127, 29, 29, 0.45);' +
      '  animation: catcherShake 0.34s ease;' +
      '}' +
      '.arcade-stage-catcher .catcher-scroll.is-hidden {' +
      '  opacity: 0;' +
      '  visibility: hidden;' +
      '}' +
      '.arcade-stage-catcher .catcher-scroll-lane {' +
      '  display: inline-block;' +
      '  font-family: var(--font-display, "Pixelify Sans", "Trebuchet MS", sans-serif);' +
      '  font-size: 0.70rem;' +
      '  font-weight: 700;' +
      '  padding: 1px 7px;' +
      '  border-radius: 999px;' +
      '  background: var(--wood-dark, #3b2718);' +
      '  color: var(--gold-bright, #f2c94c);' +
      '  margin-bottom: 3px;' +
      '  line-height: 1.2;' +
      '}' +
      '.arcade-stage-catcher .catcher-scroll-text {' +
      '  font-family: var(--font-body, "Nunito", "Trebuchet MS", sans-serif);' +
      '  font-weight: 800;' +
      '  font-size: clamp(0.84rem, 1.35vw, 0.98rem);' +
      '  line-height: 1.26;' +
      '  overflow-wrap: break-word;' +
      '  word-break: normal;' +
      '}' +
      '.arcade-stage-catcher .catcher-controls {' +
      '  position: relative;' +
      '  z-index: 5;' +
      '  flex-shrink: 0;' +
      '  display: flex;' +
      '  justify-content: center;' +
      '  align-items: center;' +
      '  gap: 8px;' +
      '  padding: 6px 10px 8px;' +
      '  background: linear-gradient(180deg, rgba(16, 10, 5, 0.12) 0%, rgba(16, 10, 5, 0.56) 100%);' +
      '}' +
      '.arcade-stage-catcher .catcher-ctrl-btn {' +
      '  min-width: 92px;' +
      '  padding: 6px 12px;' +
      '  font-size: 0.9rem;' +
      '}' +
      '.arcade-stage-catcher .catcher-ctrl-btn.is-active {' +
      '  background: linear-gradient(180deg, #f4cf58 0%, #d49d28 100%);' +
      '  color: #241608;' +
      '  border-color: #54360a;' +
      '  box-shadow: 0 0 0 2px rgba(242, 201, 76, 0.55);' +
      '}' +
      '@keyframes catcherShake {' +
      '  0%, 100% { transform: translateX(0); }' +
      '  25% { transform: translateX(-5px); }' +
      '  75% { transform: translateX(5px); }' +
      '}' +
      '@media (max-width: 720px) {' +
      '  .arcade-stage-catcher .catcher-banner {' +
      '    margin: 6px 8px 2px;' +
      '    padding: 6px 10px 7px;' +
      '    gap: 3px;' +
      '  }' +
      '  .arcade-stage-catcher .catcher-badge {' +
      '    font-size: 0.70rem;' +
      '    padding: 1px 7px;' +
      '  }' +
      '  .arcade-stage-catcher .catcher-banner-prompt {' +
      '    font-size: 0.90rem;' +
      '    line-height: 1.22;' +
      '  }' +
      '  .arcade-stage-catcher .catcher-scroll {' +
      '    width: min(210px, 44%);' +
      '    padding: 5px 8px 6px;' +
      '    border-top-width: 5px;' +
      '    border-bottom-width: 5px;' +
      '  }' +
      '  .arcade-stage-catcher .catcher-scroll-lane {' +
      '    font-size: 0.64rem;' +
      '    padding: 1px 6px;' +
      '    margin-bottom: 2px;' +
      '  }' +
      '  .arcade-stage-catcher .catcher-scroll-text {' +
      '    font-size: 0.77rem;' +
      '    line-height: 1.22;' +
      '  }' +
      '  .arcade-stage-catcher .catcher-controls {' +
      '    gap: 5px;' +
      '    padding: 5px 6px 6px;' +
      '  }' +
      '  .arcade-stage-catcher .catcher-ctrl-btn {' +
      '    min-width: 0;' +
      '    flex: 1 1 auto;' +
      '    padding: 6px 5px;' +
      '    font-size: 0.78rem;' +
      '  }' +
      '}';

    head.appendChild(style);
  }

  function shuffleLanes() {
    const arr = [0, 1, 2];
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function laneToX(lane) {
    const clamped = Math.max(0, Math.min(LANE_COUNT - 1, Number(lane) || 0));
    return (clamped * 2 + 1) / (LANE_COUNT * 2);
  }

  function getCatchLineY(h) {
    const controlsH = state.controlsEl ? state.controlsEl.offsetHeight || 46 : 46;
    const maxSafe = Math.max(180, h - controlsH - 28);
    return Math.min(Math.round(h * 0.80), maxSafe);
  }

  function updateScrollAlignmentHighlight() {
    for (let i = 0; i < state.scrolls.length; i += 1) {
      const s = state.scrolls[i];
      if (!s || !s.el) continue;
      s.el.classList.toggle('is-aligned', !s.resolved && s.lane === state.boatLane);
    }
  }

  function updateLaneUi() {
    for (let i = 0; i < state.laneEls.length; i += 1) {
      const el = state.laneEls[i];
      if (!el) continue;
      const isAct = i === state.boatLane;
      el.classList.toggle('is-active', isAct);
      el.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    }
    for (let i = 0; i < state.ctrlBtns.length; i += 1) {
      const btn = state.ctrlBtns[i];
      if (!btn) continue;
      const isAct = i === state.boatLane;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    }
    updateScrollAlignmentHighlight();
  }

  function setLane(lane, host) {
    const next = Math.max(0, Math.min(LANE_COUNT - 1, Number(lane) || 0));
    if (state.roundResolved) return;
    const changed = next !== state.boatLane;
    state.boatLane = next;
    updateLaneUi();
    if (changed && host && typeof host.playSound === 'function') {
      host.playSound('arcadeMove');
    }
  }

  function triggerBoost(durationSec) {
    if (state.roundResolved) return;
    state.boostTimer = Math.max(state.boostTimer, durationSec || 0.45);
  }

  function positionScrolls() {
    const pf = state.playfieldEl;
    const container = state.container;
    if (!pf) return;

    const pfW = pf.clientWidth || (container && container.clientWidth) || 800;
    const pfH = pf.clientHeight || 460;
    const pfTop = pf.offsetTop || 80;
    const controlsH = state.controlsEl ? state.controlsEl.offsetHeight || 46 : 46;
    const stageH = (container && container.clientHeight) || (pfTop + pfH + controlsH);
    const catchInStage = getCatchLineY(stageH);
    const catchInPf = Math.max(120, catchInStage - pfTop);
    const topStart = 8;
    const margin = 8;

    for (let i = 0; i < state.scrolls.length; i += 1) {
      const s = state.scrolls[i];
      if (!s || !s.el) continue;

      const cardW = s.el.offsetWidth || Math.min(280, Math.round(pfW * 0.42));
      const cardH = s.el.offsetHeight || 68;
      const centerPx = laneToX(s.lane) * pfW;
      const maxLeft = Math.max(margin, pfW - cardW - margin);
      const leftPx = Math.max(margin, Math.min(maxLeft, centerPx - cardW / 2));

      const clampedY = Math.min(1.0, s.y);
      const travelDist = Math.max(120, catchInPf - cardH - topStart);
      const topPx = topStart + clampedY * travelDist;

      s.el.style.left = Math.round(leftPx) + 'px';
      s.el.style.top = Math.round(topPx) + 'px';
    }
  }

  function clearScrollsDom() {
    if (state.scrollsLayerEl) {
      state.scrollsLayerEl.innerHTML = '';
    }
    state.scrolls = [];
  }

  function createScrollElement(opt, lane) {
    if (typeof document === 'undefined') return null;
    const card = document.createElement('div');
    card.className = 'catcher-scroll';
    card.setAttribute('data-lane', String(lane));

    const laneBadge = document.createElement('div');
    laneBadge.className = 'catcher-scroll-lane';
    laneBadge.textContent = 'Tor ' + (lane + 1);
    card.appendChild(laneBadge);

    const txt = document.createElement('div');
    txt.className = 'catcher-scroll-text';
    txt.textContent = opt && opt.text ? String(opt.text) : '';
    card.appendChild(txt);

    return card;
  }

  function renderBanner(q) {
    if (!state.badgesEl || !state.promptEl || typeof document === 'undefined') return;

    state.badgesEl.innerHTML = '';

    const mainBadge = document.createElement('span');
    mainBadge.className = 'catcher-badge is-main';
    mainBadge.textContent = '⛵ ZŁAP PASUJĄCY ZWÓJ';
    state.badgesEl.appendChild(mainBadge);

    if (q.categoryMeta) {
      const catBadge = document.createElement('span');
      catBadge.className = 'catcher-badge is-cat';
      catBadge.textContent =
        (q.categoryMeta.icon ? q.categoryMeta.icon + ' ' : '') +
        (q.categoryMeta.label || 'POJĘCIE');
      state.badgesEl.appendChild(catBadge);
    }

    if (q.isReverse) {
      const revBadge = document.createElement('span');
      revBadge.className = 'catcher-badge is-reverse';
      revBadge.textContent = '🔄 DOPASUJ HASŁO';
      state.badgesEl.appendChild(revBadge);
    }

    if (q.isRetry) {
      const retryBadge = document.createElement('span');
      retryBadge.className = 'catcher-badge is-retry';
      retryBadge.textContent = '↻ POWTÓRKA';
      state.badgesEl.appendChild(retryBadge);
    }

    state.promptEl.textContent = q.promptText ? String(q.promptText) : '';
  }

  function spawnRound(host) {
    if (!host || typeof host.nextQuestion !== 'function') return;
    const q = host.nextQuestion({ distractorCount: 2 });
    clearScrollsDom();
    if (!q) {
      state.question = null;
      return;
    }

    state.question = q;
    state.roundResolved = false;
    state.boostTimer = 0;

    renderBanner(q);

    const options = Array.isArray(q.options) ? q.options.slice(0, LANE_COUNT) : [];
    const lanes = shuffleLanes();
    const scrolls = [];

    for (let i = 0; i < options.length; i += 1) {
      const opt = options[i];
      const lane = lanes[i % lanes.length];
      const y = STAGGER_Y[i] !== undefined ? STAGGER_Y[i] : -0.30 * i;
      const el = createScrollElement(opt, lane);
      if (state.scrollsLayerEl && el) {
        state.scrollsLayerEl.appendChild(el);
      }
      scrolls.push({
        opt: opt,
        lane: lane,
        y: y,
        resolved: false,
        el: el
      });
    }

    state.scrolls = scrolls;
    updateScrollAlignmentHighlight();
    positionScrolls();
  }

  function buildDom(host) {
    if (typeof document === 'undefined' || !state.container) return;

    const root = state.container;
    root.innerHTML = '';

    // 1. Górny przypięty baner pytania
    const banner = document.createElement('div');
    banner.className = 'catcher-banner';
    banner.setAttribute('role', 'status');
    banner.setAttribute('aria-live', 'polite');

    const badges = document.createElement('div');
    badges.className = 'catcher-banner-badges';
    banner.appendChild(badges);

    const prompt = document.createElement('div');
    prompt.className = 'catcher-banner-prompt';
    banner.appendChild(prompt);

    root.appendChild(banner);

    // 2. Pole gry z 3 klikalnymi torami i warstwą zwojów
    const playfield = document.createElement('div');
    playfield.className = 'catcher-playfield';

    const lanesWrap = document.createElement('div');
    lanesWrap.className = 'catcher-lanes';
    const laneEls = [];

    for (let i = 0; i < LANE_COUNT; i += 1) {
      const laneBtn = document.createElement('button');
      laneBtn.type = 'button';
      laneBtn.className = 'catcher-lane';
      laneBtn.setAttribute('data-lane', String(i));
      laneBtn.setAttribute('aria-label', 'Tor ' + (i + 1) + ' — skieruj łódź');

      const buoy = document.createElement('span');
      buoy.className = 'catcher-lane-buoy';
      buoy.textContent = String(i + 1);
      laneBtn.appendChild(buoy);

      laneBtn.addEventListener('click', () => {
        setLane(i, state.host || host);
      });

      lanesWrap.appendChild(laneBtn);
      laneEls.push(laneBtn);
    }

    const scrollsLayer = document.createElement('div');
    scrollsLayer.className = 'catcher-scrolls-layer';

    playfield.appendChild(lanesWrap);
    playfield.appendChild(scrollsLayer);
    root.appendChild(playfield);

    // 3. Dolny pasek przycisków dotykowych
    const controls = document.createElement('div');
    controls.className = 'catcher-controls';

    const laneLabels = ['◀ Lewo', 'Środek', 'Prawo ▶'];
    const ctrlBtns = [];
    for (let i = 0; i < LANE_COUNT; i += 1) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-wood btn-sm catcher-ctrl-btn';
      btn.setAttribute('data-lane-btn', String(i));
      btn.textContent = laneLabels[i];
      btn.addEventListener('click', () => {
        setLane(i, state.host || host);
      });
      controls.appendChild(btn);
      ctrlBtns.push(btn);
    }

    const boostBtn = document.createElement('button');
    boostBtn.type = 'button';
    boostBtn.id = 'btn-catcher-boost';
    boostBtn.className = 'btn btn-gold btn-sm catcher-ctrl-btn catcher-boost-btn';
    boostBtn.title = 'Przyspiesz opadanie zwojów (↓ / Spacja)';
    boostBtn.textContent = '▼ Przyspiesz';
    boostBtn.addEventListener('pointerdown', (ev) => {
      ev.preventDefault();
      state.boostPointerDown = true;
      triggerBoost(0.35);
    });
    boostBtn.addEventListener('pointerup', () => {
      state.boostPointerDown = false;
    });
    boostBtn.addEventListener('pointerleave', () => {
      state.boostPointerDown = false;
    });
    boostBtn.addEventListener('pointercancel', () => {
      state.boostPointerDown = false;
    });
    boostBtn.addEventListener('click', () => {
      triggerBoost(0.45);
    });
    controls.appendChild(boostBtn);

    root.appendChild(controls);

    state.bannerEl = banner;
    state.badgesEl = badges;
    state.promptEl = prompt;
    state.playfieldEl = playfield;
    state.laneEls = laneEls;
    state.scrollsLayerEl = scrollsLayer;
    state.controlsEl = controls;
    state.ctrlBtns = ctrlBtns;
    state.boostBtn = boostBtn;
  }

  function cleanupEvents() {
    if (typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
      if (state.onResize) {
        window.removeEventListener('resize', state.onResize);
      }
      if (state.onPointerUpGlobal) {
        window.removeEventListener('pointerup', state.onPointerUpGlobal);
        window.removeEventListener('pointercancel', state.onPointerUpGlobal);
      }
    }
    state.onResize = null;
    state.onPointerUpGlobal = null;
  }

  function drawWaterAndLanes(ctx, w, h, catchY, t, host) {
    const waterTopY = Math.min(Math.round(h * 0.73), catchY - 22);
    const laneW = w / LANE_COUNT;
    const isNight = host && host.theme === 'wawel';

    // Subtelne podświetlenie aktywnego toru w przestrzeni wody/nieba
    const activeX = state.boatLane * laneW;
    const laneGlow = ctx.createLinearGradient(0, Math.round(h * 0.14), 0, catchY + 12);
    laneGlow.addColorStop(0, 'rgba(242, 201, 76, 0.02)');
    laneGlow.addColorStop(1, 'rgba(242, 201, 76, 0.18)');
    ctx.fillStyle = laneGlow;
    ctx.fillRect(Math.round(activeX), Math.round(h * 0.14), Math.round(laneW), catchY - Math.round(h * 0.14) + 12);

    // Przerywane linie podziału 3 torów
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 240, 200, 0.2)';
    ctx.lineWidth = 2;
    ctx.setLineDash([7, 7]);
    for (let i = 1; i < LANE_COUNT; i += 1) {
      const lx = Math.round(laneW * i);
      ctx.beginPath();
      ctx.moveTo(lx, Math.round(h * 0.16));
      ctx.lineTo(lx, h);
      ctx.stroke();
    }
    ctx.restore();

    // Brzeg rzeki i tafla wody
    ctx.fillStyle = isNight ? '#4c4138' : '#9c784c';
    ctx.fillRect(0, waterTopY - 4, w, 5);
    ctx.fillStyle = isNight ? '#70604c' : '#cfb079';
    ctx.fillRect(0, waterTopY - 4, w, 2);

    const waterGrad = ctx.createLinearGradient(0, waterTopY, 0, h);
    if (isNight) {
      waterGrad.addColorStop(0, '#1c466d');
      waterGrad.addColorStop(0.5, '#12304d');
      waterGrad.addColorStop(1, '#0b1e33');
    } else {
      waterGrad.addColorStop(0, '#276b99');
      waterGrad.addColorStop(0.45, '#194a70');
      waterGrad.addColorStop(1, '#0f2f4b');
    }
    ctx.fillStyle = waterGrad;
    ctx.fillRect(0, waterTopY, w, h - waterTopY);

    // Linia łapania na poziomie łodzi
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 245, 210, 0.18)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([5, 6]);
    ctx.beginPath();
    ctx.moveTo(8, catchY);
    ctx.lineTo(w - 8, catchY);
    ctx.stroke();
    ctx.restore();

    // Falujące refleksy na wodzie (pixel-art)
    const waterH = Math.max(24, h - waterTopY);
    const waveRows = [
      { yFrac: 0.16, speed: 24, step: 38, color: 'rgba(191, 227, 255, 0.34)', len: 16 },
      { yFrac: 0.44, speed: -18, step: 46, color: 'rgba(255, 242, 194, 0.22)', len: 20 },
      { yFrac: 0.72, speed: 14, step: 52, color: 'rgba(147, 197, 253, 0.26)', len: 18 }
    ];

    for (let r = 0; r < waveRows.length; r += 1) {
      const row = waveRows[r];
      const baseY = waterTopY + Math.round(waterH * row.yFrac);
      ctx.fillStyle = row.color;
      const offset = ((t * row.speed) % row.step + row.step) % row.step;
      for (let x = -row.step + offset; x < w + row.step; x += row.step) {
        const wy = baseY + Math.round(Math.sin(t * 2.4 + x * 0.04 + r) * 2);
        ctx.fillRect(Math.round(x), wy, row.len, 2);
      }
    }
  }

  function drawSzkutaBoat(ctx, w, h, catchY, t, host) {
    const compact = w < 520;
    const boatX = state.visualX * w;
    const targetX = laneToX(state.boatLane);
    const diff = targetX - state.visualX;
    const isMoving = Math.abs(diff) > 0.015;
    const bobY = Math.sin(t * 3.1) * 2.2;

    const hullW = compact ? 86 : 114;
    const hullH = compact ? 20 : 24;
    const heroSize = compact ? 38 : 48;
    const deckY = Math.round(catchY + 4 + bobY);

    ctx.save();
    ctx.translate(Math.round(boatX), deckY);
    ctx.rotate(state.boatTilt);

    // 1. Cień i kilwater pod kadłubem szkuty
    ctx.fillStyle = 'rgba(8, 20, 34, 0.4)';
    ctx.beginPath();
    ctx.ellipse(0, hullH - 2, hullW * 0.46, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    if (isMoving) {
      const wakeDir = diff > 0 ? -1 : 1;
      ctx.fillStyle = 'rgba(191, 227, 255, 0.55)';
      ctx.fillRect(Math.round(wakeDir * (hullW * 0.42)), hullH - 6, wakeDir * 14, 2);
      ctx.fillRect(Math.round(wakeDir * (hullW * 0.48)), hullH - 2, wakeDir * 18, 2);
    }

    // 2. Maszt i żagiel z tyłu (przesunięty lekko, żeby nie zasłaniać bohatera)
    const mastX = compact ? -14 : -18;
    const mastH = compact ? 52 : 66;
    ctx.fillStyle = '#3b2412';
    ctx.fillRect(mastX - 2, -mastH, 4, mastH + 2);
    ctx.fillStyle = '#6e4726';
    ctx.fillRect(mastX - 1, -mastH, 2, mastH);

    // Reja i płócienny żagiel
    const sailTop = -mastH + 8;
    const sailW = compact ? 32 : 40;
    const sailH = compact ? 30 : 38;
    ctx.fillStyle = '#5a3b24';
    ctx.fillRect(mastX - Math.round(sailW * 0.35), sailTop - 2, sailW, 3);

    ctx.fillStyle = '#faf1dc';
    ctx.beginPath();
    ctx.moveTo(mastX - Math.round(sailW * 0.3), sailTop);
    ctx.lineTo(mastX + Math.round(sailW * 0.65), sailTop);
    ctx.quadraticCurveTo(
      mastX + Math.round(sailW * 0.78),
      sailTop + sailH * 0.5,
      mastX + Math.round(sailW * 0.58),
      sailTop + sailH
    );
    ctx.lineTo(mastX - Math.round(sailW * 0.3), sailTop + sailH - 2);
    ctx.closePath();
    ctx.fill();

    // Zdobienie żagla
    ctx.fillStyle = '#cfb079';
    ctx.fillRect(mastX - Math.round(sailW * 0.25), sailTop + sailH - 5, Math.round(sailW * 0.8), 3);
    ctx.fillStyle = '#9e2a2b';
    ctx.fillRect(mastX + 2, sailTop + 7, 4, Math.round(sailH * 0.52));
    ctx.fillRect(mastX - 4, sailTop + 13, 16, 4);

    // Proporczyk na szczycie masztu
    const waveTip = Math.round(Math.sin(t * 5.4) * 2);
    ctx.fillStyle = '#b82c2d';
    ctx.beginPath();
    ctx.moveTo(mastX + 2, -mastH);
    ctx.lineTo(mastX + (compact ? 18 : 24), -mastH + 3 + waveTip);
    ctx.lineTo(mastX + 2, -mastH + 7);
    ctx.closePath();
    ctx.fill();

    // 3. Pokład łodzi
    ctx.fillStyle = '#6d4726';
    ctx.fillRect(-Math.round(hullW * 0.36), -3, Math.round(hullW * 0.72), 6);

    // 4. Postać bohatera w łodzi (host.getHeroCanvas)
    const heroDir = isMoving ? (diff < 0 ? 'left' : 'right') : 'down';
    const walkFrame = isMoving ? (Math.floor(t * 10) % 2 === 0 ? 1 : 2) : 0;
    const heroCanvas =
      host && typeof host.getHeroCanvas === 'function'
        ? host.getHeroCanvas(heroDir, walkFrame)
        : null;

    if (heroCanvas && heroCanvas.width > 0 && heroCanvas.height > 0) {
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        heroCanvas,
        0,
        0,
        heroCanvas.width,
        heroCanvas.height,
        Math.round(-heroSize / 2 + 4),
        Math.round(-heroSize + 8),
        heroSize,
        heroSize
      );
      ctx.restore();
    }

    // 5. Przednia burta drewnianej szkuty
    const halfTop = Math.round(hullW / 2);
    const halfBot = Math.round(hullW * 0.36);

    ctx.fillStyle = '#5a3b24';
    ctx.beginPath();
    ctx.moveTo(-halfTop, 0);
    ctx.lineTo(halfTop, 0);
    ctx.lineTo(halfBot, hullH - 2);
    ctx.lineTo(-halfBot, hullH - 2);
    ctx.closePath();
    ctx.fill();

    // Dolne zacienione deski kadłuba
    ctx.fillStyle = '#3b2718';
    ctx.beginPath();
    ctx.moveTo(-Math.round(hullW * 0.43), Math.round(hullH * 0.48));
    ctx.lineTo(Math.round(hullW * 0.43), Math.round(hullH * 0.48));
    ctx.lineTo(halfBot, hullH - 2);
    ctx.lineTo(-halfBot, hullH - 2);
    ctx.closePath();
    ctx.fill();

    // Złocista listwa burty i obrys
    ctx.fillStyle = '#c99c52';
    ctx.fillRect(-halfTop, -2, hullW, 4);
    ctx.strokeStyle = '#22140a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-halfTop, -2);
    ctx.lineTo(halfTop, -2);
    ctx.lineTo(halfBot, hullH - 2);
    ctx.lineTo(-halfBot, hullH - 2);
    ctx.closePath();
    ctx.stroke();

    // Nity / ozdobne gwoździe na burcie
    ctx.fillStyle = '#f2c94c';
    for (let nx = -halfBot + 10; nx <= halfBot - 10; nx += 16) {
      ctx.fillRect(nx, 4, 2, 2);
    }

    // Biała piana wody przy linii zanurzenia
    ctx.fillStyle = 'rgba(224, 242, 254, 0.72)';
    const foamShift = Math.round(Math.sin(t * 4.5) * 2);
    ctx.fillRect(-halfBot + 4 + foamShift, hullH - 2, halfBot * 2 - 8, 2);

    ctx.restore();
  }

  HistGame.registerArcadeGame({
    id: 'catcher',
    order: 3,
    icon: '⛵',
    name: 'Łapacz Skarbów',
    stageClass: 'arcade-stage-catcher',
    shortDesc: 'Steruj łodzią i łap pasujące zwoje, omijaj zmyłki',
    controlsHint:
      'Steruj łodzią: ◀ ▶ / A D lub kliknij tor (1–3), żeby złapać właściwy zwój i ominąć zmyłki.',

    start: function (host) {
      cleanupEvents();
      clearScrollsDom();
      ensureStyles();

      state.host = host || null;
      state.container = host && host.container ? host.container : null;
      state.boatLane = 1;
      state.visualX = laneToX(1);
      state.boatTilt = 0;
      state.roundResolved = false;
      state.boostTimer = 0;
      state.boostPointerDown = false;
      state.animTime = 0;
      state.question = null;
      state.scrolls = [];

      buildDom(host);
      updateLaneUi();

      if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
        state.onResize = function () {
          positionScrolls();
        };
        state.onPointerUpGlobal = function () {
          state.boostPointerDown = false;
        };
        window.addEventListener('resize', state.onResize);
        window.addEventListener('pointerup', state.onPointerUpGlobal);
        window.addEventListener('pointercancel', state.onPointerUpGlobal);
      }

      spawnRound(host);
    },

    onNextRound: function (host) {
      state.host = host || state.host;
      state.roundResolved = false;
      state.boostTimer = 0;
      state.boostPointerDown = false;
      spawnRound(state.host);
    },

    update: function (dt, host) {
      const activeHost = host || state.host;
      if (!activeHost) return;

      const safeDt = Math.max(0, Math.min(Number(dt) || 0, 0.1));
      state.animTime += safeDt;

      const targetX = laneToX(state.boatLane);
      state.visualX += (targetX - state.visualX) * Math.min(1, safeDt * 14);
      state.boatTilt = Math.max(-0.12, Math.min(0.12, (targetX - state.visualX) * 0.45));

      if (state.roundResolved || !state.question) {
        return;
      }

      let speedMult = 1;
      if (state.boostPointerDown || state.boostTimer > 0) {
        speedMult = BOOST_MULT;
        state.boostTimer = Math.max(0, state.boostTimer - safeDt);
      }

      const fallSec = activeHost.mode === 'practice' ? PRACTICE_FALL_SEC : CHALLENGE_FALL_SEC;
      const stepY = (safeDt / fallSec) * speedMult;

      for (let i = 0; i < state.scrolls.length; i += 1) {
        const s = state.scrolls[i];
        if (!s.resolved) {
          s.y += stepY;
        }
      }

      positionScrolls();

      const pending = state.scrolls
        .filter((s) => !s.resolved && s.y >= 1.0)
        .sort((a, b) => b.y - a.y);

      for (let i = 0; i < pending.length; i += 1) {
        const s = pending[i];
        if (state.roundResolved) break;

        const burstX = laneToX(s.lane);

        if (s.lane === state.boatLane) {
          s.resolved = true;
          state.roundResolved = true;
          if (s.opt && s.opt.isCorrect) {
            if (s.el) s.el.classList.add('is-hit');
            if (typeof activeHost.recordHit === 'function') {
              activeHost.recordHit(state.question.card, {
                speedBonus: 20,
                burstX: burstX,
                burstY: 0.78
              });
            }
          } else {
            if (s.el) s.el.classList.add('is-miss');
            if (typeof activeHost.recordMiss === 'function') {
              activeHost.recordMiss(state.question.card, {
                reasonText: 'Złapano zmyłkę!',
                burstX: burstX,
                burstY: 0.78
              });
            }
          }
          break;
        } else {
          s.resolved = true;
          if (s.opt && s.opt.isCorrect) {
            if (s.el) s.el.classList.add('is-miss');
            state.roundResolved = true;
            if (typeof activeHost.recordMiss === 'function') {
              activeHost.recordMiss(state.question.card, {
                reasonText: 'Właściwy zwój odpłynął!',
                burstX: burstX,
                burstY: 0.78
              });
            }
            break;
          } else {
            if (s.el) s.el.classList.add('is-hidden');
            if (typeof activeHost.playSound === 'function') {
              activeHost.playSound('splash');
            }
            if (typeof activeHost.spawnParticles === 'function') {
              activeHost.spawnParticles(burstX, 0.78, '#93c5fd', 10);
            }
          }
        }
      }
    },

    renderCanvas: function (ctx, w, h, host) {
      if (!ctx || !w || !h) return;
      const activeHost = host || state.host;
      const t =
        activeHost && typeof activeHost.elapsed === 'number'
          ? activeHost.elapsed
          : state.animTime;
      const catchY = getCatchLineY(h);

      drawWaterAndLanes(ctx, w, h, catchY, t, activeHost);
      drawSzkutaBoat(ctx, w, h, catchY, t, activeHost);
    },

    onKeyDown: function (e, host) {
      if (!e || state.roundResolved) return;
      const activeHost = host || state.host;
      const code = e.code || '';
      const key = e.key || '';

      if (code === 'ArrowLeft' || code === 'KeyA' || key === 'ArrowLeft' || key === 'a' || key === 'A') {
        if (typeof e.preventDefault === 'function') e.preventDefault();
        setLane(state.boatLane - 1, activeHost);
      } else if (code === 'ArrowRight' || code === 'KeyD' || key === 'ArrowRight' || key === 'd' || key === 'D') {
        if (typeof e.preventDefault === 'function') e.preventDefault();
        setLane(state.boatLane + 1, activeHost);
      } else if (code === 'Digit1' || code === 'Numpad1' || key === '1') {
        if (typeof e.preventDefault === 'function') e.preventDefault();
        setLane(0, activeHost);
      } else if (code === 'Digit2' || code === 'Numpad2' || key === '2') {
        if (typeof e.preventDefault === 'function') e.preventDefault();
        setLane(1, activeHost);
      } else if (code === 'Digit3' || code === 'Numpad3' || key === '3') {
        if (typeof e.preventDefault === 'function') e.preventDefault();
        setLane(2, activeHost);
      } else if (
        code === 'ArrowDown' ||
        code === 'KeyS' ||
        code === 'Space' ||
        key === 'ArrowDown' ||
        key === 's' ||
        key === 'S' ||
        key === ' '
      ) {
        if (typeof e.preventDefault === 'function') e.preventDefault();
        triggerBoost(0.45);
      }
    },

    destroy: function () {
      cleanupEvents();
      clearScrollsDom();
      if (state.container) {
        state.container.innerHTML = '';
      }
      state.host = null;
      state.container = null;
      state.bannerEl = null;
      state.badgesEl = null;
      state.promptEl = null;
      state.playfieldEl = null;
      state.laneEls = [];
      state.scrollsLayerEl = null;
      state.controlsEl = null;
      state.ctrlBtns = [];
      state.boostBtn = null;
      state.question = null;
      state.scrolls = [];
      state.roundResolved = false;
      state.boostTimer = 0;
      state.boostPointerDown = false;
    }
  });
})();
