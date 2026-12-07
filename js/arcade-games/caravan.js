(function () {
  'use strict';

  const STYLE_ID = 'arcade-style-caravan';
  const CHALLENGE_TIME = 19;
  const PRACTICE_TIME = 24;
  const CHRONOLOGY_BANNER = '⏳ Wskaż NAJSTARSZE wydarzenie w karawanie!';

  let state = null;

  function ensureStyles() {
    if (typeof document === 'undefined') return;
    if (!document.head || document.getElementById(STYLE_ID)) return;

    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '.arcade-stage-caravan {',
      '  padding: 10px 16px;',
      '  justify-content: flex-start;',
      '  align-items: stretch;',
      '}',
      '.arcade-stage-caravan .caravan-shell {',
      '  width: 100%;',
      '  height: 100%;',
      '  min-height: 0;',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 10px;',
      '}',
      '.arcade-stage-caravan .caravan-topbar {',
      '  width: min(980px, 100%);',
      '  margin: 0 auto;',
      '  flex-shrink: 0;',
      '  padding: 7px 14px 8px;',
      '  background: linear-gradient(180deg, rgba(59, 39, 24, 0.94) 0%, rgba(39, 24, 14, 0.95) 100%);',
      '  border: 2px solid #22140a;',
      '  border-radius: 10px;',
      '  box-shadow: inset 0 1px 0 rgba(255, 232, 179, 0.2), 0 4px 12px rgba(12, 7, 3, 0.45);',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 5px;',
      '}',
      '.arcade-stage-caravan .caravan-timer-head {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  gap: 10px;',
      '  font-family: var(--font-display, "Pixelify Sans", "Trebuchet MS", sans-serif);',
      '  font-size: 0.95rem;',
      '  font-weight: 700;',
      '  color: #faf1dc;',
      '}',
      '.arcade-stage-caravan .caravan-timer-value {',
      '  color: #f2c94c;',
      '  font-variant-numeric: tabular-nums;',
      '  white-space: nowrap;',
      '}',
      '.arcade-stage-caravan .caravan-timer-value.is-low {',
      '  color: #fca5a5;',
      '}',
      '.arcade-stage-caravan .caravan-timer-track {',
      '  height: 10px;',
      '  background: rgba(20, 12, 6, 0.85);',
      '  border: 2px solid #24160b;',
      '  border-radius: 999px;',
      '  overflow: hidden;',
      '}',
      '.arcade-stage-caravan .caravan-timer-fill {',
      '  height: 100%;',
      '  width: 100%;',
      '  background: linear-gradient(90deg, #d4a030 0%, #f2c94c 100%);',
      '  border-radius: 999px;',
      '  transition: width 0.08s linear, background 0.2s ease;',
      '}',
      '.arcade-stage-caravan .caravan-timer-fill.is-low {',
      '  background: linear-gradient(90deg, #9e2a2b 0%, #ef4444 100%);',
      '}',
      '.arcade-stage-caravan .caravan-main {',
      '  flex: 1;',
      '  min-height: 0;',
      '  width: min(1100px, 100%);',
      '  margin: 0 auto;',
      '  display: flex;',
      '  flex-direction: column;',
      '  justify-content: center;',
      '  gap: 16px;',
      '  padding-bottom: clamp(115px, 18vh, 175px);',
      '}',
      '.arcade-stage-caravan .caravan-banner {',
      '  width: min(820px, 100%);',
      '  margin: 0 auto;',
      '  padding: 11px 18px 12px;',
      '  background: linear-gradient(180deg, #faf1dc 0%, #f0dfba 100%);',
      '  border: 3px solid #3b2718;',
      '  border-radius: 12px;',
      '  box-shadow: inset 0 0 0 2px #cfb079, 0 8px 20px rgba(14, 8, 3, 0.5);',
      '  text-align: center;',
      '  display: flex;',
      '  flex-direction: column;',
      '  align-items: center;',
      '  gap: 5px;',
      '  flex-shrink: 0;',
      '}',
      '.arcade-stage-caravan .caravan-banner-badge {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 5px;',
      '  padding: 2px 11px;',
      '  border-radius: 999px;',
      '  background: #3b2718;',
      '  color: #f2c94c;',
      '  font-family: var(--font-display, "Pixelify Sans", "Trebuchet MS", sans-serif);',
      '  font-size: 0.82rem;',
      '  font-weight: 700;',
      '  letter-spacing: 0.03em;',
      '}',
      '.arcade-stage-caravan .caravan-banner-badge.is-chronology {',
      '  background: #731c1d;',
      '  color: #fff2c2;',
      '  border: 1px solid #d4a030;',
      '}',
      '.arcade-stage-caravan .caravan-banner-badge.is-retry {',
      '  background: #b45309;',
      '  color: #fef3c7;',
      '}',
      '.arcade-stage-caravan .caravan-banner-badge.is-reverse {',
      '  background: #4c1d95;',
      '  color: #ede9fe;',
      '}',
      '.arcade-stage-caravan .caravan-banner-prompt {',
      '  font-family: var(--font-body, "Nunito", "Trebuchet MS", sans-serif);',
      '  font-size: clamp(1rem, 2.1vw, 1.24rem);',
      '  font-weight: 800;',
      '  line-height: 1.3;',
      '  color: #23170d;',
      '  overflow-wrap: break-word;',
      '  word-break: normal;',
      '}',
      '.arcade-stage-caravan .caravan-banner-subhint {',
      '  font-size: 0.84rem;',
      '  font-weight: 700;',
      '  color: #5d4732;',
      '  line-height: 1.25;',
      '}',
      '.arcade-stage-caravan .caravan-wagons-grid {',
      '  display: grid;',
      '  grid-template-columns: repeat(3, 1fr);',
      '  gap: 16px;',
      '  width: 100%;',
      '  align-items: stretch;',
      '  padding: 4px 2px 6px;',
      '}',
      '.arcade-stage-caravan .caravan-wagon {',
      '  position: relative;',
      '  min-width: 0;',
      '  display: flex;',
      '  flex-direction: column;',
      '  align-items: stretch;',
      '  padding: 0;',
      '  background: transparent;',
      '  border: none;',
      '  cursor: pointer;',
      '  text-align: center;',
      '  font-family: var(--font-body, "Nunito", "Trebuchet MS", sans-serif);',
      '  color: #23170d;',
      '  transition: transform 0.14s ease, filter 0.14s ease, opacity 0.18s ease;',
      '}',
      '.arcade-stage-caravan .caravan-wagon:focus-visible {',
      '  outline: 3px solid #f2c94c;',
      '  outline-offset: 4px;',
      '  border-radius: 14px;',
      '}',
      '.arcade-stage-caravan .caravan-wagon:hover {',
      '  transform: translateY(-4px);',
      '  filter: brightness(1.04);',
      '}',
      '.arcade-stage-caravan .caravan-wagons-grid.is-resolved .caravan-wagon {',
      '  pointer-events: none;',
      '  cursor: default;',
      '}',
      '.arcade-stage-caravan .caravan-wagons-grid.is-resolved .caravan-wagon:hover {',
      '  transform: none;',
      '  filter: none;',
      '}',
      '.arcade-stage-caravan .caravan-wagon-motion {',
      '  flex: 1;',
      '  display: flex;',
      '  flex-direction: column;',
      '  align-items: stretch;',
      '  animation: caravan-bob 1.9s ease-in-out infinite;',
      '}',
      '.arcade-stage-caravan .caravan-wagon[data-idx="1"] .caravan-wagon-motion {',
      '  animation-delay: -0.62s;',
      '}',
      '.arcade-stage-caravan .caravan-wagon[data-idx="2"] .caravan-wagon-motion {',
      '  animation-delay: -1.24s;',
      '}',
      '.arcade-stage-caravan .caravan-wagons-grid.is-resolved .caravan-wagon-motion {',
      '  animation-play-state: paused;',
      '}',
      '.arcade-stage-caravan .caravan-canopy {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  gap: 8px;',
      '  padding: 7px 12px;',
      '  background: repeating-linear-gradient(',
      '    90deg,',
      '    #f8edd1 0px,',
      '    #f8edd1 18px,',
      '    #ebd4a2 18px,',
      '    #ebd4a2 36px',
      '  );',
      '  border: 3px solid #3b2718;',
      '  border-bottom: 2px solid #5a3b24;',
      '  border-radius: 14px 14px 3px 3px;',
      '  box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.5);',
      '}',
      '.arcade-stage-caravan .caravan-key {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  min-width: 28px;',
      '  height: 26px;',
      '  padding: 0 8px;',
      '  border-radius: 6px;',
      '  background: linear-gradient(180deg, #5a3b24 0%, #3b2718 100%);',
      '  border: 2px solid #d4a030;',
      '  color: #f2c94c;',
      '  font-family: var(--font-display, "Pixelify Sans", "Trebuchet MS", sans-serif);',
      '  font-size: 0.95rem;',
      '  font-weight: 700;',
      '  line-height: 1;',
      '  flex-shrink: 0;',
      '}',
      '.arcade-stage-caravan .caravan-wagon-label {',
      '  font-family: var(--font-display, "Pixelify Sans", "Trebuchet MS", sans-serif);',
      '  font-size: 0.84rem;',
      '  font-weight: 700;',
      '  color: #5a3b24;',
      '  letter-spacing: 0.03em;',
      '}',
      '.arcade-stage-caravan .caravan-cargo {',
      '  flex: 1;',
      '  display: flex;',
      '  flex-direction: column;',
      '  align-items: center;',
      '  justify-content: center;',
      '  gap: 8px;',
      '  padding: 9px;',
      '  background: linear-gradient(180deg, #7c5436 0%, #5a3b24 55%, #462c19 100%);',
      '  border-left: 3px solid #2b1a0e;',
      '  border-right: 3px solid #2b1a0e;',
      '  border-bottom: 4px solid #2b1a0e;',
      '  border-radius: 0 0 6px 6px;',
      '  box-shadow: 0 6px 14px rgba(10, 5, 2, 0.45);',
      '}',
      '.arcade-stage-caravan .caravan-manifest {',
      '  width: 100%;',
      '  flex: 1;',
      '  min-height: 92px;',
      '  display: flex;',
      '  flex-direction: column;',
      '  align-items: center;',
      '  justify-content: center;',
      '  gap: 7px;',
      '  padding: 10px 12px;',
      '  background: linear-gradient(180deg, #faf1dc 0%, #f1e1bc 100%);',
      '  border: 2px solid #cfb079;',
      '  border-radius: 6px;',
      '  box-shadow: inset 0 0 10px rgba(139, 98, 45, 0.14);',
      '}',
      '.arcade-stage-caravan .caravan-cargo-text {',
      '  font-size: clamp(0.9rem, 1.45vw, 1.04rem);',
      '  font-weight: 800;',
      '  line-height: 1.32;',
      '  color: #23170d;',
      '  overflow-wrap: break-word;',
      '  word-break: normal;',
      '}',
      '.arcade-stage-caravan .caravan-year-badge {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  gap: 4px;',
      '  padding: 2px 10px;',
      '  border-radius: 999px;',
      '  background: #3b2718;',
      '  color: #f2c94c;',
      '  border: 2px solid #d4a030;',
      '  font-family: var(--font-body, "Nunito", "Trebuchet MS", sans-serif);',
      '  font-size: 0.86rem;',
      '  font-weight: 800;',
      '  letter-spacing: 0.01em;',
      '  animation: caravan-pop 0.22s ease;',
      '}',
      '.arcade-stage-caravan .caravan-year-badge.is-earliest {',
      '  background: #166534;',
      '  border-color: #86efac;',
      '  color: #ffffff;',
      '}',
      '.arcade-stage-caravan .caravan-undercarriage {',
      '  display: flex;',
      '  align-items: flex-start;',
      '  justify-content: space-between;',
      '  padding: 0 22px;',
      '  margin-top: -4px;',
      '  pointer-events: none;',
      '}',
      '.arcade-stage-caravan .caravan-wheel {',
      '  position: relative;',
      '  width: 28px;',
      '  height: 28px;',
      '  border-radius: 50%;',
      '  background: radial-gradient(circle, #d4a030 0%, #d4a030 22%, #6b4322 23%, #5a3b24 70%, #2b1a0e 71%, #2b1a0e 100%);',
      '  border: 2px solid #1e1107;',
      '  box-shadow: 0 3px 5px rgba(0, 0, 0, 0.45);',
      '  animation: caravan-wheel-spin 1.8s linear infinite;',
      '}',
      '.arcade-stage-caravan .caravan-wheel::before,',
      '.arcade-stage-caravan .caravan-wheel::after {',
      '  content: "";',
      '  position: absolute;',
      '  left: 50%;',
      '  top: 50%;',
      '  background: #8d5b34;',
      '  transform: translate(-50%, -50%);',
      '}',
      '.arcade-stage-caravan .caravan-wheel::before {',
      '  width: 2px;',
      '  height: 18px;',
      '}',
      '.arcade-stage-caravan .caravan-wheel::after {',
      '  width: 18px;',
      '  height: 2px;',
      '}',
      '.arcade-stage-caravan .caravan-wagons-grid.is-resolved .caravan-wheel {',
      '  animation-play-state: paused;',
      '}',
      '.arcade-stage-caravan .caravan-wagon.is-correct .caravan-canopy {',
      '  background: linear-gradient(180deg, #dcfce7 0%, #86efac 100%);',
      '  border-color: #166534;',
      '}',
      '.arcade-stage-caravan .caravan-wagon.is-correct .caravan-cargo {',
      '  background: linear-gradient(180deg, #2c6e49 0%, #166534 100%);',
      '  border-color: #14532d;',
      '}',
      '.arcade-stage-caravan .caravan-wagon.is-correct .caravan-manifest {',
      '  background: #ecfdf5;',
      '  border-color: #16a34a;',
      '}',
      '.arcade-stage-caravan .caravan-wagon.is-correct .caravan-key {',
      '  background: #14532d;',
      '  border-color: #86efac;',
      '  color: #dcfce7;',
      '}',
      '.arcade-stage-caravan .caravan-wagon.is-correct .caravan-wagon-label {',
      '  color: #14532d;',
      '}',
      '.arcade-stage-caravan .caravan-wagon.is-wrong {',
      '  animation: caravan-shake 0.34s ease;',
      '}',
      '.arcade-stage-caravan .caravan-wagon.is-wrong .caravan-canopy {',
      '  background: linear-gradient(180deg, #fee2e2 0%, #fca5a5 100%);',
      '  border-color: #991b1b;',
      '}',
      '.arcade-stage-caravan .caravan-wagon.is-wrong .caravan-cargo {',
      '  background: linear-gradient(180deg, #9e2a2b 0%, #731c1d 100%);',
      '  border-color: #450a0a;',
      '}',
      '.arcade-stage-caravan .caravan-wagon.is-wrong .caravan-manifest {',
      '  background: #fff1f2;',
      '  border-color: #dc2626;',
      '}',
      '.arcade-stage-caravan .caravan-wagon.is-wrong .caravan-key {',
      '  background: #731c1d;',
      '  border-color: #fca5a5;',
      '  color: #fee2e2;',
      '}',
      '.arcade-stage-caravan .caravan-wagon.is-wrong .caravan-wagon-label {',
      '  color: #7f1d1d;',
      '}',
      '.arcade-stage-caravan .caravan-wagon.is-dimmed {',
      '  opacity: 0.72;',
      '}',
      '@keyframes caravan-bob {',
      '  0%, 100% { transform: translateY(0px) rotate(-0.35deg); }',
      '  50% { transform: translateY(-2.5px) rotate(0.35deg); }',
      '}',
      '@keyframes caravan-wheel-spin {',
      '  from { transform: rotate(0deg); }',
      '  to { transform: rotate(360deg); }',
      '}',
      '@keyframes caravan-shake {',
      '  0%, 100% { transform: translateX(0); }',
      '  25% { transform: translateX(-6px); }',
      '  75% { transform: translateX(6px); }',
      '}',
      '@keyframes caravan-pop {',
      '  from { opacity: 0; transform: scale(0.85); }',
      '  to { opacity: 1; transform: scale(1); }',
      '}',
      '@media (max-width: 640px) {',
      '  .arcade-stage-caravan {',
      '    padding: 6px 10px 4px;',
      '  }',
      '  .arcade-stage-caravan .caravan-shell {',
      '    gap: 6px;',
      '  }',
      '  .arcade-stage-caravan .caravan-topbar {',
      '    padding: 4px 10px 5px;',
      '    gap: 3px;',
      '  }',
      '  .arcade-stage-caravan .caravan-timer-head {',
      '    font-size: 0.82rem;',
      '  }',
      '  .arcade-stage-caravan .caravan-timer-track {',
      '    height: 7px;',
      '  }',
      '  .arcade-stage-caravan .caravan-main {',
      '    justify-content: flex-start;',
      '    gap: 6px;',
      '    padding-bottom: 112px;',
      '    overflow-y: auto;',
      '  }',
      '  .arcade-stage-caravan .caravan-banner {',
      '    padding: 6px 10px 7px;',
      '    gap: 2px;',
      '  }',
      '  .arcade-stage-caravan .caravan-banner-badge {',
      '    font-size: 0.72rem;',
      '    padding: 1px 8px;',
      '  }',
      '  .arcade-stage-caravan .caravan-banner-prompt {',
      '    font-size: 0.94rem;',
      '    line-height: 1.24;',
      '  }',
      '  .arcade-stage-caravan .caravan-banner-subhint {',
      '    font-size: 0.74rem;',
      '  }',
      '  .arcade-stage-caravan .caravan-wagons-grid {',
      '    grid-template-columns: 1fr;',
      '    gap: 6px;',
      '    padding: 2px 1px 3px;',
      '  }',
      '  .arcade-stage-caravan .caravan-canopy {',
      '    padding: 3px 9px;',
      '  }',
      '  .arcade-stage-caravan .caravan-key {',
      '    min-width: 22px;',
      '    height: 20px;',
      '    font-size: 0.82rem;',
      '  }',
      '  .arcade-stage-caravan .caravan-wagon-label {',
      '    font-size: 0.76rem;',
      '  }',
      '  .arcade-stage-caravan .caravan-cargo {',
      '    padding: 5px;',
      '  }',
      '  .arcade-stage-caravan .caravan-manifest {',
      '    min-height: 0;',
      '    padding: 6px 9px;',
      '    gap: 4px;',
      '  }',
      '  .arcade-stage-caravan .caravan-cargo-text {',
      '    font-size: 0.88rem;',
      '    line-height: 1.24;',
      '  }',
      '  .arcade-stage-caravan .caravan-year-badge {',
      '    font-size: 0.78rem;',
      '    padding: 1px 8px;',
      '  }',
      '  .arcade-stage-caravan .caravan-undercarriage {',
      '    padding: 0 24px;',
      '    margin-top: -3px;',
      '  }',
      '  .arcade-stage-caravan .caravan-wheel {',
      '    width: 18px;',
      '    height: 18px;',
      '  }',
      '  .arcade-stage-caravan .caravan-wheel::before {',
      '    height: 10px;',
      '  }',
      '  .arcade-stage-caravan .caravan-wheel::after {',
      '    width: 10px;',
      '  }',
      '}'
    ].join('\n');

    document.head.appendChild(style);
  }

  function buildDom(host) {
    if (typeof document === 'undefined' || !host || !host.container) return null;

    const container = host.container;
    container.innerHTML = '';

    const shell = document.createElement('div');
    shell.className = 'caravan-shell';

    const topbar = document.createElement('div');
    topbar.className = 'caravan-topbar';

    const timerHead = document.createElement('div');
    timerHead.className = 'caravan-timer-head';

    const timerLabel = document.createElement('span');
    timerLabel.textContent = '🛞 Czas przejazdu karawany';

    const timerText = document.createElement('span');
    timerText.className = 'caravan-timer-value';

    timerHead.appendChild(timerLabel);
    timerHead.appendChild(timerText);

    const timerTrack = document.createElement('div');
    timerTrack.className = 'caravan-timer-track';

    const timerFill = document.createElement('div');
    timerFill.className = 'caravan-timer-fill';
    timerTrack.appendChild(timerFill);

    topbar.appendChild(timerHead);
    topbar.appendChild(timerTrack);

    const main = document.createElement('div');
    main.className = 'caravan-main';

    const banner = document.createElement('div');
    banner.className = 'caravan-banner';
    banner.setAttribute('role', 'status');
    banner.setAttribute('aria-live', 'polite');

    const badge = document.createElement('div');
    badge.className = 'caravan-banner-badge';

    const prompt = document.createElement('div');
    prompt.className = 'caravan-banner-prompt';

    const subhint = document.createElement('div');
    subhint.className = 'caravan-banner-subhint';

    banner.appendChild(badge);
    banner.appendChild(prompt);
    banner.appendChild(subhint);

    const grid = document.createElement('div');
    grid.className = 'caravan-wagons-grid';

    main.appendChild(banner);
    main.appendChild(grid);
    shell.appendChild(topbar);
    shell.appendChild(main);
    container.appendChild(shell);

    return {
      root: shell,
      timerFill: timerFill,
      timerText: timerText,
      badge: badge,
      prompt: prompt,
      subhint: subhint,
      grid: grid,
      wagons: []
    };
  }

  function updateTimerDom() {
    if (!state || !state.dom) return;
    const maxTime = state.maxTime > 0 ? state.maxTime : CHALLENGE_TIME;
    const ratio = Math.max(0, Math.min(1, state.timer / maxTime));
    const isLow = state.timer <= 5 || ratio <= 0.25;

    if (state.dom.timerFill) {
      state.dom.timerFill.style.width = (ratio * 100).toFixed(1) + '%';
      state.dom.timerFill.classList.toggle('is-low', isLow);
    }
    if (state.dom.timerText) {
      state.dom.timerText.textContent = Math.ceil(state.timer) + ' s';
      state.dom.timerText.classList.toggle('is-low', isLow);
    }
  }

  function renderRoundDom() {
    if (!state || !state.dom || !state.round || typeof document === 'undefined') return;
    const dom = state.dom;
    const q = state.round;

    dom.badge.className = 'caravan-banner-badge';
    if (q.isChronology) {
      dom.badge.textContent = '⏳ KRONOLOGIA';
      dom.badge.classList.add('is-chronology');
      dom.prompt.textContent = CHRONOLOGY_BANNER;
      dom.subhint.textContent = 'Wybierz najstarszy wóz (1, 2 lub 3) — daty ujawnią się po wyborze!';
    } else {
      if (q.isRetry) {
        dom.badge.textContent = '↻ POWTÓRKA';
        dom.badge.classList.add('is-retry');
      } else if (q.isReverse) {
        dom.badge.textContent = '🔄 DOPASUJ HASŁO';
        dom.badge.classList.add('is-reverse');
      } else {
        const meta = q.categoryMeta || { icon: '📜', label: 'POJĘCIE' };
        dom.badge.textContent = (meta.icon ? meta.icon + ' ' : '') + (meta.label || 'POJĘCIE');
      }
      dom.prompt.textContent = q.promptText || '';
      dom.subhint.textContent = 'Wybierz pasujący wóz karawany (klawisz 1, 2 lub 3).';
    }

    dom.grid.classList.remove('is-resolved');
    dom.grid.innerHTML = '';
    dom.wagons = [];

    const options = Array.isArray(q.options) ? q.options : [];
    options.forEach(function (opt, idx) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'caravan-wagon';
      btn.setAttribute('data-idx', String(idx));
      btn.setAttribute('aria-label', 'Wóz ' + (idx + 1) + ': ' + String(opt.text || ''));

      const motion = document.createElement('div');
      motion.className = 'caravan-wagon-motion';

      const canopy = document.createElement('div');
      canopy.className = 'caravan-canopy';

      const keyBadge = document.createElement('span');
      keyBadge.className = 'caravan-key';
      keyBadge.textContent = String(idx + 1);

      const labelEl = document.createElement('span');
      labelEl.className = 'caravan-wagon-label';
      labelEl.textContent = 'Wóz ' + (idx + 1);

      canopy.appendChild(keyBadge);
      canopy.appendChild(labelEl);

      const cargo = document.createElement('div');
      cargo.className = 'caravan-cargo';

      const manifest = document.createElement('div');
      manifest.className = 'caravan-manifest';

      const textEl = document.createElement('div');
      textEl.className = 'caravan-cargo-text';
      textEl.textContent = opt.text || '';

      const yearBadge = document.createElement('div');
      yearBadge.className = 'caravan-year-badge hidden';

      manifest.appendChild(textEl);
      manifest.appendChild(yearBadge);
      cargo.appendChild(manifest);

      const undercarriage = document.createElement('div');
      undercarriage.className = 'caravan-undercarriage';
      undercarriage.setAttribute('aria-hidden', 'true');

      const wheelL = document.createElement('span');
      wheelL.className = 'caravan-wheel';
      const wheelR = document.createElement('span');
      wheelR.className = 'caravan-wheel';
      undercarriage.appendChild(wheelL);
      undercarriage.appendChild(wheelR);

      motion.appendChild(canopy);
      motion.appendChild(cargo);
      motion.appendChild(undercarriage);
      btn.appendChild(motion);

      btn.addEventListener('click', function () {
        handlePick(idx);
      });

      dom.grid.appendChild(btn);
      dom.wagons.push(btn);
    });
  }

  function revealRoundVisuals(chosenIdx) {
    if (!state || !state.dom || !state.round) return;
    const dom = state.dom;
    const options = Array.isArray(state.round.options) ? state.round.options : [];

    if (dom.grid) {
      dom.grid.classList.add('is-resolved');
    }

    for (let i = 0; i < dom.wagons.length; i += 1) {
      const wagonEl = dom.wagons[i];
      const opt = options[i];
      if (!wagonEl || !opt) continue;

      wagonEl.setAttribute('aria-disabled', 'true');
      if (opt.isCorrect) {
        wagonEl.classList.add('is-correct');
      } else if (i === chosenIdx) {
        wagonEl.classList.add('is-wrong');
      } else {
        wagonEl.classList.add('is-dimmed');
      }

      if (state.round.isChronology) {
        const yearBadge = wagonEl.querySelector('.caravan-year-badge');
        if (yearBadge) {
          const yearStr = opt.yearLabel || (opt.year ? String(opt.year) + ' r.' : '');
          yearBadge.textContent = '📅 ' + yearStr;
          yearBadge.classList.remove('hidden');
          yearBadge.classList.toggle('is-earliest', Boolean(opt.isCorrect));
        }
      }
    }
  }

  function computeBurstX(idx, count, btnEl) {
    if (
      btnEl &&
      state &&
      state.host &&
      state.host.container &&
      typeof btnEl.getBoundingClientRect === 'function' &&
      typeof state.host.container.getBoundingClientRect === 'function'
    ) {
      const cRect = state.host.container.getBoundingClientRect();
      const bRect = btnEl.getBoundingClientRect();
      if (cRect.width > 0 && bRect.width > 0) {
        const rel = (bRect.left + bRect.width / 2 - cRect.left) / cRect.width;
        return Math.max(0.12, Math.min(0.88, rel));
      }
    }
    if (count === 3) {
      return idx === 0 ? 0.2 : idx === 1 ? 0.5 : 0.8;
    }
    if (count === 2) {
      return idx === 0 ? 0.32 : 0.68;
    }
    return 0.5;
  }

  function handlePick(idx) {
    if (!state || state.resolved || !state.round || !state.host) return;
    const options = Array.isArray(state.round.options) ? state.round.options : [];
    if (idx < 0 || idx >= options.length) return;

    state.resolved = true;
    const opt = options[idx];
    const btnEl = state.dom && state.dom.wagons ? state.dom.wagons[idx] : null;
    const burstX = computeBurstX(idx, options.length, btnEl);

    revealRoundVisuals(idx);

    if (opt.isCorrect) {
      const ratio = state.maxTime > 0 ? Math.max(0, Math.min(1, state.timer / state.maxTime)) : 0;
      const speedBonus = Math.round(ratio * 50);
      state.host.recordHit(state.round.card, {
        speedBonus: speedBonus,
        burstX: burstX,
        burstY: 0.56
      });
    } else {
      state.host.recordMiss(state.round.card, {
        burstX: burstX,
        burstY: 0.56
      });
    }
  }

  function loadNextRound(host) {
    if (!state || !host) return;
    if (host.mode === 'practice' && host.getTurnIndex() >= host.practiceTotal) {
      return;
    }

    const wantsChronology = host.getTurnIndex() % 2 === 0;
    let q = null;
    if (wantsChronology && typeof host.nextChronologyQuestion === 'function') {
      q = host.nextChronologyQuestion(3);
    }
    if (!q) {
      if (host.mode === 'practice' && host.getTurnIndex() >= host.practiceTotal) {
        return;
      }
      if (typeof host.nextQuestion === 'function') {
        q = host.nextQuestion({ distractorCount: 2 });
      }
    }
    if (!q) return;

    state.round = q;
    state.maxTime = host.mode === 'practice' ? PRACTICE_TIME : CHALLENGE_TIME;
    state.timer = state.maxTime;
    state.resolved = false;

    renderRoundDom();
    updateTimerDom();
  }

  function start(host) {
    ensureStyles();
    const maxTime = host && host.mode === 'practice' ? PRACTICE_TIME : CHALLENGE_TIME;
    state = {
      host: host,
      round: null,
      maxTime: maxTime,
      timer: maxTime,
      resolved: false,
      scrollDist: 0,
      walkPhase: 0,
      dustTimer: 0.08,
      dustPuffs: [],
      dom: buildDom(host)
    };
    loadNextRound(host);
  }

  function onNextRound(host) {
    if (!state) return;
    state.host = host || state.host;
    loadNextRound(state.host);
  }

  function update(dt, host) {
    if (!state) return;
    const rawDt = Math.max(0, Number(dt) || 0);
    const animDt = Math.min(0.1, rawDt);
    const speedFactor = state.resolved ? 0.35 : state.timer <= 5 ? 1.35 : 1.0;

    state.scrollDist += animDt * 78 * speedFactor;
    state.walkPhase += animDt * 7.5 * speedFactor;

    state.dustTimer -= animDt;
    if (state.dustTimer <= 0) {
      state.dustTimer = 0.22 + Math.random() * 0.16;
      if (state.dustPuffs.length < 24) {
        const lanes = [0.22, 0.52, 0.82];
        const baseNx = lanes[Math.floor(Math.random() * lanes.length)];
        state.dustPuffs.push({
          nx: baseNx - 0.03 + (Math.random() - 0.5) * 0.04,
          nyOffset: (Math.random() - 0.5) * 0.28,
          vx: -(36 + Math.random() * 28),
          vy: -(8 + Math.random() * 10),
          size: 5 + Math.random() * 6,
          life: 0.75 + Math.random() * 0.4,
          maxLife: 1.15
        });
      }
    }

    for (let i = state.dustPuffs.length - 1; i >= 0; i -= 1) {
      const p = state.dustPuffs[i];
      p.life -= animDt;
      if (p.life <= 0) {
        state.dustPuffs.splice(i, 1);
      } else {
        p.nx += (p.vx * animDt) / 900;
        p.nyOffset += p.vy * animDt * 0.015;
        p.size += animDt * 5;
      }
    }

    if (state.resolved || !state.round) return;

    state.timer = Math.max(0, state.timer - rawDt);
    updateTimerDom();

    if (state.timer <= 0) {
      state.timer = 0;
      state.resolved = true;
      revealRoundVisuals(-1);
      if (host && typeof host.recordMiss === 'function') {
        host.recordMiss(state.round.card, {
          reasonText: 'Karawana odjechała!'
        });
      }
    }
  }

  function renderCanvas(ctx, w, h, host) {
    if (!ctx || !w || !h) return;

    const horizonY = Math.round(h * 0.74);
    const groundH = Math.max(40, h - horizonY);
    const roadTop = horizonY + Math.round(groundH * 0.22);
    const roadH = Math.max(36, Math.round(groundH * 0.46));
    const roadBot = roadTop + roadH;
    const scroll = state ? state.scrollDist : ((host && host.elapsed) || 0) * 78;

    // 1. Przydrożne słupki i kępki trawy na poboczu
    const postSpacing = 240;
    const postOffset = ((scroll * 0.75) % postSpacing + postSpacing) % postSpacing;
    for (let px = w + postSpacing - postOffset; px > -40; px -= postSpacing) {
      const mx = Math.round(px);
      ctx.fillStyle = '#4a2e18';
      ctx.fillRect(mx, roadTop - 16, 4, 16);
      ctx.fillStyle = '#8b5a2b';
      ctx.fillRect(mx - 3, roadTop - 18, 10, 5);
      ctx.fillStyle = 'rgba(28, 60, 24, 0.45)';
      ctx.fillRect(mx + 14, roadTop - 5, 6, 3);
      ctx.fillRect(mx + 16, roadTop - 8, 2, 3);
    }

    // 2. Piaszczysty trakt kupiecki z koleinami
    ctx.fillStyle = '#73512c';
    ctx.fillRect(0, roadTop - 3, w, 3);
    ctx.fillStyle = '#5c3f20';
    ctx.fillRect(0, roadBot, w, 4);

    ctx.fillStyle = '#c8a56a';
    ctx.fillRect(0, roadTop, w, Math.round(roadH * 0.56));
    ctx.fillStyle = '#b69056';
    ctx.fillRect(0, roadTop + Math.round(roadH * 0.56), w, roadH - Math.round(roadH * 0.56));

    const rutY1 = roadTop + Math.round(roadH * 0.34);
    const rutY2 = roadTop + Math.round(roadH * 0.72);
    const dashSpan = 36;
    const dashOff = ((scroll % dashSpan) + dashSpan) % dashSpan;
    ctx.fillStyle = 'rgba(104, 68, 32, 0.34)';
    for (let dx = -dashSpan; dx < w + dashSpan; dx += dashSpan) {
      const rx = Math.round(dx - dashOff);
      ctx.fillRect(rx, rutY1, 22, 2);
      ctx.fillRect(rx + 8, rutY2, 20, 2);
    }

    // 3. Przesuwające się kamyki na trakcie
    const pebbleWrap = Math.max(w + 120, 600);
    for (let i = 0; i < 24; i += 1) {
      const seedX = (i * 137 + 43) % pebbleWrap;
      const px = Math.round((((seedX - scroll) % pebbleWrap) + pebbleWrap) % pebbleWrap) - 60;
      const py = roadTop + 5 + ((i * 29 + 11) % Math.max(8, roadH - 12));
      const pw = i % 4 === 0 ? 5 : 3;
      const ph = i % 3 === 0 ? 3 : 2;
      ctx.fillStyle = i % 3 === 0 ? '#dfc08b' : i % 2 === 0 ? '#8c693a' : '#a8834d';
      ctx.fillRect(px, py, pw, ph);
    }

    // 4. Delikatne obłoczki kurzu za jadącą karawaną
    if (state && state.dustPuffs.length > 0) {
      for (let i = 0; i < state.dustPuffs.length; i += 1) {
        const puff = state.dustPuffs[i];
        const alpha = Math.max(0, Math.min(0.36, (puff.life / puff.maxLife) * 0.36));
        const dx = Math.round(puff.nx * w);
        const dy = Math.round(roadTop + roadH * 0.3 + puff.nyOffset * roadH);
        const sz = Math.round(puff.size);
        ctx.fillStyle = 'rgba(240, 220, 180, ' + alpha.toFixed(3) + ')';
        ctx.fillRect(dx - sz, dy - Math.round(sz * 0.5), sz * 2, sz);
        ctx.fillRect(dx - Math.round(sz * 0.6), dy - Math.round(sz * 0.8), Math.round(sz * 1.2), sz);
      }
    }

    // 5. Postać bohatera krocząca obok traktu
    if (host && typeof host.getHeroCanvas === 'function') {
      const phase = state ? state.walkPhase : ((host.elapsed || 0) * 7.5);
      const walkFrame = state && state.resolved ? 0 : [0, 1, 0, 2][Math.floor(phase) % 4];
      const heroCanvas = host.getHeroCanvas('right', walkFrame);
      if (heroCanvas) {
        const heroSize = w < 520 ? 44 : 56;
        const hx = Math.round(w < 520 ? w * 0.1 : w * 0.12);
        const hy = Math.min(h - heroSize - 6, Math.round(roadBot - heroSize * 0.35));

        ctx.save();
        ctx.imageSmoothingEnabled = false;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.32)';
        ctx.beginPath();
        ctx.ellipse(
          hx + Math.round(heroSize * 0.5),
          hy + heroSize - 3,
          Math.round(heroSize * 0.34),
          5,
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();
        ctx.drawImage(
          heroCanvas,
          0,
          0,
          heroCanvas.width || 16,
          heroCanvas.height || 16,
          hx,
          hy,
          heroSize,
          heroSize
        );
        ctx.restore();
      }
    }
  }

  function onKeyDown(e, host) {
    if (!state || state.resolved || !state.round) return;
    if (host && state.host !== host) {
      state.host = host;
    }
    const code = e && e.code;
    const key = e && e.key;
    let pickIdx = -1;

    if (code === 'Digit1' || code === 'Numpad1' || key === '1') {
      pickIdx = 0;
    } else if (code === 'Digit2' || code === 'Numpad2' || key === '2') {
      pickIdx = 1;
    } else if (code === 'Digit3' || code === 'Numpad3' || key === '3') {
      pickIdx = 2;
    }

    if (pickIdx >= 0 && Array.isArray(state.round.options) && pickIdx < state.round.options.length) {
      if (e && typeof e.preventDefault === 'function') {
        e.preventDefault();
      }
      handlePick(pickIdx);
    }
  }

  function destroy(host) {
    if (host && host.container && typeof document !== 'undefined') {
      host.container.innerHTML = '';
    } else if (state && state.host && state.host.container && typeof document !== 'undefined') {
      state.host.container.innerHTML = '';
    }
    if (state) {
      state.dom = null;
      state.dustPuffs = [];
      state.round = null;
      state.host = null;
    }
    state = null;
  }

  if (typeof window !== 'undefined' && window.HistGame && typeof window.HistGame.registerArcadeGame === 'function') {
    window.HistGame.registerArcadeGame({
      id: 'caravan',
      order: 7,
      icon: '🛞',
      name: 'Karawana Czasu',
      stageClass: 'arcade-stage-caravan',
      shortDesc: 'Wskaż najstarszy lub pasujący wóz jadącej karawany',
      controlsHint: 'Kliknij właściwy wóz w karawanie lub naciśnij klawisz 1, 2 lub 3, zanim wozy odjadą!',
      start: start,
      onNextRound: onNextRound,
      update: update,
      renderCanvas: renderCanvas,
      onKeyDown: onKeyDown,
      destroy: destroy
    });
  }
})();
