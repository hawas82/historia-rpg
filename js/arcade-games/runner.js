(function () {
  'use strict';

  const root = typeof window !== 'undefined' ? window : globalThis;
  const HistGame = (root.HistGame = root.HistGame || {});
  if (typeof HistGame.registerArcadeGame !== 'function') {
    HistGame.ArcadeGames = HistGame.ArcadeGames || {};
    HistGame.registerArcadeGame = function (def) {
      if (!def || !def.id) return def;
      HistGame.ArcadeGames[def.id] = def;
      return def;
    };
  }

  const STYLE_ID = 'arcade-style-runner';
  const START_GATE_X = 0.96;
  const TARGET_GATE_X = 0.16;
  const HIT_GATE_X = 0.22;
  const LANE_Y_TOP = 0.50;
  const LANE_Y_BOTTOM = 0.72;
  const HERO_X = 0.14;

  const THEME_ROAD_PALETTES = {
    gniezno: {
      roadTop: '#9c784d',
      roadMid: '#85643d',
      roadBot: '#6e502f',
      stone: '#a89a84',
      stoneShade: '#7d705e',
      curb: '#4c321d',
      curbEdge: '#7e5938',
      median: 'rgba(54, 88, 42, 0.45)',
      postWood: '#5a3b24',
      postCap: '#e0b341'
    },
    sejm: {
      roadTop: '#967255',
      roadMid: '#7d5c43',
      roadBot: '#644631',
      stone: '#b09d8b',
      stoneShade: '#827162',
      curb: '#4a251d',
      curbEdge: '#8a5d3b',
      median: 'rgba(84, 32, 28, 0.38)',
      postWood: '#4d2b1c',
      postCap: '#f2c94c'
    },
    wisla: {
      roadTop: '#a68255',
      roadMid: '#8e6c42',
      roadBot: '#755632',
      stone: '#b5a78e',
      stoneShade: '#877964',
      curb: '#4f351e',
      curbEdge: '#8b5e34',
      median: 'rgba(65, 108, 48, 0.42)',
      postWood: '#634124',
      postCap: '#f0c44d'
    },
    krakow: {
      roadTop: '#928576',
      roadMid: '#7c7062',
      roadBot: '#655a4e',
      stone: '#b3a89a',
      stoneShade: '#857b6f',
      curb: '#473028',
      curbEdge: '#8e4038',
      median: 'rgba(72, 58, 48, 0.42)',
      postWood: '#59332a',
      postCap: '#f2c94c'
    },
    wawel: {
      roadTop: '#8e8070',
      roadMid: '#75685a',
      roadBot: '#5c5145',
      stone: '#aba092',
      stoneShade: '#7a7064',
      curb: '#3b2c20',
      curbEdge: '#8d6e42',
      median: 'rgba(42, 48, 72, 0.44)',
      postWood: '#4b3624',
      postCap: '#f6d25a'
    },
    lublin: {
      roadTop: '#967a58',
      roadMid: '#7f6546',
      roadBot: '#665036',
      stone: '#ab9f8e',
      stoneShade: '#7d7264',
      curb: '#422c24',
      curbEdge: '#8c3b36',
      median: 'rgba(64, 72, 48, 0.42)',
      postWood: '#523426',
      postCap: '#f2c94c'
    },
    swiatynie: {
      roadTop: '#9a7a52',
      roadMid: '#826541',
      roadBot: '#695032',
      stone: '#b2a38e',
      stoneShade: '#837563',
      curb: '#47311f',
      curbEdge: '#7d5434',
      median: 'rgba(64, 82, 50, 0.42)',
      postWood: '#5c3b22',
      postCap: '#ffd86b'
    },
    wola: {
      roadTop: '#a38053',
      roadMid: '#8a6941',
      roadBot: '#705330',
      stone: '#b3a38a',
      stoneShade: '#857660',
      curb: '#4a321d',
      curbEdge: '#923634',
      median: 'rgba(70, 102, 48, 0.42)',
      postWood: '#59381f',
      postCap: '#f2c94c'
    }
  };

  let state = null;

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function ensureStyles() {
    if (typeof document === 'undefined' || !document.head) return;
    if (document.getElementById(STYLE_ID)) return;

    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '.arcade-stage-runner {',
      '  position: relative;',
      '  width: 100%;',
      '  height: 100%;',
      '  user-select: none;',
      '  -webkit-user-select: none;',
      '  touch-action: manipulation;',
      '}',
      '.arcade-stage-runner .runner-root {',
      '  position: relative;',
      '  width: 100%;',
      '  height: 100%;',
      '  overflow: hidden;',
      '}',
      '.arcade-stage-runner .runner-prompt-wrap {',
      '  position: absolute;',
      '  top: 10px;',
      '  left: 0;',
      '  right: 0;',
      '  z-index: 4;',
      '  display: flex;',
      '  justify-content: center;',
      '  padding: 0 12px;',
      '  pointer-events: none;',
      '}',
      '.arcade-stage-runner .runner-prompt-card {',
      '  width: min(680px, 100%);',
      '  padding: 9px 15px 11px;',
      '  background: linear-gradient(180deg, var(--parchment-light, #faf1dc) 0%, #ead5a7 100%);',
      '  color: var(--ink, #23170d);',
      '  border: 3px solid var(--wood-dark, #3b2718);',
      '  border-bottom-width: 5px;',
      '  border-radius: var(--radius-md, 10px);',
      '  box-shadow: inset 0 0 0 2px var(--parchment-edge, #cfb079), 0 6px 14px rgba(14, 8, 3, 0.55);',
      '  text-align: center;',
      '}',
      '.arcade-stage-runner .runner-prompt-card.is-reverse {',
      '  border-color: #4c1d95;',
      '}',
      '.arcade-stage-runner .runner-prompt-card.is-retry {',
      '  border-color: var(--amber, #b45309);',
      '}',
      '.arcade-stage-runner .runner-prompt-meta {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  flex-wrap: wrap;',
      '  gap: 6px;',
      '  margin-bottom: 4px;',
      '}',
      '.arcade-stage-runner .runner-prompt-badge {',
      '  display: inline-block;',
      '  font-family: var(--font-display, "Pixelify Sans", "Trebuchet MS", sans-serif);',
      '  font-size: 0.78rem;',
      '  font-weight: 700;',
      '  padding: 1px 9px;',
      '  border-radius: 999px;',
      '  background: var(--wood-dark, #3b2718);',
      '  color: var(--gold-bright, #f2c94c);',
      '  letter-spacing: 0.02em;',
      '}',
      '.arcade-stage-runner .runner-prompt-card.is-reverse .runner-prompt-badge {',
      '  background: #4c1d95;',
      '  color: #ede9fe;',
      '}',
      '.arcade-stage-runner .runner-prompt-card.is-retry .runner-prompt-badge {',
      '  background: var(--amber, #b45309);',
      '  color: var(--amber-soft, #fef3c7);',
      '}',
      '.arcade-stage-runner .runner-sprint-chip {',
      '  display: inline-block;',
      '  font-family: var(--font-display, "Pixelify Sans", "Trebuchet MS", sans-serif);',
      '  font-size: 0.78rem;',
      '  font-weight: 700;',
      '  padding: 1px 9px;',
      '  border-radius: 999px;',
      '  background: linear-gradient(180deg, var(--crimson, #9e2a2b) 0%, var(--crimson-dark, #731c1d) 100%);',
      '  color: var(--gold-soft, #fff2c2);',
      '  border: 1px solid var(--gold-bright, #f2c94c);',
      '}',
      '.arcade-stage-runner .runner-prompt-text {',
      '  font-family: var(--font-body, "Nunito", "Trebuchet MS", sans-serif);',
      '  font-weight: 800;',
      '  font-size: clamp(0.95rem, 2.2vw, 1.18rem);',
      '  line-height: 1.28;',
      '  color: var(--ink, #23170d);',
      '  white-space: normal;',
      '  overflow-wrap: break-word;',
      '}',
      '.arcade-stage-runner .runner-lanes-layer {',
      '  position: absolute;',
      '  inset: 0;',
      '  z-index: 2;',
      '}',
      '.arcade-stage-runner .runner-lane-hit {',
      '  position: absolute;',
      '  left: 0;',
      '  right: 0;',
      '  margin: 0;',
      '  padding: 0;',
      '  border: none;',
      '  background: transparent;',
      '  cursor: pointer;',
      '  outline: none;',
      '  z-index: 1;',
      '}',
      '.arcade-stage-runner .runner-lane-top {',
      '  top: 0;',
      '  height: 61%;',
      '}',
      '.arcade-stage-runner .runner-lane-bottom {',
      '  top: 61%;',
      '  height: 39%;',
      '}',
      '.arcade-stage-runner .runner-lane-hit:focus-visible {',
      '  box-shadow: inset 0 0 0 2px rgba(242, 201, 76, 0.7);',
      '}',
      '.arcade-stage-runner .runner-gate {',
      '  position: absolute;',
      '  z-index: 3;',
      '  transform: translateY(-50%);',
      '  width: clamp(256px, 34%, 430px);',
      '  margin: 0;',
      '  padding: 0;',
      '  display: flex;',
      '  flex-direction: column;',
      '  align-items: stretch;',
      '  background: linear-gradient(180deg, var(--parchment-light, #faf1dc) 0%, var(--parchment-mid, #e8d3a7) 100%);',
      '  color: var(--ink, #23170d);',
      '  border: 4px solid var(--wood-dark, #3b2718);',
      '  border-top-width: 3px;',
      '  border-bottom-width: 5px;',
      '  border-radius: 34px 34px 9px 9px;',
      '  box-shadow: inset 0 0 0 2px var(--parchment-edge, #cfb079), 0 7px 16px rgba(10, 6, 2, 0.56);',
      '  cursor: pointer;',
      '  text-align: center;',
      '  overflow: visible;',
      '  transition: border-color 0.14s ease, box-shadow 0.14s ease, background 0.14s ease;',
      '}',
      '.arcade-stage-runner .runner-gate-top {',
      '  top: 50%;',
      '}',
      '.arcade-stage-runner .runner-gate-bottom {',
      '  top: 72%;',
      '}',
      '.arcade-stage-runner .runner-gate:hover {',
      '  filter: brightness(1.03);',
      '}',
      '.arcade-stage-runner .runner-gate:focus-visible {',
      '  outline: 3px solid var(--gold-bright, #f2c94c);',
      '  outline-offset: 2px;',
      '}',
      '.arcade-stage-runner .runner-gate-arch {',
      '  height: 16px;',
      '  border-radius: 30px 30px 0 0;',
      '  background:',
      '    repeating-linear-gradient(90deg, rgba(255, 240, 200, 0.16) 0 18px, rgba(28, 16, 8, 0.28) 18px 22px),',
      '    linear-gradient(180deg, #867867 0%, #5e5042 58%, #4b3220 100%);',
      '  border-bottom: 2px solid var(--wood-dark, #3b2718);',
      '  position: relative;',
      '}',
      '.arcade-stage-runner .runner-gate-arch::after {',
      '  content: "";',
      '  position: absolute;',
      '  left: 50%;',
      '  top: 2px;',
      '  transform: translateX(-50%);',
      '  width: 24px;',
      '  height: 10px;',
      '  border-radius: 4px;',
      '  background: linear-gradient(180deg, var(--gold-bright, #f2c94c) 0%, var(--gold, #d4a030) 100%);',
      '  border: 1px solid #3b2718;',
      '}',
      '.arcade-stage-runner .runner-gate-body {',
      '  padding: 6px 12px 9px;',
      '  display: flex;',
      '  flex-direction: column;',
      '  align-items: center;',
      '  justify-content: center;',
      '  gap: 3px;',
      '}',
      '.arcade-stage-runner .runner-gate-tag {',
      '  font-family: var(--font-display, "Pixelify Sans", "Trebuchet MS", sans-serif);',
      '  font-size: 0.74rem;',
      '  font-weight: 700;',
      '  padding: 1px 8px;',
      '  border-radius: 4px;',
      '  background: var(--wood-dark, #3b2718);',
      '  color: var(--gold-bright, #f2c94c);',
      '  letter-spacing: 0.03em;',
      '}',
      '.arcade-stage-runner .runner-gate-text {',
      '  font-family: var(--font-body, "Nunito", "Trebuchet MS", sans-serif);',
      '  font-weight: 800;',
      '  font-size: clamp(0.84rem, 1.65vw, 1rem);',
      '  line-height: 1.24;',
      '  color: var(--ink, #23170d);',
      '  white-space: normal;',
      '  overflow-wrap: break-word;',
      '}',
      '.arcade-stage-runner .runner-gate.is-targeted {',
      '  background: linear-gradient(180deg, #fff8dc 0%, #f7da7d 100%);',
      '  border-color: #7c4d08;',
      '  box-shadow: inset 0 0 0 2px #fff2c2, 0 0 0 3px rgba(242, 201, 76, 0.78), 0 8px 18px rgba(10, 6, 2, 0.6);',
      '}',
      '.arcade-stage-runner .runner-gate.is-targeted .runner-gate-tag {',
      '  background: #7c4d08;',
      '  color: #fff8db;',
      '}',
      '.arcade-stage-runner .runner-gate.is-correct-flash {',
      '  background: linear-gradient(180deg, #dcfce7 0%, #86efac 100%);',
      '  border-color: #166534;',
      '  box-shadow: 0 0 0 3px rgba(74, 222, 128, 0.88), 0 8px 18px rgba(10, 6, 2, 0.55);',
      '}',
      '.arcade-stage-runner .runner-gate.is-correct-flash .runner-gate-tag {',
      '  background: #166534;',
      '  color: #f0fdf4;',
      '}',
      '.arcade-stage-runner .runner-gate.is-wrong-flash {',
      '  background: linear-gradient(180deg, #fee2e2 0%, #fca5a5 100%);',
      '  border-color: #991b1b;',
      '  box-shadow: 0 0 0 3px rgba(248, 113, 113, 0.85), 0 8px 18px rgba(10, 6, 2, 0.55);',
      '  animation: runnerGateShake 0.34s ease;',
      '}',
      '.arcade-stage-runner .runner-gate.is-wrong-flash .runner-gate-tag {',
      '  background: #991b1b;',
      '  color: #fef2f2;',
      '}',
      '.arcade-stage-runner .runner-controls-bar {',
      '  position: absolute;',
      '  left: 0;',
      '  right: 0;',
      '  bottom: 10px;',
      '  z-index: 5;',
      '  display: flex;',
      '  justify-content: center;',
      '  align-items: center;',
      '  gap: 10px;',
      '  padding: 0 10px;',
      '  pointer-events: none;',
      '}',
      '.arcade-stage-runner .runner-ctrl-btn {',
      '  pointer-events: auto;',
      '  display: inline-flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  gap: 5px;',
      '  white-space: nowrap;',
      '}',
      '.arcade-stage-runner .runner-ctrl-btn.is-active {',
      '  border-color: var(--gold-bright, #f2c94c);',
      '  box-shadow: 0 0 0 2px rgba(242, 201, 76, 0.55);',
      '  color: var(--gold-soft, #fff2c2);',
      '}',
      '.arcade-stage-runner .runner-btn-sprint.is-sprinting {',
      '  background: linear-gradient(180deg, var(--crimson, #9e2a2b) 0%, var(--crimson-dark, #731c1d) 100%);',
      '  color: var(--gold-soft, #fff2c2);',
      '  border-color: var(--gold-bright, #f2c94c);',
      '  box-shadow: 0 0 0 2px rgba(242, 201, 76, 0.65);',
      '}',
      '@keyframes runnerGateShake {',
      '  0%, 100% { transform: translateY(-50%) translateX(0); }',
      '  25% { transform: translateY(-50%) translateX(-6px); }',
      '  75% { transform: translateY(-50%) translateX(6px); }',
      '}',
      '@media (max-width: 640px) {',
      '  .arcade-stage-runner .runner-prompt-wrap {',
      '    top: 7px;',
      '    padding: 0 8px;',
      '  }',
      '  .arcade-stage-runner .runner-prompt-card {',
      '    padding: 7px 11px 9px;',
      '  }',
      '  .arcade-stage-runner .runner-prompt-text {',
      '    font-size: 0.92rem;',
      '    line-height: 1.24;',
      '  }',
      '  .arcade-stage-runner .runner-gate {',
      '    width: clamp(196px, 60%, 242px);',
      '    border-radius: 24px 24px 8px 8px;',
      '  }',
      '  .arcade-stage-runner .runner-gate-arch {',
      '    height: 12px;',
      '    border-radius: 20px 20px 0 0;',
      '  }',
      '  .arcade-stage-runner .runner-gate-arch::after {',
      '    width: 18px;',
      '    height: 8px;',
      '  }',
      '  .arcade-stage-runner .runner-gate-body {',
      '    padding: 5px 8px 7px;',
      '  }',
      '  .arcade-stage-runner .runner-gate-tag {',
      '    font-size: 0.68rem;',
      '    padding: 1px 6px;',
      '  }',
      '  .arcade-stage-runner .runner-gate-text {',
      '    font-size: 0.82rem;',
      '    line-height: 1.2;',
      '  }',
      '  .arcade-stage-runner .runner-controls-bar {',
      '    bottom: 8px;',
      '    gap: 6px;',
      '    padding: 0 6px;',
      '  }',
      '  .arcade-stage-runner .runner-ctrl-btn {',
      '    padding: 6px 9px;',
      '    font-size: 0.84rem;',
      '  }',
      '}',
      '@media (max-height: 540px) {',
      '  .arcade-stage-runner .runner-prompt-card {',
      '    padding: 5px 10px 6px;',
      '  }',
      '  .arcade-stage-runner .runner-prompt-text {',
      '    font-size: 0.86rem;',
      '  }',
      '  .arcade-stage-runner .runner-gate-arch {',
      '    height: 10px;',
      '  }',
      '  .arcade-stage-runner .runner-gate-body {',
      '    padding: 4px 8px 5px;',
      '  }',
      '  .arcade-stage-runner .runner-gate-text {',
      '    font-size: 0.8rem;',
      '    line-height: 1.16;',
      '  }',
      '}'
    ].join('\n');

    document.head.appendChild(style);
  }

  function buildDom(host) {
    if (typeof document === 'undefined' || !host || !host.container) return null;

    const rootEl = document.createElement('div');
    rootEl.className = 'runner-root';

    const promptWrap = document.createElement('div');
    promptWrap.className = 'runner-prompt-wrap';

    const promptCard = document.createElement('div');
    promptCard.className = 'runner-prompt-card';
    promptCard.setAttribute('role', 'status');
    promptCard.setAttribute('aria-live', 'polite');

    const promptMeta = document.createElement('div');
    promptMeta.className = 'runner-prompt-meta';

    const promptBadge = document.createElement('span');
    promptBadge.className = 'runner-prompt-badge';
    promptBadge.textContent = '📜 POJĘCIE';

    const sprintChip = document.createElement('span');
    sprintChip.className = 'runner-sprint-chip hidden';
    sprintChip.textContent = '⚡ SPRINT ×4';

    const promptText = document.createElement('div');
    promptText.className = 'runner-prompt-text';

    promptMeta.appendChild(promptBadge);
    promptMeta.appendChild(sprintChip);
    promptCard.appendChild(promptMeta);
    promptCard.appendChild(promptText);
    promptWrap.appendChild(promptCard);

    const lanesLayer = document.createElement('div');
    lanesLayer.className = 'runner-lanes-layer';

    const laneTop = document.createElement('button');
    laneTop.type = 'button';
    laneTop.className = 'runner-lane-hit runner-lane-top';
    laneTop.setAttribute('aria-label', 'Górny tor — kliknij, aby zmienić tor lub przyspieszyć');

    const laneBottom = document.createElement('button');
    laneBottom.type = 'button';
    laneBottom.className = 'runner-lane-hit runner-lane-bottom';
    laneBottom.setAttribute('aria-label', 'Dolny tor — kliknij, aby zmienić tor lub przyspieszyć');

    function createGateEl(cls, tagLabel) {
      const gateBtn = document.createElement('button');
      gateBtn.type = 'button';
      gateBtn.className = 'runner-gate ' + cls;

      const arch = document.createElement('div');
      arch.className = 'runner-gate-arch';
      arch.setAttribute('aria-hidden', 'true');

      const body = document.createElement('div');
      body.className = 'runner-gate-body';

      const tag = document.createElement('span');
      tag.className = 'runner-gate-tag';
      tag.textContent = tagLabel;

      const txt = document.createElement('span');
      txt.className = 'runner-gate-text';

      body.appendChild(tag);
      body.appendChild(txt);
      gateBtn.appendChild(arch);
      gateBtn.appendChild(body);
      return { gateBtn: gateBtn, textEl: txt };
    }

    const topGate = createGateEl('runner-gate-top', '▲ GÓRNY TOR');
    const bottomGate = createGateEl('runner-gate-bottom', '▼ DOLNY TOR');

    lanesLayer.appendChild(laneTop);
    lanesLayer.appendChild(laneBottom);
    lanesLayer.appendChild(topGate.gateBtn);
    lanesLayer.appendChild(bottomGate.gateBtn);

    const controlsBar = document.createElement('div');
    controlsBar.className = 'runner-controls-bar';

    const btnTop = document.createElement('button');
    btnTop.type = 'button';
    btnTop.className = 'btn btn-wood btn-sm runner-ctrl-btn runner-btn-top';
    btnTop.textContent = '▲ Górny tor';

    const btnSprint = document.createElement('button');
    btnSprint.type = 'button';
    btnSprint.className = 'btn btn-gold btn-sm runner-ctrl-btn runner-btn-sprint';
    btnSprint.textContent = '⚡ Sprint';

    const btnBottom = document.createElement('button');
    btnBottom.type = 'button';
    btnBottom.className = 'btn btn-wood btn-sm runner-ctrl-btn runner-btn-bottom';
    btnBottom.textContent = '▼ Dolny tor';

    controlsBar.appendChild(btnTop);
    controlsBar.appendChild(btnSprint);
    controlsBar.appendChild(btnBottom);

    rootEl.appendChild(promptWrap);
    rootEl.appendChild(lanesLayer);
    rootEl.appendChild(controlsBar);

    host.container.innerHTML = '';
    host.container.appendChild(rootEl);

    return {
      rootEl: rootEl,
      promptCard: promptCard,
      promptBadge: promptBadge,
      sprintChip: sprintChip,
      promptText: promptText,
      lanesLayer: lanesLayer,
      laneTop: laneTop,
      laneBottom: laneBottom,
      gateTop: topGate.gateBtn,
      gateTopText: topGate.textEl,
      gateBottom: bottomGate.gateBtn,
      gateBottomText: bottomGate.textEl,
      btnTop: btnTop,
      btnSprint: btnSprint,
      btnBottom: btnBottom
    };
  }

  function syncSelectionDom() {
    if (!state || !state.dom) return;
    const d = state.dom;
    const isTop = state.heroLane === 0;

    d.gateTop.classList.toggle('is-targeted', isTop);
    d.gateBottom.classList.toggle('is-targeted', !isTop);
    d.btnTop.classList.toggle('is-active', isTop);
    d.btnBottom.classList.toggle('is-active', !isTop);
    d.btnSprint.classList.toggle('is-sprinting', state.sprinting);
    d.sprintChip.classList.toggle('hidden', !state.sprinting);
  }

  function clearFlashDom() {
    if (!state || !state.dom) return;
    const d = state.dom;
    d.gateTop.classList.remove('is-correct-flash', 'is-wrong-flash');
    d.gateBottom.classList.remove('is-correct-flash', 'is-wrong-flash');
  }

  function applyFlashDom(chosenLane, correctLane, isCorrect) {
    if (!state || !state.dom) return;
    const d = state.dom;
    const gates = [d.gateTop, d.gateBottom];
    gates.forEach((g) => g.classList.remove('is-targeted', 'is-correct-flash', 'is-wrong-flash'));

    if (isCorrect) {
      if (gates[correctLane]) gates[correctLane].classList.add('is-correct-flash');
    } else {
      if (gates[chosenLane]) gates[chosenLane].classList.add('is-wrong-flash');
      if (gates[correctLane]) gates[correctLane].classList.add('is-correct-flash');
    }
  }

  function positionGatesDom(explicitStageW) {
    if (!state || !state.dom) return;
    const d = state.dom;
    const stageW =
      explicitStageW ||
      (d.lanesLayer && d.lanesLayer.clientWidth) ||
      (state.host && state.host.container && state.host.container.clientWidth) ||
      900;

    const gateW =
      (d.gateTop && d.gateTop.offsetWidth) ||
      (d.gateBottom && d.gateBottom.offsetWidth) ||
      (stageW <= 640 ? Math.round(clamp(stageW * 0.6, 196, 242)) : Math.round(clamp(stageW * 0.34, 256, 430)));

    const minLeft = Math.round(stageW * 0.215);
    const maxLeft = Math.max(minLeft + 16, Math.round(stageW * 0.97 - gateW));
    const t = clamp((state.gateX - HIT_GATE_X) / (START_GATE_X - HIT_GATE_X), 0, 1);
    const leftPx = Math.round(minLeft + t * (maxLeft - minLeft));

    if (leftPx !== state.lastGateLeftPx || stageW !== state.lastStageW) {
      const pxStr = leftPx + 'px';
      d.gateTop.style.left = pxStr;
      d.gateBottom.style.left = pxStr;
      state.lastGateLeftPx = leftPx;
      state.lastStageW = stageW;
    }
  }

  function renderRoundDom() {
    if (!state || !state.dom || !state.question) return;
    const d = state.dom;
    const q = state.question;

    d.promptCard.classList.remove('is-reverse', 'is-retry');
    let badgeText = '';
    if (q.isRetry) {
      badgeText = '↻ POWTÓRKA';
      d.promptCard.classList.add('is-retry');
    } else if (q.isReverse) {
      badgeText = '🔄 DOPASUJ HASŁO';
      d.promptCard.classList.add('is-reverse');
    } else {
      const meta = q.categoryMeta || { icon: '📜', label: 'POJĘCIE' };
      badgeText = meta.icon + ' ' + meta.label;
    }

    d.promptBadge.textContent = badgeText;
    d.promptText.textContent = q.promptText || '';
    d.gateTopText.textContent = state.options[0] ? state.options[0].text : '';
    d.gateBottomText.textContent = state.options[1] ? state.options[1].text : '';

    clearFlashDom();
    syncSelectionDom();
    state.lastGateLeftPx = -1;
    positionGatesDom();
  }

  function setLane(lane, host) {
    if (!state || state.resolved || !state.question) return false;
    const target = lane === 1 ? 1 : 0;
    if (state.heroLane === target) return false;

    state.heroLane = target;
    if (host && typeof host.playSound === 'function') {
      host.playSound('arcadeMove');
    }
    syncSelectionDom();
    return true;
  }

  function activateSprint() {
    if (!state || state.resolved || !state.question) return false;
    if (!state.sprinting) {
      state.sprinting = true;
      state.sprintStartX = state.gateX;
      syncSelectionDom();
      return true;
    }
    return false;
  }

  function handleLaneTap(lane, host) {
    if (!state || state.resolved || !state.question) return;
    const target = lane === 1 ? 1 : 0;
    if (state.heroLane !== target) {
      setLane(target, host);
    } else {
      activateSprint();
    }
  }

  function spawnDust(isExtra) {
    if (!state) return;
    const colors = ['#f4e8cd', '#e8d3a7', '#cfb079'];
    const count = isExtra ? 3 : 1;
    for (let i = 0; i < count; i += 1) {
      if (state.dust.length >= 28) {
        state.dust.shift();
      }
      const laneY = LANE_Y_TOP + state.heroVisualLane * (LANE_Y_BOTTOM - LANE_Y_TOP);
      state.dust.push({
        nx: HERO_X - 0.014 - Math.random() * 0.012,
        ny: laneY + 0.025 + (Math.random() - 0.5) * 0.016,
        vx: -(0.07 + Math.random() * 0.06) * (state.sprinting ? 1.85 : 1),
        vy: -(0.012 + Math.random() * 0.022),
        size: state.sprinting ? 4 : 3,
        color: colors[(Math.random() * colors.length) | 0],
        life: 0.34 + Math.random() * 0.14,
        maxLife: 0.48
      });
    }
  }

  function resolveGate(host) {
    if (!state || state.resolved || !state.question) return;
    state.resolved = true;

    const q = state.question;
    const chosenLane = state.heroLane;
    const correctLane = state.correctLane;
    const isCorrect = chosenLane === correctLane;
    const burstY = chosenLane === 0 ? LANE_Y_TOP : LANE_Y_BOTTOM;
    const remainingRatio = clamp((state.sprintStartX - HIT_GATE_X) / (START_GATE_X - HIT_GATE_X), 0, 1);

    state.flashState = {
      chosenLane: chosenLane,
      correctLane: correctLane,
      isCorrect: isCorrect
    };

    applyFlashDom(chosenLane, correctLane, isCorrect);

    if (isCorrect) {
      if (host && typeof host.recordHit === 'function') {
        host.recordHit(q.card, {
          speedBonus: state.sprinting ? Math.round(remainingRatio * 55) : 0,
          burstX: HIT_GATE_X,
          burstY: burstY
        });
      }
    } else if (host && typeof host.recordMiss === 'function') {
      host.recordMiss(q.card, {
        burstX: HIT_GATE_X,
        burstY: burstY
      });
    }
  }

  function drawRoadBand(ctx, w, centerY, laneH, isSelected, pal, scrollPx, isSprinting, walkTimer) {
    const topY = Math.round(centerY - laneH / 2);
    const botY = topY + laneH;
    const curbH = Math.max(4, Math.round(laneH * 0.065));

    // Cień pod traktem
    ctx.fillStyle = 'rgba(12, 7, 3, 0.34)';
    ctx.fillRect(0, botY, w, 6);

    // Krawężniki drewniano-kamienne
    ctx.fillStyle = pal.curb;
    ctx.fillRect(0, topY, w, curbH);
    ctx.fillRect(0, botY - curbH, w, curbH);
    ctx.fillStyle = pal.curbEdge;
    ctx.fillRect(0, topY + curbH - 2, w, 2);
    ctx.fillRect(0, botY - curbH, w, 2);

    // Nawierzchnia traktu (ubita ziemia + bruk)
    const innerTop = topY + curbH;
    const innerH = Math.max(10, laneH - curbH * 2);
    const grad = ctx.createLinearGradient(0, innerTop, 0, innerTop + innerH);
    grad.addColorStop(0, pal.roadTop);
    grad.addColorStop(0.55, pal.roadMid);
    grad.addColorStop(1, pal.roadBot);
    ctx.fillStyle = grad;
    ctx.fillRect(0, innerTop, w, innerH);

    // Koleiny / wyjeżdżony trakt pośrodku
    ctx.fillStyle = 'rgba(40, 24, 10, 0.16)';
    ctx.fillRect(0, Math.round(innerTop + innerH * 0.25), w, Math.max(3, Math.round(innerH * 0.1)));
    ctx.fillRect(0, Math.round(innerTop + innerH * 0.65), w, Math.max(3, Math.round(innerH * 0.1)));

    // Przesuwający się bruk i kamyki
    const stonePeriod = 76;
    const offset = ((scrollPx % stonePeriod) + stonePeriod) % stonePeriod;
    const rowY1 = Math.round(innerTop + innerH * 0.14);
    const rowY2 = Math.round(innerTop + innerH * 0.48);
    const rowY3 = Math.round(innerTop + innerH * 0.78);

    for (let sx = -stonePeriod; sx < w + stonePeriod; sx += stonePeriod) {
      const bx = Math.round(sx - offset);

      ctx.fillStyle = pal.stoneShade;
      ctx.fillRect(bx + 8, rowY1 + 1, 14, 6);
      ctx.fillStyle = pal.stone;
      ctx.fillRect(bx + 8, rowY1, 13, 5);

      ctx.fillStyle = pal.stoneShade;
      ctx.fillRect(bx + 42, rowY2 + 1, 16, 6);
      ctx.fillStyle = pal.stone;
      ctx.fillRect(bx + 42, rowY2, 15, 5);

      ctx.fillStyle = pal.stoneShade;
      ctx.fillRect(bx + 24, rowY3 + 1, 12, 5);
      ctx.fillStyle = pal.stone;
      ctx.fillRect(bx + 24, rowY3, 11, 4);
    }

    // Przesuwające się słupki milowe wzdłuż górnej krawędzi toru
    const postPeriod = 210;
    const postOffset = ((scrollPx % postPeriod) + postPeriod) % postPeriod;
    for (let px = -postPeriod; px < w + postPeriod; px += postPeriod) {
      const mx = Math.round(px - postOffset + 70);
      const postW = 7;
      const postH = Math.max(14, Math.round(laneH * 0.17));
      const postY = topY - postH + 3;

      ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
      ctx.fillRect(mx - 2, topY + 1, postW + 4, 3);

      ctx.fillStyle = pal.postWood;
      ctx.fillRect(mx, postY, postW, postH);
      ctx.fillStyle = pal.curbEdge;
      ctx.fillRect(mx + 1, postY + 2, 2, postH - 4);
      ctx.fillStyle = pal.postCap;
      ctx.fillRect(mx - 1, postY - 3, postW + 2, 4);
    }

    // Złote podświetlenie wybranego toru lub przyciemnienie nieaktywnego
    if (isSelected) {
      const hlGrad = ctx.createLinearGradient(0, innerTop, 0, innerTop + innerH);
      hlGrad.addColorStop(0, 'rgba(242, 201, 76, 0.16)');
      hlGrad.addColorStop(0.5, 'rgba(255, 238, 173, 0.26)');
      hlGrad.addColorStop(1, 'rgba(242, 201, 76, 0.16)');
      ctx.fillStyle = hlGrad;
      ctx.fillRect(0, innerTop, w, innerH);

      ctx.fillStyle = 'rgba(242, 201, 76, 0.78)';
      ctx.fillRect(0, innerTop, w, 2);
      ctx.fillRect(0, innerTop + innerH - 2, w, 2);

      if (isSprinting) {
        const streakShift = ((walkTimer * 55) % 140);
        ctx.fillStyle = 'rgba(255, 246, 200, 0.28)';
        for (let sx = -140; sx < w + 140; sx += 140) {
          const lx = Math.round(sx - streakShift);
          ctx.fillRect(lx, Math.round(centerY - innerH * 0.22), 36, 2);
          ctx.fillRect(lx + 64, Math.round(centerY + innerH * 0.2), 28, 2);
        }
      }
    } else {
      ctx.fillStyle = 'rgba(18, 10, 4, 0.2)';
      ctx.fillRect(0, innerTop, w, innerH);
    }
  }

  HistGame.registerArcadeGame({
    id: 'runner',
    order: 4,
    icon: '🏃',
    name: 'Bieg Gońca',
    stageClass: 'arcade-stage-runner',
    shortDesc: 'Biegnij po trakcie i wybieraj właściwy tor',
    controlsHint:
      'Przełącz tor: ▲ ▼ lub W/S (albo kliknij górny/dolny tor). Spacja / ▶ przyspiesza bieg!',

    start: function (host) {
      ensureStyles();

      const cleanups = [];
      state = {
        host: host,
        heroLane: 0,
        heroVisualLane: 0,
        gateX: START_GATE_X,
        sprinting: false,
        sprintStartX: START_GATE_X,
        question: null,
        options: [],
        correctLane: 0,
        resolved: false,
        walkTimer: 0,
        scrollOffset: 0,
        dustTimer: 0,
        dust: [],
        flashState: null,
        lastGateLeftPx: -1,
        lastStageW: 0,
        dom: null,
        cleanups: cleanups
      };

      const dom = buildDom(host);
      state.dom = dom;

      if (dom) {
        const bind = (el, evt, fn) => {
          if (!el) return;
          el.addEventListener(evt, fn);
          cleanups.push(() => el.removeEventListener(evt, fn));
        };

        bind(dom.laneTop, 'click', () => handleLaneTap(0, host));
        bind(dom.laneBottom, 'click', () => handleLaneTap(1, host));
        bind(dom.gateTop, 'click', (e) => {
          e.stopPropagation();
          handleLaneTap(0, host);
        });
        bind(dom.gateBottom, 'click', (e) => {
          e.stopPropagation();
          handleLaneTap(1, host);
        });
        bind(dom.btnTop, 'click', () => setLane(0, host));
        bind(dom.btnBottom, 'click', () => setLane(1, host));
        bind(dom.btnSprint, 'click', () => activateSprint());
      }

      this.onNextRound(host);
    },

    onNextRound: function (host) {
      if (!state) return;
      const h = host || state.host;
      if (!h || typeof h.nextQuestion !== 'function') return;

      const q = h.nextQuestion({ distractorCount: 1 });
      if (!q) {
        state.question = null;
        state.resolved = true;
        return;
      }

      const opts = Array.isArray(q.options) ? q.options : [];
      const opt0 = opts[0] || { text: q.correctText || '', isCorrect: true };
      const opt1 = opts[1] || {
        text: q.isReverse ? 'Inna data z epoki' : 'Inne wydarzenie z lekcji',
        isCorrect: !opt0.isCorrect
      };

      state.question = q;
      state.options = [opt0, opt1];
      state.correctLane = opt0.isCorrect ? 0 : 1;
      state.gateX = START_GATE_X;
      state.sprinting = false;
      state.sprintStartX = START_GATE_X;
      state.resolved = false;
      state.flashState = null;

      renderRoundDom();
    },

    update: function (dt, host) {
      if (!state || !state.question) return;
      const h = host || state.host;
      const safeDt = Math.max(0, Math.min(Number(dt) || 0, 0.1));

      // Płynne przejście bohatera między torami
      const laneDiff = state.heroLane - state.heroVisualLane;
      state.heroVisualLane += laneDiff * Math.min(1, safeDt * 16);
      if (Math.abs(laneDiff) < 0.002) {
        state.heroVisualLane = state.heroLane;
      }

      // Animacja biegu i przewijanie traktu
      const speedMult = state.sprinting ? 4 : 1;
      state.walkTimer += safeDt * (state.sprinting ? 14 : 7.5);
      state.scrollOffset += safeDt * 135 * speedMult;

      // Drobinki kurzu pod stopami gońca
      state.dustTimer -= safeDt * (state.sprinting ? 2.5 : 1);
      if (state.dustTimer <= 0) {
        state.dustTimer = 0.095;
        spawnDust(state.sprinting);
      }
      for (let i = state.dust.length - 1; i >= 0; i -= 1) {
        const p = state.dust[i];
        p.life -= safeDt;
        if (p.life <= 0) {
          state.dust.splice(i, 1);
        } else {
          p.nx += p.vx * safeDt;
          p.ny += p.vy * safeDt;
        }
      }

      if (state.resolved) return;

      const duration = h && h.mode === 'practice' ? 18 : 15;
      const baseSpeed = (START_GATE_X - TARGET_GATE_X) / duration;
      state.gateX -= baseSpeed * speedMult * safeDt;

      if (state.gateX <= HIT_GATE_X) {
        state.gateX = HIT_GATE_X;
        positionGatesDom();
        resolveGate(h);
      } else {
        positionGatesDom();
      }
    },

    renderCanvas: function (ctx, w, h, host) {
      if (!state || !ctx) return;

      positionGatesDom(w);

      const theme = (host && host.theme) || (state.host && state.host.theme) || 'gniezno';
      const pal = THEME_ROAD_PALETTES[theme] || THEME_ROAD_PALETTES.gniezno;

      const topY = Math.round(h * LANE_Y_TOP);
      const botY = Math.round(h * LANE_Y_BOTTOM);
      const laneH = Math.max(66, Math.min(Math.round(h * 0.165), Math.round((botY - topY) * 0.82)));

      // Pas zieleni między torami i u dołu
      const medianTop = Math.round(topY + laneH * 0.45);
      ctx.fillStyle = pal.median;
      ctx.fillRect(0, medianTop, w, h - medianTop);

      // Oba równoległe trakty (górny = 0, dolny = 1)
      drawRoadBand(ctx, w, topY, laneH, state.heroLane === 0, pal, state.scrollOffset, state.sprinting, state.walkTimer);
      drawRoadBand(ctx, w, botY, laneH, state.heroLane === 1, pal, state.scrollOffset, state.sprinting, state.walkTimer);

      // Delikatna linia spotkania z bramami (x ≈ 22%)
      const hitX = Math.round(w * HIT_GATE_X);
      ctx.save();
      ctx.strokeStyle = 'rgba(242, 201, 76, 0.36)';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(hitX, Math.round(topY - laneH / 2 + 4));
      ctx.lineTo(hitX, Math.round(topY + laneH / 2 - 4));
      ctx.moveTo(hitX, Math.round(botY - laneH / 2 + 4));
      ctx.lineTo(hitX, Math.round(botY + laneH / 2 - 4));
      ctx.stroke();
      ctx.restore();

      // Drobinki kurzu za stopami gońca
      for (let i = 0; i < state.dust.length; i += 1) {
        const p = state.dust[i];
        ctx.save();
        ctx.globalAlpha = clamp(p.life / p.maxLife, 0, 1) * 0.85;
        ctx.fillStyle = p.color;
        ctx.fillRect(Math.round(p.nx * w), Math.round(p.ny * h), p.size, p.size);
        ctx.restore();
      }

      // Animowany biegnący bohater (x ≈ 14%)
      const heroX = Math.round(w * HERO_X);
      const heroLaneY = LANE_Y_TOP + state.heroVisualLane * (LANE_Y_BOTTOM - LANE_Y_TOP);
      const heroCenterY = Math.round(h * heroLaneY);
      const spriteSize = w < 520 ? 46 : 58;
      const walkFrame = Math.floor(state.walkTimer) % 2 === 0 ? 1 : 2;
      const bounce = state.resolved ? 0 : -Math.abs(Math.sin(state.walkTimer * Math.PI)) * (state.sprinting ? 4 : 2);
      const hurtShift =
        state.flashState && !state.flashState.isCorrect ? -4 : 0;

      // Smugi prędkości podczas sprintu
      if (state.sprinting && !state.resolved) {
        ctx.fillStyle = 'rgba(255, 242, 194, 0.72)';
        const streakBaseX = heroX - Math.round(spriteSize * 0.72);
        ctx.fillRect(streakBaseX - 18, heroCenterY - 12, 16, 2);
        ctx.fillRect(streakBaseX - 26, heroCenterY, 22, 2);
        ctx.fillRect(streakBaseX - 14, heroCenterY + 11, 14, 2);
      }

      // Cień pod bohaterem
      ctx.save();
      ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
      ctx.beginPath();
      ctx.ellipse(heroX, heroCenterY + Math.round(spriteSize * 0.42), spriteSize * 0.32, 5, 0, 0, Math.PI * 2);
      ctx.fill();

      const heroCanvas =
        host && typeof host.getHeroCanvas === 'function' ? host.getHeroCanvas('right', walkFrame) : null;
      if (heroCanvas) {
        ctx.imageSmoothingEnabled = false;
        const drawX = Math.round(heroX - spriteSize / 2 + hurtShift);
        const drawY = Math.round(heroCenterY - spriteSize / 2 + bounce);
        ctx.drawImage(heroCanvas, 0, 0, 16, 16, drawX, drawY, spriteSize, spriteSize);
      }
      ctx.restore();
    },

    onKeyDown: function (e, host) {
      if (!state || state.resolved || !state.question || !e) return;
      const code = e.code;

      if (code === 'ArrowUp' || code === 'KeyW') {
        if (typeof e.preventDefault === 'function') e.preventDefault();
        setLane(0, host);
      } else if (code === 'ArrowDown' || code === 'KeyS') {
        if (typeof e.preventDefault === 'function') e.preventDefault();
        setLane(1, host);
      } else if (code === 'ArrowRight') {
        if (typeof e.preventDefault === 'function') e.preventDefault();
        activateSprint();
      } else if (code === 'Space' || code === 'Enter') {
        if (typeof e.preventDefault === 'function') e.preventDefault();
        if (!e.repeat) {
          activateSprint();
        }
      }
    },

    destroy: function (host) {
      if (!state) return;

      if (Array.isArray(state.cleanups)) {
        for (let i = 0; i < state.cleanups.length; i += 1) {
          try {
            state.cleanups[i]();
          } catch (_) {
            // Ignore cleanup errors
          }
        }
      }

      const container = (host && host.container) || (state.host && state.host.container);
      if (container) {
        try {
          container.innerHTML = '';
        } catch (_) {
          // Ignore DOM cleanup errors
        }
      }

      state.dom = null;
      state.cleanups = [];
      state.dust = [];
      state.question = null;
      state.options = [];
      state.host = null;
      state = null;
    }
  });
})();
