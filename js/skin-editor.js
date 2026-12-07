(function () {
  'use strict';

  const HistGame = window.HistGame;

  const DIRS = ['down', 'right', 'up', 'left'];
  const WALK_FRAMES = [0, 1, 0, 2];

  const HEADGEAR_OPTIONS = [
    { id: 'none', label: 'Bez nakrycia' },
    { id: 'cap', label: 'Czapka' },
    { id: 'beret', label: 'Beret' },
    { id: 'hood', label: 'Kaptur' },
    { id: 'hat', label: 'Kapelusz' },
    { id: 'helmet', label: 'Hełm rycerski' },
    { id: 'ducal_cap', label: 'Kołpak książęcy' },
    { id: 'royal_crown', label: 'Korona' },
    { id: 'veil_circlet', label: 'Diadem i welon' },
    { id: 'flower_crown', label: 'Wianek' }
  ];

  const HAIRSTYLE_OPTIONS = [
    { id: 'short', label: 'Krótkie' },
    { id: 'long', label: 'Długie' }
  ];

  const BEARD_OPTIONS = [
    { id: false, label: 'Brak' },
    { id: true, label: 'Broda' }
  ];

  const PALETTES = {
    skin: ['#f8d8be', '#f4c79c', '#e6b283', '#d19564', '#a86e44', '#704427'],
    hair: ['#241911', '#4a2e1b', '#783f1d', '#b86a2b', '#e2b740', '#b5b0a6', '#8f2626', '#263a52'],
    eyeColor: ['#23170d', '#2b5d8f', '#2e6e42', '#6b4223', '#61586e'],
    tunic: ['#35699e', '#2d7050', '#9e2a2b', '#6d3c78', '#b87624', '#4d5761', '#d8cdb4', '#262b33'],
    cloak: ['none', '#8f2a2b', '#2a4d78', '#265c3a', '#5c3f28', '#563063', '#8c6926', '#32363d', '#ece4d0'],
    headPrimary: ['#2f5d8c', '#9e2a2b', '#2d7050', '#5c412b', '#98a3ad', '#f3ca4d', '#6d3c78', '#333740'],
    headAccent: ['#e2b740', '#f2c94c', '#b92628', '#faf1dc', '#6ec1e4', '#69747e', '#4c9644', '#8c582b'],
    boots: ['#3b2414', '#241810', '#5e391b', '#4d5359', '#6e2323', '#233345']
  };

  const PRESETS = [
    {
      id: 'kronikarz',
      label: 'Kronikarz',
      style: {
        headgear: 'hood',
        headPrimary: '#5c412b',
        headAccent: '#e2b740',
        tunic: '#6a4b32',
        cloak: '#47301e',
        boots: '#2c1b0f'
      }
    },
    {
      id: 'rycerz',
      label: 'Rycerz Piastów',
      style: {
        headgear: 'helmet',
        headPrimary: '#98a3ad',
        headAccent: '#69747e',
        tunic: '#7c8791',
        cloak: '#9e2a2b',
        boots: '#332012'
      }
    },
    {
      id: 'krol',
      label: 'Król / Królowa',
      style: {
        headgear: 'royal_crown',
        headPrimary: '#f6cf4e',
        headAccent: '#b92628',
        tunic: '#a62628',
        cloak: '#2f4569',
        boots: '#2d190d'
      }
    },
    {
      id: 'zwiadowca',
      label: 'Leśny zwiadowca',
      style: {
        headgear: 'hat',
        headPrimary: '#4d6639',
        headAccent: '#7d6446',
        tunic: '#2d7050',
        cloak: '#5c3f28',
        boots: '#3b2414'
      }
    },
    {
      id: 'ksiaze',
      label: 'Książę / Księżna',
      styleByGender: {
        boy: {
          headgear: 'ducal_cap',
          headPrimary: '#8c2224',
          headAccent: '#e8c148',
          tunic: '#9e2a2b',
          cloak: '#4e2f1e',
          boots: '#331d10'
        },
        girl: {
          headgear: 'veil_circlet',
          headPrimary: '#faf1dc',
          headAccent: '#f2c94c',
          tunic: '#2a598a',
          cloak: '#6f1d28',
          boots: '#3b2414'
        }
      }
    }
  ];

  let callbacks = {};
  let activeGender = 'boy';
  let draft = null;
  let dirIndex = 0;
  let walkEnabled = true;
  let walkStep = 0;
  let walkTimerId = null;
  let bound = false;

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function isOpen() {
    const el = document.getElementById('skin-overlay');
    return Boolean(el && !el.classList.contains('hidden'));
  }

  function loadDraftForGender(gender) {
    activeGender = gender === 'girl' ? 'girl' : 'boy';
    draft = HistGame.Sprites.getEffectiveHeroStyle(activeGender);
  }

  function renderPreview() {
    const canvas = document.getElementById('skin-preview-canvas');
    if (!canvas || !draft) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Proste tło łąki pod postacią
    ctx.fillStyle = '#4c8c42';
    ctx.fillRect(0, 88, canvas.width, canvas.height - 88);
    ctx.fillStyle = '#3f7937';
    ctx.fillRect(0, 88, canvas.width, 4);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
    ctx.beginPath();
    ctx.ellipse(64, 108, 28, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    const dir = DIRS[dirIndex];
    const frame = walkEnabled ? WALK_FRAMES[walkStep % WALK_FRAMES.length] : 0;
    const sprite = HistGame.Sprites.renderCharacterWithStyle(draft, dir, frame);
    ctx.drawImage(sprite, 0, 0, 16, 16, 16, 4, 96, 96);
  }

  function startWalkLoop() {
    stopWalkLoop();
    if (!walkEnabled) return;
    walkTimerId = setInterval(() => {
      walkStep = (walkStep + 1) % WALK_FRAMES.length;
      renderPreview();
    }, 160);
  }

  function stopWalkLoop() {
    if (walkTimerId) {
      clearInterval(walkTimerId);
      walkTimerId = null;
    }
  }

  function updateFieldColor(field, value) {
    if (!draft) return;
    draft[field] = value;
    draft = HistGame.Sprites.normalizeHeroStyle(draft, activeGender);
    renderPreview();
    renderControls();
  }

  function renderPresets() {
    const container = document.getElementById('skin-presets');
    if (!container) return;
    container.innerHTML = '';

    PRESETS.forEach((preset) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'skin-pill';
      btn.textContent = preset.label;
      btn.addEventListener('click', () => {
        const patch = preset.styleByGender ? preset.styleByGender[activeGender] : preset.style;
        draft = HistGame.Sprites.normalizeHeroStyle(Object.assign({}, draft, patch), activeGender);
        HistGame.Audio.talk();
        renderPreview();
        renderControls();
      });
      container.appendChild(btn);
    });
  }

  function renderGenderTabs() {
    const boyTab = document.getElementById('skin-gender-boy');
    const girlTab = document.getElementById('skin-gender-girl');
    if (boyTab) {
      boyTab.classList.toggle('is-selected', activeGender === 'boy');
      boyTab.setAttribute('aria-pressed', activeGender === 'boy' ? 'true' : 'false');
    }
    if (girlTab) {
      girlTab.classList.toggle('is-selected', activeGender === 'girl');
      girlTab.setAttribute('aria-pressed', activeGender === 'girl' ? 'true' : 'false');
    }
  }

  function buildPillGroup(labelText, options, currentVal, onSelect) {
    const group = document.createElement('div');
    group.className = 'skin-control-group';

    const label = document.createElement('div');
    label.className = 'skin-control-label';
    label.textContent = labelText;
    group.appendChild(label);

    const row = document.createElement('div');
    row.className = 'skin-pill-group';

    options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'skin-pill' + (currentVal === opt.id ? ' is-selected' : '');
      btn.textContent = opt.label;
      btn.setAttribute('aria-pressed', currentVal === opt.id ? 'true' : 'false');
      btn.addEventListener('click', () => onSelect(opt.id));
      row.appendChild(btn);
    });

    group.appendChild(row);
    return group;
  }

  function buildColorGroup(labelText, field, palette, allowCustom) {
    const group = document.createElement('div');
    group.className = 'skin-control-group';

    const label = document.createElement('div');
    label.className = 'skin-control-label';
    label.textContent = labelText;
    group.appendChild(label);

    const grid = document.createElement('div');
    grid.className = 'skin-swatch-grid';

    const current = String(draft[field] || '').toLowerCase();

    palette.forEach((color) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isNone = color === 'none';
      const isSelected = current === color.toLowerCase();
      btn.className = 'skin-swatch' + (isNone ? ' is-none' : '') + (isSelected ? ' is-selected' : '');
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
      btn.title = isNone ? 'Brak płaszcza' : color;
      if (isNone) {
        btn.textContent = '✕';
      } else {
        btn.style.backgroundColor = color;
      }
      btn.addEventListener('click', () => {
        HistGame.Audio.talk();
        updateFieldColor(field, color);
      });
      grid.appendChild(btn);
    });

    if (allowCustom) {
      const picker = document.createElement('input');
      picker.type = 'color';
      picker.className = 'skin-color-input';
      picker.title = 'Wybierz własny kolor';
      picker.setAttribute('aria-label', labelText + ' — własny kolor');
      picker.value = HistGame.Sprites.isValidHex(draft[field]) ? draft[field] : '#4a2e1b';
      picker.addEventListener('input', (e) => {
        updateFieldColor(field, e.target.value);
      });
      grid.appendChild(picker);
    }

    group.appendChild(grid);
    return group;
  }

  function renderControls() {
    const root = document.getElementById('skin-controls');
    if (!root || !draft) return;
    root.innerHTML = '';

    root.appendChild(
      buildPillGroup('Fryzura', HAIRSTYLE_OPTIONS, draft.hairStyle, (val) => {
        HistGame.Audio.talk();
        updateFieldColor('hairStyle', val);
      })
    );

    root.appendChild(
      buildPillGroup('Zarost', BEARD_OPTIONS, Boolean(draft.beard), (val) => {
        HistGame.Audio.talk();
        updateFieldColor('beard', val);
      })
    );

    root.appendChild(buildColorGroup('Karnacja', 'skin', PALETTES.skin, false));
    root.appendChild(buildColorGroup('Kolor włosów', 'hair', PALETTES.hair, true));
    root.appendChild(buildColorGroup('Kolor oczu', 'eyeColor', PALETTES.eyeColor, true));

    root.appendChild(
      buildPillGroup('Nakrycie głowy', HEADGEAR_OPTIONS, draft.headgear, (val) => {
        HistGame.Audio.talk();
        updateFieldColor('headgear', val);
      })
    );

    if (draft.headgear !== 'none' && draft.headgear !== 'flower_crown') {
      root.appendChild(buildColorGroup('Kolor nakrycia', 'headPrimary', PALETTES.headPrimary, true));
      root.appendChild(buildColorGroup('Detal / ozdoba nakrycia', 'headAccent', PALETTES.headAccent, true));
    }

    root.appendChild(buildColorGroup('Tunika', 'tunic', PALETTES.tunic, true));
    root.appendChild(buildColorGroup('Płaszcz', 'cloak', PALETTES.cloak, true));
    root.appendChild(buildColorGroup('Buty', 'boots', PALETTES.boots, true));
  }

  function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function randomizeDraft() {
    const next = {
      skin: pickRandom(PALETTES.skin),
      hair: pickRandom(PALETTES.hair),
      hairStyle: pickRandom(HAIRSTYLE_OPTIONS).id,
      eyeColor: pickRandom(PALETTES.eyeColor),
      beard: activeGender === 'boy' ? Math.random() < 0.35 : false,
      headgear: pickRandom(HEADGEAR_OPTIONS).id,
      headPrimary: pickRandom(PALETTES.headPrimary),
      headAccent: pickRandom(PALETTES.headAccent),
      tunic: pickRandom(PALETTES.tunic),
      cloak: pickRandom(PALETTES.cloak),
      belt: '#4a2c16',
      boots: pickRandom(PALETTES.boots)
    };
    draft = HistGame.Sprites.normalizeHeroStyle(next, activeGender);
    HistGame.Audio.talk();
    renderPreview();
    renderControls();
  }

  function bindEvents() {
    if (bound) return;
    bound = true;

    const boyTab = document.getElementById('skin-gender-boy');
    const girlTab = document.getElementById('skin-gender-girl');
    if (boyTab) {
      boyTab.addEventListener('click', () => {
        if (activeGender === 'boy') return;
        loadDraftForGender('boy');
        HistGame.Audio.talk();
        renderGenderTabs();
        renderPreview();
        renderControls();
      });
    }
    if (girlTab) {
      girlTab.addEventListener('click', () => {
        if (activeGender === 'girl') return;
        loadDraftForGender('girl');
        HistGame.Audio.talk();
        renderGenderTabs();
        renderPreview();
        renderControls();
      });
    }

    const rotLeft = document.getElementById('btn-skin-rot-left');
    if (rotLeft) {
      rotLeft.addEventListener('click', () => {
        dirIndex = (dirIndex + DIRS.length - 1) % DIRS.length;
        HistGame.Audio.talk();
        renderPreview();
      });
    }

    const rotRight = document.getElementById('btn-skin-rot-right');
    if (rotRight) {
      rotRight.addEventListener('click', () => {
        dirIndex = (dirIndex + 1) % DIRS.length;
        HistGame.Audio.talk();
        renderPreview();
      });
    }

    const walkToggle = document.getElementById('btn-skin-walk-toggle');
    if (walkToggle) {
      walkToggle.addEventListener('click', () => {
        walkEnabled = !walkEnabled;
        walkToggle.textContent = walkEnabled ? '🏃 Chód: Wł.' : '🧍 Chód: Wył.';
        walkToggle.setAttribute('aria-pressed', walkEnabled ? 'true' : 'false');
        if (walkEnabled) {
          startWalkLoop();
        } else {
          stopWalkLoop();
          renderPreview();
        }
      });
    }

    const randomBtn = document.getElementById('btn-skin-random');
    if (randomBtn) {
      randomBtn.addEventListener('click', () => randomizeDraft());
    }

    const resetBtn = document.getElementById('btn-skin-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        draft = HistGame.Sprites.getDefaultHeroStyle(activeGender);
        HistGame.Audio.talk();
        renderPreview();
        renderControls();
      });
    }

    const closeBtn = document.getElementById('btn-skin-close');
    if (closeBtn) closeBtn.addEventListener('click', () => SkinEditor.close());

    const cancelBtn = document.getElementById('btn-skin-cancel');
    if (cancelBtn) cancelBtn.addEventListener('click', () => SkinEditor.close());

    const saveBtn = document.getElementById('btn-skin-save');
    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        SkinEditor.save();
      });
    }
  }

  const SkinEditor = {
    HEADGEAR_OPTIONS: HEADGEAR_OPTIONS,
    HAIRSTYLE_OPTIONS: HAIRSTYLE_OPTIONS,
    BEARD_OPTIONS: BEARD_OPTIONS,
    PALETTES: PALETTES,
    PRESETS: PRESETS,

    init: function (opts) {
      callbacks = opts || {};
      bindEvents();
    },

    isOpen: isOpen,

    open: function (initialGender) {
      bindEvents();
      const gender = initialGender || (HistGame.Storage ? HistGame.Storage.getHeroGender() : 'boy');
      dirIndex = 0;
      walkEnabled = true;
      walkStep = 0;

      const walkToggle = document.getElementById('btn-skin-walk-toggle');
      if (walkToggle) {
        walkToggle.textContent = '🏃 Chód: Wł.';
        walkToggle.setAttribute('aria-pressed', 'true');
      }

      loadDraftForGender(gender);
      renderGenderTabs();
      renderPresets();
      renderPreview();
      renderControls();

      const overlay = document.getElementById('skin-overlay');
      if (overlay) overlay.classList.remove('hidden');
      startWalkLoop();
    },

    close: function () {
      stopWalkLoop();
      const overlay = document.getElementById('skin-overlay');
      if (overlay) overlay.classList.add('hidden');
    },

    save: function () {
      if (!draft) return;
      const clean = HistGame.Sprites.normalizeHeroStyle(draft, activeGender);
      if (HistGame.Storage) {
        HistGame.Storage.setHeroSkin(activeGender, clean);
        HistGame.Storage.setHeroGender(activeGender);
      }
      HistGame.Sprites.applyHeroSkinsFromStorage();
      if (HistGame.Audio && HistGame.Audio.correct) {
        HistGame.Audio.correct();
      }
      this.close();
      if (typeof callbacks.onSaved === 'function') {
        callbacks.onSaved(activeGender, clean);
      }
    },

    getDraft: function () {
      return draft ? clone(draft) : null;
    },

    randomize: randomizeDraft
  };

  HistGame.SkinEditor = SkinEditor;
})();
