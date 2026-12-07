(function () {
  'use strict';

  if (typeof window === 'undefined' || !window.HistGame || typeof window.HistGame.registerArcadeGame !== 'function') {
    return;
  }

  const STYLE_ID = 'arcade-style-castle';
  const WINDOW_COUNT = 6;
  const CHALLENGE_TIME = 16;
  const PRACTICE_TIME = 21;

  let currentHost = null;
  let currentQuestion = null;
  let roundResolved = false;
  let maxTime = CHALLENGE_TIME;
  let timer = CHALLENGE_TIME;
  let slotStates = [];
  let dom = null;
  let boundListeners = [];

  function ensureStyles() {
    if (typeof document === 'undefined' || !document.head) return;
    if (document.getElementById(STYLE_ID)) return;

    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '.arcade-stage-castle {',
      '  position: relative;',
      '  display: flex;',
      '  flex-direction: column;',
      '  align-items: center;',
      '  width: 100%;',
      '  height: 100%;',
      '  padding: 12px 24px 68px;',
      '  gap: 10px;',
      '  box-sizing: border-box;',
      '  overflow: hidden;',
      '}',
      '.arcade-stage-castle *,',
      '.arcade-stage-castle *::before,',
      '.arcade-stage-castle *::after {',
      '  box-sizing: border-box;',
      '}',
      '.arcade-stage-castle .castle-prompt-card {',
      '  width: min(820px, 100%);',
      '  flex-shrink: 0;',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 7px;',
      '  padding: 10px 16px 11px;',
      '  background: linear-gradient(180deg, #faf1dc 0%, #f4e8cd 55%, #e8d3a7 100%);',
      '  color: #23170d;',
      '  border: 3px solid #3b2718;',
      '  border-radius: 10px;',
      '  box-shadow: inset 0 0 0 2px #cfb079, 0 8px 20px rgba(10, 6, 2, 0.5);',
      '}',
      '.arcade-stage-castle .castle-prompt-meta {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  flex-wrap: wrap;',
      '  gap: 6px 10px;',
      '}',
      '.arcade-stage-castle .castle-badges {',
      '  display: flex;',
      '  align-items: center;',
      '  flex-wrap: wrap;',
      '  gap: 6px;',
      '}',
      '.arcade-stage-castle .castle-badge {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 4px;',
      '  padding: 2px 9px;',
      '  border-radius: 999px;',
      '  font-family: var(--font-display, "Pixelify Sans", "Trebuchet MS", sans-serif);',
      '  font-size: 0.78rem;',
      '  font-weight: 700;',
      '  letter-spacing: 0.02em;',
      '  background: #3b2718;',
      '  color: #f2c94c;',
      '  white-space: nowrap;',
      '}',
      '.arcade-stage-castle .castle-badge.is-reverse {',
      '  background: #4c1d95;',
      '  color: #ede9fe;',
      '}',
      '.arcade-stage-castle .castle-badge.is-retry {',
      '  background: #b45309;',
      '  color: #fef3c7;',
      '}',
      '.arcade-stage-castle .castle-timer-pill {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 4px;',
      '  padding: 2px 10px;',
      '  border-radius: 999px;',
      '  font-family: var(--font-body, "Nunito", "Trebuchet MS", sans-serif);',
      '  font-size: 0.86rem;',
      '  font-weight: 800;',
      '  color: #3b2718;',
      '  background: rgba(255, 250, 236, 0.9);',
      '  border: 2px solid #cfb079;',
      '  white-space: nowrap;',
      '}',
      '.arcade-stage-castle .castle-timer-pill.is-warn {',
      '  color: #9a3412;',
      '  border-color: #d97706;',
      '  background: #fef3c7;',
      '}',
      '.arcade-stage-castle .castle-timer-pill.is-danger {',
      '  color: #991b1b;',
      '  border-color: #dc2626;',
      '  background: #fee2e2;',
      '}',
      '.arcade-stage-castle .castle-prompt-text {',
      '  font-family: var(--font-body, "Nunito", "Trebuchet MS", sans-serif);',
      '  font-weight: 800;',
      '  font-size: clamp(0.98rem, 2vw, 1.24rem);',
      '  line-height: 1.25;',
      '  color: #23170d;',
      '  text-align: center;',
      '  overflow-wrap: break-word;',
      '  word-break: normal;',
      '}',
      '.arcade-stage-castle .castle-timer-track {',
      '  width: 100%;',
      '  height: 10px;',
      '  background: #dfd0b0;',
      '  border: 2px solid #5a3b24;',
      '  border-radius: 999px;',
      '  overflow: hidden;',
      '}',
      '.arcade-stage-castle .castle-timer-fill {',
      '  height: 100%;',
      '  width: 100%;',
      '  background: linear-gradient(90deg, #2c6e49 0%, #4d9a5b 55%, #d4a030 100%);',
      '  transition: background 0.25s ease;',
      '}',
      '.arcade-stage-castle .castle-timer-fill.is-warn {',
      '  background: linear-gradient(90deg, #b45309 0%, #f59e0b 100%);',
      '}',
      '.arcade-stage-castle .castle-timer-fill.is-danger {',
      '  background: linear-gradient(90deg, #991b1b 0%, #ef4444 100%);',
      '}',
      '.arcade-stage-castle .castle-tower {',
      '  width: min(900px, 100%);',
      '  flex: 1;',
      '  min-height: 0;',
      '  display: flex;',
      '  flex-direction: column;',
      '}',
      '.arcade-stage-castle .castle-battlements {',
      '  height: 15px;',
      '  margin: 0 12px;',
      '  flex-shrink: 0;',
      '  background: repeating-linear-gradient(',
      '    90deg,',
      '    #584e45 0px,',
      '    #584e45 28px,',
      '    transparent 28px,',
      '    transparent 44px',
      '  );',
      '  filter: drop-shadow(0 2px 0 #231b15);',
      '}',
      '.arcade-stage-castle .castle-tower-body {',
      '  flex: 1;',
      '  min-height: 0;',
      '  display: flex;',
      '  flex-direction: column;',
      '  padding: 13px;',
      '  background:',
      '    repeating-linear-gradient(0deg, rgba(255, 240, 210, 0.04) 0px, rgba(255, 240, 210, 0.04) 1px, transparent 1px, transparent 34px),',
      '    linear-gradient(180deg, rgba(72, 63, 55, 0.9) 0%, rgba(45, 39, 34, 0.94) 100%);',
      '  border: 3px solid #261e18;',
      '  border-top: 4px solid #75695d;',
      '  border-radius: 6px 6px 12px 12px;',
      '  box-shadow: inset 0 0 0 2px rgba(207, 176, 121, 0.22), 0 12px 26px rgba(8, 5, 2, 0.56);',
      '}',
      '.arcade-stage-castle .castle-window-grid {',
      '  flex: 1;',
      '  min-height: 0;',
      '  display: grid;',
      '  grid-template-columns: repeat(3, minmax(0, 1fr));',
      '  grid-template-rows: repeat(2, minmax(0, 1fr));',
      '  gap: 12px;',
      '}',
      '.arcade-stage-castle .castle-window {',
      '  position: relative;',
      '  width: 100%;',
      '  height: 100%;',
      '  min-height: 0;',
      '  padding: 0;',
      '  margin: 0;',
      '  display: flex;',
      '  align-items: stretch;',
      '  justify-content: stretch;',
      '  background: #22170f;',
      '  color: #23170d;',
      '  border: 3px solid #261b12;',
      '  border-bottom-width: 5px;',
      '  border-radius: 46% 46% 10px 10px / 22% 22% 10px 10px;',
      '  box-shadow: inset 0 0 0 2px #6b5e50, 0 5px 12px rgba(8, 5, 2, 0.48);',
      '  overflow: hidden;',
      '  cursor: default;',
      '  font-family: var(--font-body, "Nunito", "Trebuchet MS", sans-serif);',
      '  text-align: center;',
      '  transition: transform 0.12s ease, border-color 0.15s ease, box-shadow 0.15s ease;',
      '}',
      '.arcade-stage-castle .castle-window.is-open {',
      '  cursor: pointer;',
      '  border-color: #7c5436;',
      '  box-shadow: inset 0 0 0 2px #d4a030, 0 6px 16px rgba(242, 201, 76, 0.25);',
      '}',
      '.arcade-stage-castle .castle-window.is-open:not(:disabled):hover {',
      '  transform: translateY(-2px);',
      '  border-color: #f2c94c;',
      '  box-shadow: inset 0 0 0 2px #f2c94c, 0 8px 20px rgba(242, 201, 76, 0.42);',
      '}',
      '.arcade-stage-castle .castle-window:focus-visible {',
      '  outline: 3px solid #f2c94c;',
      '  outline-offset: 2px;',
      '}',
      '.arcade-stage-castle .castle-window-num {',
      '  position: absolute;',
      '  top: 6px;',
      '  left: 50%;',
      '  transform: translateX(-50%);',
      '  z-index: 4;',
      '  min-width: 26px;',
      '  height: 22px;',
      '  padding: 0 7px;',
      '  display: inline-flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  border-radius: 999px;',
      '  font-family: var(--font-body, "Nunito", "Trebuchet MS", sans-serif);',
      '  font-size: 0.85rem;',
      '  font-weight: 800;',
      '  line-height: 1;',
      '  background: #3b2718;',
      '  color: #f2c94c;',
      '  border: 2px solid #d4a030;',
      '  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.45);',
      '  pointer-events: none;',
      '}',
      '.arcade-stage-castle .castle-window-pane {',
      '  position: relative;',
      '  z-index: 1;',
      '  width: 100%;',
      '  height: 100%;',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  padding: 33px 12px 10px;',
      '  background: radial-gradient(circle at 50% 38%, #fffbe8 0%, #faecc4 65%, #e6c67c 100%);',
      '  box-shadow: inset 0 0 18px rgba(212, 160, 48, 0.4);',
      '  opacity: 0;',
      '  transform: scale(0.94);',
      '  pointer-events: none;',
      '}',
      '.arcade-stage-castle .castle-window-pane::before {',
      '  content: "";',
      '  position: absolute;',
      '  inset: 6px;',
      '  border-radius: 44% 44% 8px 8px / 22% 22% 8px 8px;',
      '  border: 1px solid rgba(154, 108, 36, 0.24);',
      '  pointer-events: none;',
      '}',
      '.arcade-stage-castle .castle-window.is-open .castle-window-pane {',
      '  opacity: 1;',
      '  transform: scale(1);',
      '  animation: castlePanePopIn 0.3s cubic-bezier(0.22, 1, 0.36, 1) forwards;',
      '}',
      '.arcade-stage-castle .castle-window-text {',
      '  position: relative;',
      '  z-index: 1;',
      '  width: 100%;',
      '  max-height: 100%;',
      '  overflow-y: auto;',
      '  font-family: var(--font-body, "Nunito", "Trebuchet MS", sans-serif);',
      '  font-weight: 800;',
      '  font-size: clamp(0.86rem, 1.45vw, 1.04rem);',
      '  line-height: 1.24;',
      '  color: #23170d;',
      '  text-align: center;',
      '  overflow-wrap: break-word;',
      '  word-break: normal;',
      '}',
      '.arcade-stage-castle .castle-window-text.is-long {',
      '  font-size: clamp(0.78rem, 1.22vw, 0.93rem);',
      '  line-height: 1.2;',
      '}',
      '.arcade-stage-castle .castle-shutter {',
      '  position: absolute;',
      '  top: 0;',
      '  bottom: 0;',
      '  width: 50.5%;',
      '  z-index: 2;',
      '  pointer-events: none;',
      '  background: repeating-linear-gradient(',
      '    90deg,',
      '    #5c3a21 0px,',
      '    #5c3a21 12px,',
      '    #462a16 12px,',
      '    #462a16 14px',
      '  );',
      '  border-top: 2px solid #7c5436;',
      '  box-shadow: inset 0 0 12px rgba(0, 0, 0, 0.45);',
      '  opacity: 1;',
      '  transform: perspective(500px) rotateY(0deg);',
      '}',
      '.arcade-stage-castle .castle-shutter::after {',
      '  content: "";',
      '  position: absolute;',
      '  left: 6px;',
      '  right: 6px;',
      '  top: 48%;',
      '  height: 5px;',
      '  background: #2d2621;',
      '  border-top: 1px solid #6b6157;',
      '  border-radius: 2px;',
      '}',
      '.arcade-stage-castle .castle-shutter-left {',
      '  left: 0;',
      '  transform-origin: left center;',
      '  border-right: 2px solid #2b180b;',
      '}',
      '.arcade-stage-castle .castle-shutter-right {',
      '  right: 0;',
      '  transform-origin: right center;',
      '  border-left: 2px solid #2b180b;',
      '}',
      '.arcade-stage-castle .castle-shutter-lock {',
      '  position: absolute;',
      '  left: 50%;',
      '  top: 54%;',
      '  transform: translate(-50%, -50%);',
      '  z-index: 3;',
      '  pointer-events: none;',
      '  padding: 4px 11px;',
      '  border-radius: 999px;',
      '  background: rgba(24, 15, 8, 0.9);',
      '  border: 2px solid #8d5b34;',
      '  color: #f4e8cd;',
      '  font-family: var(--font-body, "Nunito", "Trebuchet MS", sans-serif);',
      '  font-size: 0.82rem;',
      '  font-weight: 800;',
      '  white-space: nowrap;',
      '  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.5);',
      '  opacity: 1;',
      '  transition: opacity 0.16s ease, transform 0.2s ease;',
      '}',
      '.arcade-stage-castle .castle-window.is-open .castle-shutter-left {',
      '  animation: castleShutterOpenLeft 0.34s cubic-bezier(0.22, 1, 0.36, 1) forwards;',
      '}',
      '.arcade-stage-castle .castle-window.is-open .castle-shutter-right {',
      '  animation: castleShutterOpenRight 0.34s cubic-bezier(0.22, 1, 0.36, 1) forwards;',
      '}',
      '.arcade-stage-castle .castle-window.is-open .castle-shutter-lock {',
      '  opacity: 0;',
      '  transform: translate(-50%, -50%) scale(0.8);',
      '}',
      '.arcade-stage-castle .castle-window.is-timed-out .castle-shutter-left {',
      '  animation: castleShutterSnapLeft 0.16s cubic-bezier(0.4, 0, 0.9, 0.6) forwards;',
      '}',
      '.arcade-stage-castle .castle-window.is-timed-out .castle-shutter-right {',
      '  animation: castleShutterSnapRight 0.16s cubic-bezier(0.4, 0, 0.9, 0.6) forwards;',
      '}',
      '.arcade-stage-castle .castle-window.is-timed-out .castle-shutter-lock {',
      '  opacity: 1;',
      '  transition: opacity 0.12s ease 0.06s, transform 0.15s ease;',
      '}',
      '.arcade-stage-castle .castle-window.is-correct {',
      '  border-color: #166534;',
      '  box-shadow: inset 0 0 0 2px #4ade80, 0 0 18px rgba(74, 222, 128, 0.68);',
      '}',
      '.arcade-stage-castle .castle-window.is-correct .castle-window-pane {',
      '  background: linear-gradient(180deg, #dcfce7 0%, #86efac 100%);',
      '  box-shadow: inset 0 0 16px rgba(22, 101, 52, 0.25);',
      '}',
      '.arcade-stage-castle .castle-window.is-correct .castle-window-text {',
      '  color: #14532d;',
      '}',
      '.arcade-stage-castle .castle-window.is-correct .castle-window-num {',
      '  background: #166534;',
      '  color: #dcfce7;',
      '  border-color: #86efac;',
      '}',
      '.arcade-stage-castle .castle-window.is-wrong {',
      '  border-color: #991b1b;',
      '  box-shadow: inset 0 0 0 2px #f87171, 0 0 16px rgba(248, 113, 113, 0.62);',
      '  animation: castleWindowShake 0.34s ease;',
      '}',
      '.arcade-stage-castle .castle-window.is-wrong .castle-window-pane {',
      '  background: linear-gradient(180deg, #fee2e2 0%, #fca5a5 100%);',
      '  box-shadow: inset 0 0 16px rgba(153, 27, 27, 0.22);',
      '}',
      '.arcade-stage-castle .castle-window.is-wrong .castle-window-text {',
      '  color: #7f1d1d;',
      '}',
      '.arcade-stage-castle .castle-window.is-wrong .castle-window-num {',
      '  background: #991b1b;',
      '  color: #fee2e2;',
      '  border-color: #fca5a5;',
      '}',
      '@keyframes castlePanePopIn {',
      '  0% { opacity: 0; transform: scale(0.92); }',
      '  100% { opacity: 1; transform: scale(1); }',
      '}',
      '@keyframes castleShutterOpenLeft {',
      '  0% { opacity: 1; transform: perspective(500px) rotateY(0deg) translateX(0); }',
      '  100% { opacity: 0; transform: perspective(500px) rotateY(-102deg) translateX(-18%); }',
      '}',
      '@keyframes castleShutterOpenRight {',
      '  0% { opacity: 1; transform: perspective(500px) rotateY(0deg) translateX(0); }',
      '  100% { opacity: 0; transform: perspective(500px) rotateY(102deg) translateX(18%); }',
      '}',
      '@keyframes castleShutterSnapLeft {',
      '  0% { opacity: 0.2; transform: perspective(500px) rotateY(-95deg) translateX(-14%); }',
      '  100% { opacity: 1; transform: perspective(500px) rotateY(0deg) translateX(0); }',
      '}',
      '@keyframes castleShutterSnapRight {',
      '  0% { opacity: 0.2; transform: perspective(500px) rotateY(95deg) translateX(14%); }',
      '  100% { opacity: 1; transform: perspective(500px) rotateY(0deg) translateX(0); }',
      '}',
      '@keyframes castleWindowShake {',
      '  0%, 100% { transform: translateX(0); }',
      '  25% { transform: translateX(-5px); }',
      '  75% { transform: translateX(5px); }',
      '}',
      '@media (max-width: 640px) {',
      '  .arcade-stage-castle {',
      '    padding: 6px 8px 54px;',
      '    gap: 6px;',
      '  }',
      '  .arcade-stage-castle .castle-prompt-card {',
      '    padding: 7px 10px 8px;',
      '    gap: 5px;',
      '  }',
      '  .arcade-stage-castle .castle-badge {',
      '    font-size: 0.72rem;',
      '    padding: 2px 7px;',
      '  }',
      '  .arcade-stage-castle .castle-timer-pill {',
      '    font-size: 0.78rem;',
      '    padding: 1px 8px;',
      '  }',
      '  .arcade-stage-castle .castle-prompt-text {',
      '    font-size: 0.94rem;',
      '    line-height: 1.22;',
      '  }',
      '  .arcade-stage-castle .castle-timer-track {',
      '    height: 8px;',
      '  }',
      '  .arcade-stage-castle .castle-battlements {',
      '    height: 10px;',
      '    margin: 0 8px;',
      '  }',
      '  .arcade-stage-castle .castle-tower-body {',
      '    padding: 8px;',
      '  }',
      '  .arcade-stage-castle .castle-window-grid {',
      '    grid-template-columns: repeat(2, minmax(0, 1fr));',
      '    grid-template-rows: repeat(3, minmax(0, 1fr));',
      '    gap: 7px;',
      '  }',
      '  .arcade-stage-castle .castle-window-num {',
      '    top: 4px;',
      '    min-width: 22px;',
      '    height: 20px;',
      '    font-size: 0.8rem;',
      '  }',
      '  .arcade-stage-castle .castle-window-pane {',
      '    padding: 26px 7px 6px;',
      '  }',
      '  .arcade-stage-castle .castle-window-text {',
      '    font-size: 0.81rem;',
      '    line-height: 1.2;',
      '  }',
      '  .arcade-stage-castle .castle-window-text.is-long {',
      '    font-size: 0.73rem;',
      '    line-height: 1.16;',
      '  }',
      '  .arcade-stage-castle .castle-shutter-lock {',
      '    font-size: 0.74rem;',
      '    padding: 3px 8px;',
      '  }',
      '}',
      '@media (max-height: 640px) and (min-width: 641px) {',
      '  .arcade-stage-castle {',
      '    padding: 8px 18px 58px;',
      '    gap: 6px;',
      '  }',
      '  .arcade-stage-castle .castle-prompt-card {',
      '    padding: 7px 14px 8px;',
      '    gap: 5px;',
      '  }',
      '  .arcade-stage-castle .castle-tower-body {',
      '    padding: 9px;',
      '  }',
      '  .arcade-stage-castle .castle-window-grid {',
      '    gap: 8px;',
      '  }',
      '}'
    ].join('\n');

    document.head.appendChild(style);
  }

  function shuffleIndices(count) {
    const arr = [];
    for (let i = 0; i < count; i += 1) {
      arr.push(i);
    }
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function cleanupDom() {
    for (let i = 0; i < boundListeners.length; i += 1) {
      const item = boundListeners[i];
      if (item && item.el && typeof item.el.removeEventListener === 'function') {
        item.el.removeEventListener(item.type, item.handler);
      }
    }
    boundListeners = [];

    if (dom && dom.root && dom.root.parentNode) {
      dom.root.parentNode.removeChild(dom.root);
    }
    dom = null;
    slotStates = [];
  }

  function createSlotState(slotIndex) {
    return {
      slotIndex: slotIndex,
      isOpen: false,
      option: null,
      btn: null,
      numEl: null,
      paneEl: null,
      textEl: null,
      shutterLeftEl: null,
      shutterRightEl: null,
      lockEl: null
    };
  }

  function buildStageDom(host) {
    cleanupDom();

    slotStates = [];
    for (let i = 0; i < WINDOW_COUNT; i += 1) {
      slotStates.push(createSlotState(i));
    }

    if (typeof document === 'undefined' || !host || !host.container) {
      return;
    }

    const container = host.container;
    container.innerHTML = '';

    const promptCard = document.createElement('div');
    promptCard.className = 'castle-prompt-card';

    const promptMeta = document.createElement('div');
    promptMeta.className = 'castle-prompt-meta';

    const badgesWrap = document.createElement('div');
    badgesWrap.className = 'castle-badges';

    const timerPill = document.createElement('div');
    timerPill.className = 'castle-timer-pill';
    timerPill.textContent = '⏱ ' + CHALLENGE_TIME + ' s';

    promptMeta.appendChild(badgesWrap);
    promptMeta.appendChild(timerPill);

    const promptTextEl = document.createElement('div');
    promptTextEl.className = 'castle-prompt-text';
    promptTextEl.setAttribute('role', 'status');
    promptTextEl.setAttribute('aria-live', 'polite');

    const timerTrack = document.createElement('div');
    timerTrack.className = 'castle-timer-track';
    const timerFill = document.createElement('div');
    timerFill.className = 'castle-timer-fill';
    timerTrack.appendChild(timerFill);

    promptCard.appendChild(promptMeta);
    promptCard.appendChild(promptTextEl);
    promptCard.appendChild(timerTrack);

    const tower = document.createElement('div');
    tower.className = 'castle-tower';

    const battlements = document.createElement('div');
    battlements.className = 'castle-battlements';
    battlements.setAttribute('aria-hidden', 'true');

    const towerBody = document.createElement('div');
    towerBody.className = 'castle-tower-body';

    const grid = document.createElement('div');
    grid.className = 'castle-window-grid';

    for (let i = 0; i < WINDOW_COUNT; i += 1) {
      const slot = slotStates[i];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'castle-window';
      btn.setAttribute('data-slot', String(i));
      btn.disabled = true;
      btn.setAttribute('aria-disabled', 'true');
      btn.setAttribute('aria-label', 'Okno ' + (i + 1) + ': Zamknięte');

      const numEl = document.createElement('span');
      numEl.className = 'castle-window-num';
      numEl.textContent = String(i + 1);

      const paneEl = document.createElement('span');
      paneEl.className = 'castle-window-pane';

      const textEl = document.createElement('span');
      textEl.className = 'castle-window-text';
      paneEl.appendChild(textEl);

      const shutterLeftEl = document.createElement('span');
      shutterLeftEl.className = 'castle-shutter castle-shutter-left';
      shutterLeftEl.setAttribute('aria-hidden', 'true');

      const shutterRightEl = document.createElement('span');
      shutterRightEl.className = 'castle-shutter castle-shutter-right';
      shutterRightEl.setAttribute('aria-hidden', 'true');

      const lockEl = document.createElement('span');
      lockEl.className = 'castle-shutter-lock';
      lockEl.textContent = '🔒 Zamknięte';
      lockEl.setAttribute('aria-hidden', 'true');

      btn.appendChild(numEl);
      btn.appendChild(paneEl);
      btn.appendChild(shutterLeftEl);
      btn.appendChild(shutterRightEl);
      btn.appendChild(lockEl);

      const onClick = (function (slotIndex) {
        return function () {
          chooseSlot(slotIndex, currentHost);
        };
      })(i);
      btn.addEventListener('click', onClick);
      boundListeners.push({ el: btn, type: 'click', handler: onClick });

      slot.btn = btn;
      slot.numEl = numEl;
      slot.paneEl = paneEl;
      slot.textEl = textEl;
      slot.shutterLeftEl = shutterLeftEl;
      slot.shutterRightEl = shutterRightEl;
      slot.lockEl = lockEl;

      grid.appendChild(btn);
    }

    towerBody.appendChild(grid);
    tower.appendChild(battlements);
    tower.appendChild(towerBody);

    container.appendChild(promptCard);
    container.appendChild(tower);

    dom = {
      root: null,
      promptCard: promptCard,
      badgesWrap: badgesWrap,
      timerPill: timerPill,
      promptTextEl: promptTextEl,
      timerFill: timerFill,
      tower: tower,
      grid: grid
    };
  }

  function renderPromptBadges(q) {
    if (!dom || !dom.badgesWrap || typeof document === 'undefined') return;
    dom.badgesWrap.innerHTML = '';

    const meta = (q && q.categoryMeta) || { icon: '📜', label: 'POJĘCIE' };
    const catBadge = document.createElement('span');
    catBadge.className = 'castle-badge';
    catBadge.textContent = (meta.icon || '📜') + ' ' + (meta.label || 'POJĘCIE');
    dom.badgesWrap.appendChild(catBadge);

    if (q && q.isRetry) {
      const retryBadge = document.createElement('span');
      retryBadge.className = 'castle-badge is-retry';
      retryBadge.textContent = '↻ POWTÓRKA';
      dom.badgesWrap.appendChild(retryBadge);
    } else if (q && q.isReverse) {
      const revBadge = document.createElement('span');
      revBadge.className = 'castle-badge is-reverse';
      revBadge.textContent = '🔄 DOPASUJ HASŁO';
      dom.badgesWrap.appendChild(revBadge);
    }
  }

  function updateTimerUi() {
    if (!dom) return;
    const ratio = maxTime > 0 ? Math.max(0, Math.min(1, timer / maxTime)) : 0;
    const pct = ratio * 100;
    const secLeft = Math.max(0, Math.ceil(timer));

    if (dom.timerFill) {
      dom.timerFill.style.width = pct.toFixed(2) + '%';
      dom.timerFill.classList.toggle('is-warn', ratio <= 0.4 && ratio > 0.2);
      dom.timerFill.classList.toggle('is-danger', ratio <= 0.2);
    }
    if (dom.timerPill) {
      dom.timerPill.textContent = '⏱ ' + secLeft + ' s';
      dom.timerPill.classList.toggle('is-warn', ratio <= 0.4 && ratio > 0.2);
      dom.timerPill.classList.toggle('is-danger', ratio <= 0.2);
    }
  }

  function getBurstCoords(slotObj, host) {
    const container = host && host.container;
    if (
      slotObj &&
      slotObj.btn &&
      container &&
      typeof slotObj.btn.getBoundingClientRect === 'function' &&
      typeof container.getBoundingClientRect === 'function'
    ) {
      const stageRect = container.getBoundingClientRect();
      const winRect = slotObj.btn.getBoundingClientRect();
      if (stageRect.width > 0 && stageRect.height > 0 && winRect.width > 0) {
        return {
          burstX: Math.max(0.08, Math.min(0.92, (winRect.left + winRect.width / 2 - stageRect.left) / stageRect.width)),
          burstY: Math.max(0.12, Math.min(0.88, (winRect.top + winRect.height / 2 - stageRect.top) / stageRect.height))
        };
      }
    }
    const idx = slotObj ? slotObj.slotIndex : 0;
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    return {
      burstX: 0.25 + col * 0.25,
      burstY: 0.42 + row * 0.24
    };
  }

  function disableAllWindows() {
    for (let i = 0; i < slotStates.length; i += 1) {
      const slot = slotStates[i];
      if (slot && slot.btn) {
        slot.btn.disabled = true;
      }
    }
  }

  function chooseSlot(slotIndex, host) {
    if (!currentQuestion || roundResolved) return;
    const slot = slotStates[slotIndex];
    if (!slot || !slot.isOpen || !slot.option) return;

    roundResolved = true;
    disableAllWindows();

    const activeHost = host || currentHost;
    const coords = getBurstCoords(slot, activeHost);
    const chosenOpt = slot.option;

    if (chosenOpt.isCorrect) {
      if (slot.btn) {
        slot.btn.classList.add('is-correct');
      }
      const speedBonus = maxTime > 0 ? Math.round((Math.max(0, timer) / maxTime) * 55) : 0;
      if (activeHost && typeof activeHost.recordHit === 'function') {
        activeHost.recordHit(currentQuestion.card, {
          speedBonus: speedBonus,
          burstX: coords.burstX,
          burstY: coords.burstY
        });
      }
    } else {
      if (slot.btn) {
        slot.btn.classList.add('is-wrong');
      }
      for (let i = 0; i < slotStates.length; i += 1) {
        const s = slotStates[i];
        if (s && s.isOpen && s.option && s.option.isCorrect && s.btn) {
          s.btn.classList.add('is-correct');
        }
      }
      if (activeHost && typeof activeHost.recordMiss === 'function') {
        activeHost.recordMiss(currentQuestion.card, {
          burstX: coords.burstX,
          burstY: coords.burstY
        });
      }
    }
  }

  function snapAllShuttersClosed() {
    for (let i = 0; i < slotStates.length; i += 1) {
      const slot = slotStates[i];
      if (!slot) continue;
      const wasOpen = slot.isOpen;
      slot.isOpen = false;
      if (slot.btn) {
        slot.btn.disabled = true;
        slot.btn.setAttribute('aria-disabled', 'true');
        slot.btn.classList.remove('is-open');
        if (wasOpen) {
          slot.btn.classList.add('is-timed-out');
        }
      }
    }
  }

  function setupRound(host) {
    currentHost = host || currentHost;
    const activeHost = currentHost;
    if (!activeHost || typeof activeHost.nextQuestion !== 'function') return;

    roundResolved = false;
    maxTime = activeHost.mode === 'practice' ? PRACTICE_TIME : CHALLENGE_TIME;
    timer = maxTime;

    const q = activeHost.nextQuestion({ distractorCount: 3 });
    if (!q) {
      currentQuestion = null;
      return;
    }
    currentQuestion = q;

    if (dom && dom.promptTextEl) {
      dom.promptTextEl.textContent = q.promptText || '';
    }
    renderPromptBadges(q);
    updateTimerUi();

    if (slotStates.length !== WINDOW_COUNT) {
      slotStates = [];
      for (let i = 0; i < WINDOW_COUNT; i += 1) {
        slotStates.push(createSlotState(i));
      }
    }

    for (let i = 0; i < slotStates.length; i += 1) {
      const slot = slotStates[i];
      slot.isOpen = false;
      slot.option = null;
      if (slot.btn) {
        slot.btn.classList.remove('is-open', 'is-correct', 'is-wrong', 'is-timed-out');
        slot.btn.disabled = true;
        slot.btn.setAttribute('aria-disabled', 'true');
        slot.btn.setAttribute('aria-label', 'Okno ' + (i + 1) + ': Zamknięte');
      }
      if (slot.textEl) {
        slot.textEl.textContent = '';
        slot.textEl.classList.remove('is-long');
      }
    }

    if (dom && dom.grid && typeof dom.grid.offsetWidth === 'number') {
      void dom.grid.offsetWidth;
    }

    const options = Array.isArray(q.options) ? q.options.slice(0, WINDOW_COUNT) : [];
    const chosenIndices = shuffleIndices(WINDOW_COUNT).slice(0, options.length);

    for (let k = 0; k < chosenIndices.length; k += 1) {
      const idx = chosenIndices[k];
      const opt = options[k];
      const slot = slotStates[idx];
      if (!slot || !opt) continue;

      const textStr = String(opt.text || '');
      slot.isOpen = true;
      slot.option = opt;

      if (slot.textEl) {
        slot.textEl.textContent = textStr;
        slot.textEl.classList.toggle('is-long', textStr.length > 44);
      }
      if (slot.btn) {
        slot.btn.disabled = false;
        slot.btn.setAttribute('aria-disabled', 'false');
        slot.btn.setAttribute('aria-label', 'Okno ' + (idx + 1) + ': ' + textStr);
        slot.btn.classList.add('is-open');
      }
    }
  }

  function drawTorch(ctx, x, y, elapsed, phase, scale) {
    const flicker = 0.86 + 0.14 * Math.sin(elapsed * 8.4 + phase) * Math.cos(elapsed * 5.1 + phase * 1.7);
    const glowR = Math.round(52 * scale * flicker);

    if (typeof ctx.createRadialGradient === 'function') {
      const grad = ctx.createRadialGradient(x, y - 6 * scale, 2, x, y - 6 * scale, glowR);
      grad.addColorStop(0, 'rgba(255, 224, 130, 0.28)');
      grad.addColorStop(0.5, 'rgba(245, 158, 11, 0.11)');
      grad.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y - 6 * scale, glowR, 0, Math.PI * 2);
      ctx.fill();
    }

    // Iron sconce & wooden handle
    ctx.fillStyle = '#2d2621';
    ctx.fillRect(Math.round(x - 5 * scale), Math.round(y + 4 * scale), Math.round(10 * scale), Math.round(4 * scale));
    ctx.fillStyle = '#5c3a21';
    ctx.fillRect(Math.round(x - 3 * scale), Math.round(y), Math.round(6 * scale), Math.round(15 * scale));

    // Flame layers
    const sway = Math.sin(elapsed * 11 + phase) * 2 * scale;
    ctx.fillStyle = '#ea580c';
    ctx.beginPath();
    ctx.moveTo(x - 6 * scale, y);
    ctx.lineTo(x + sway, y - 15 * scale * flicker);
    ctx.lineTo(x + 6 * scale, y);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.moveTo(x - 4 * scale, y);
    ctx.lineTo(x + sway * 0.7, y - 11 * scale * flicker);
    ctx.lineTo(x + 4 * scale, y);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#fef9c3';
    ctx.fillRect(Math.round(x - 2 * scale), Math.round(y - 5 * scale), Math.round(4 * scale), Math.round(5 * scale));
  }

  function drawCastleBackdrop(ctx, w, h, elapsed) {
    const horizonY = Math.round(h * 0.74);
    const pillarW = Math.max(18, Math.min(84, Math.round(w * 0.07)));
    const stoneTop = Math.round(h * 0.12);

    // Flanking castle stonework pillars
    const pillarXs = [8, w - pillarW - 8];
    for (let p = 0; p < pillarXs.length; p += 1) {
      const px = pillarXs[p];
      ctx.fillStyle = 'rgba(46, 40, 35, 0.78)';
      ctx.fillRect(px, stoneTop, pillarW, horizonY - stoneTop);

      // Stone courses
      ctx.fillStyle = 'rgba(255, 240, 210, 0.08)';
      const rowH = 20;
      for (let sy = stoneTop; sy < horizonY; sy += rowH) {
        ctx.fillRect(px + 2, sy, pillarW - 4, 2);
        const seamOffset = ((sy / rowH) % 2 === 0) ? Math.round(pillarW * 0.48) : Math.round(pillarW * 0.25);
        ctx.fillRect(px + seamOffset, sy, 2, rowH);
      }

      // Pillar cap & base plinth
      ctx.fillStyle = 'rgba(78, 69, 60, 0.85)';
      ctx.fillRect(px - 3, stoneTop - 6, pillarW + 6, 8);
      ctx.fillRect(px - 4, horizonY - 12, pillarW + 8, 12);
    }

    // Subtle courtyard cobblestones below horizon
    ctx.fillStyle = 'rgba(42, 36, 31, 0.45)';
    ctx.fillRect(0, horizonY, w, h - horizonY);
    ctx.fillStyle = 'rgba(218, 198, 165, 0.11)';
    const stoneW = 34;
    for (let ry = horizonY + 8; ry < h; ry += 18) {
      const shift = ((ry / 18) % 2) * 16;
      for (let rx = -shift; rx < w; rx += stoneW) {
        ctx.fillRect(Math.round(rx + 2), ry, stoneW - 6, 10);
      }
    }

    // Softly flickering torches
    const torchScale = w < 520 ? 0.8 : 1;
    const torchOffset = pillarW + (w < 520 ? 12 : 20);
    drawTorch(ctx, torchOffset, Math.round(h * 0.42), elapsed, 0.4, torchScale);
    drawTorch(ctx, w - torchOffset, Math.round(h * 0.42), elapsed, 2.3, torchScale);
    if (w >= 680) {
      drawTorch(ctx, torchOffset, Math.round(h * 0.65), elapsed, 4.1, torchScale * 0.9);
      drawTorch(ctx, w - torchOffset, Math.round(h * 0.65), elapsed, 5.6, torchScale * 0.9);
    }
  }

  window.HistGame.registerArcadeGame({
    id: 'castle',
    order: 6,
    icon: '🏰',
    name: 'Zamek Zagadek',
    stageClass: 'arcade-stage-castle',
    shortDesc: 'Kliknij otwarte okno baszty z pasującą odpowiedzią',
    controlsHint:
      'Kliknij pasujące otwarte okno baszty lub naciśnij jego numer (1–6), zanim okiennice się zamkną!',

    start: function (host) {
      ensureStyles();
      currentHost = host;
      buildStageDom(host);
      setupRound(host);
    },

    onNextRound: function (host) {
      setupRound(host);
    },

    update: function (dt, host) {
      if (!currentQuestion || roundResolved) return;
      const safeDt = Math.max(0, Number(dt) || 0);
      timer = Math.max(0, timer - safeDt);
      updateTimerUi();

      if (timer <= 0) {
        roundResolved = true;
        snapAllShuttersClosed();
        const activeHost = host || currentHost;
        if (activeHost && typeof activeHost.recordMiss === 'function') {
          activeHost.recordMiss(currentQuestion.card, {
            reasonText: 'Okiennice się zamknęły!'
          });
        }
      }
    },

    renderCanvas: function (ctx, w, h, host) {
      if (!ctx || !w || !h) return;
      const elapsed = host && typeof host.elapsed === 'number' ? host.elapsed : 0;

      if (typeof ctx.save === 'function') ctx.save();
      drawCastleBackdrop(ctx, w, h, elapsed);

      const heroCanvas =
        host && typeof host.getHeroCanvas === 'function' ? host.getHeroCanvas('up', 0) : null;
      if (heroCanvas) {
        const size = w < 520 ? 42 : 54;
        const bob = Math.round(Math.sin(elapsed * 2.2) * 1);
        const hx = Math.round(w / 2 - size / 2);
        const hy = Math.round(h - size - (w < 520 ? 7 : 9) + bob);

        ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
        if (typeof ctx.ellipse === 'function') {
          ctx.beginPath();
          ctx.ellipse(Math.round(w / 2), hy + size - 3, size * 0.34, 5, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(Math.round(w / 2 - size * 0.3), hy + size - 5, Math.round(size * 0.6), 5);
        }

        ctx.imageSmoothingEnabled = false;
        const srcW = heroCanvas.width || 16;
        const srcH = heroCanvas.height || 16;
        ctx.drawImage(heroCanvas, 0, 0, srcW, srcH, hx, hy, size, size);
      }

      if (typeof ctx.restore === 'function') ctx.restore();
    },

    onKeyDown: function (e, host) {
      if (!e || !currentQuestion || roundResolved) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      const code = e.code || '';
      let slotIndex = -1;

      if (code.indexOf('Digit') === 0 && code.length === 6) {
        const n = Number(code.slice(5));
        if (n >= 1 && n <= WINDOW_COUNT) slotIndex = n - 1;
      } else if (code.indexOf('Numpad') === 0 && code.length === 7) {
        const n = Number(code.slice(6));
        if (n >= 1 && n <= WINDOW_COUNT) slotIndex = n - 1;
      } else if (typeof e.key === 'string' && /^[1-6]$/.test(e.key)) {
        slotIndex = Number(e.key) - 1;
      }

      if (slotIndex < 0 || slotIndex >= slotStates.length) return;
      const slot = slotStates[slotIndex];
      if (!slot || !slot.isOpen) return;

      if (typeof e.preventDefault === 'function') {
        e.preventDefault();
      }
      chooseSlot(slotIndex, host);
    },

    destroy: function (host) {
      cleanupDom();
      if (host && host.container) {
        host.container.innerHTML = '';
      }
      currentHost = null;
      currentQuestion = null;
      roundResolved = false;
      timer = 0;
      maxTime = CHALLENGE_TIME;
    }
  });
})();
