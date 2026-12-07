(function () {
  'use strict';

  const HistGame = window.HistGame;

  const TILE_SIZE = 16;
  const DRAW_SCALE = 3;

  const TILES = {
    '.': { name: 'trawa', solid: false, minimapColor: '#4c8c42' },
    ',': { name: 'trakt', solid: false, minimapColor: '#c9a66b' },
    '=': { name: 'bruk', solid: false, minimapColor: '#9c9284' },
    '~': { name: 'woda', solid: true, minimapColor: '#2d6fa3' },
    'B': { name: 'most', solid: false, minimapColor: '#8d5b34' },
    'T': { name: 'drzewo', solid: true, minimapColor: '#245222' },
    't': { name: 'pien', solid: false, minimapColor: '#5c8a47' },
    'P': { name: 'palisada', solid: true, minimapColor: '#6d4726' },
    'G': { name: 'brama', solid: false, minimapColor: '#b38246' },
    'W': { name: 'ściana', solid: true, minimapColor: '#d9ccb2' },
    'R': { name: 'strzecha', solid: true, minimapColor: '#b67834' },
    'K': { name: 'dach_katedry', solid: true, minimapColor: '#8f2626' },
    'C': { name: 'mur_katedry', solid: true, minimapColor: '#cec4b0' },
    'D': { name: 'drzwi', solid: true, minimapColor: '#5c361a' },
    'F': { name: 'ognisko', solid: true, minimapColor: '#e87624' },
    'f': { name: 'ognisko_zgaszone', solid: true, minimapColor: '#7a6f64' },
    'S': { name: 'drogowskaz', solid: true, minimapColor: '#9c6e3b' },
    'A': { name: 'kwiaty', solid: false, minimapColor: '#6da84e' },
    'H': { name: 'krzew', solid: true, minimapColor: '#2f6b2a' },
    'h': { name: 'krzew_pusty', solid: true, minimapColor: '#2f6b2a' },
    'O': { name: 'głaz', solid: true, minimapColor: '#7b7871' },
    'X': { name: 'sztandar', solid: true, minimapColor: '#b82c2d' }
  };

  function isValidHex(color) {
    return typeof color === 'string' && /^#[0-9a-fA-F]{6}$/.test(color);
  }

  function darkenHex(hex, factor) {
    if (!isValidHex(hex)) return '#000000';
    const f = Math.max(0, Math.min(1, typeof factor === 'number' ? factor : 0.2));
    const r = Math.max(0, Math.min(255, Math.round(parseInt(hex.slice(1, 3), 16) * (1 - f))));
    const g = Math.max(0, Math.min(255, Math.round(parseInt(hex.slice(3, 5), 16) * (1 - f))));
    const b = Math.max(0, Math.min(255, Math.round(parseInt(hex.slice(5, 7), 16) * (1 - f))));
    return (
      '#' +
      r.toString(16).padStart(2, '0') +
      g.toString(16).padStart(2, '0') +
      b.toString(16).padStart(2, '0')
    );
  }

  const DEFAULT_HERO_STYLES = {
    boy: {
      skin: '#f4c79c',
      skinShade: '#d9a477',
      hair: '#4a2e1b',
      hairStyle: 'short',
      eyeColor: '#23170d',
      beard: false,
      headgear: 'cap',
      headPrimary: '#2f5d8c',
      headAccent: '#e2b740',
      tunic: '#35699e',
      tunicShade: '#244a72',
      cloak: '#8f2a2b',
      belt: '#4a2c16',
      boots: '#3b2414'
    },
    girl: {
      skin: '#f5ccb0',
      skinShade: '#dcab88',
      hair: '#783f1d',
      hairStyle: 'long',
      eyeColor: '#23170d',
      beard: false,
      headgear: 'beret',
      headPrimary: '#9e2a2b',
      headAccent: '#f2c94c',
      tunic: '#2d7050',
      tunicShade: '#1e4f38',
      cloak: '#b23b3b',
      belt: '#4a2c16',
      boots: '#3b2414'
    }
  };

  const CHARACTER_STYLES = {
    hero_boy: Object.assign({}, DEFAULT_HERO_STYLES.boy),
    hero_girl: Object.assign({}, DEFAULT_HERO_STYLES.girl),
    mieszko: {
      skin: '#efc094',
      skinShade: '#d19b6b',
      hair: '#5a3a22',
      beard: '#5a3a22',
      headgear: 'ducal_cap',
      headPrimary: '#8c2224',
      headAccent: '#e8c148',
      tunic: '#9e2a2b',
      tunicShade: '#701b1c',
      cloak: '#4e2f1e',
      belt: '#e8c148',
      boots: '#331d10'
    },
    dobrawa: {
      skin: '#f7d3ba',
      skinShade: '#dcb092',
      hair: '#3e271c',
      headgear: 'veil_circlet',
      headPrimary: '#f6eedc',
      headAccent: '#f2c94c',
      tunic: '#2a598a',
      tunicShade: '#1c3e63',
      cloak: '#6f1d28',
      belt: '#f2c94c',
      boots: '#3d2415'
    },
    jordan: {
      skin: '#f2c6a0',
      skinShade: '#d1a079',
      hair: '#b9b5ad',
      beard: '#c9c5bd',
      headgear: 'mitre',
      headPrimary: '#f6f1e4',
      headAccent: '#dfb43c',
      tunic: '#ece4d0',
      tunicShade: '#cbc0a8',
      cloak: '#7c2023',
      belt: '#dfb43c',
      boots: '#472c1a'
    },
    kronikarz: {
      skin: '#ecc29a',
      skinShade: '#ca9a71',
      hair: '#69645e',
      beard: '#7b756d',
      headgear: 'hood',
      headPrimary: '#5c412b',
      headAccent: '#825d3e',
      tunic: '#6a4b32',
      tunicShade: '#4c3421',
      cloak: '#47301e',
      belt: '#2c1b0f',
      boots: '#2c1b0f'
    },
    otton: {
      skin: '#f4c9a4',
      skinShade: '#d4a37a',
      hair: '#7e552c',
      headgear: 'imperial_crown',
      headPrimary: '#f3ca4d',
      headAccent: '#9e2a2b',
      tunic: '#faf0da',
      tunicShade: '#d7c9ab',
      cloak: '#8f2224',
      belt: '#e5b73b',
      boots: '#462614'
    },
    chrobry: {
      skin: '#efc092',
      skinShade: '#cf9767',
      hair: '#663a1e',
      beard: '#663a1e',
      headgear: 'royal_crown',
      headPrimary: '#f6cf4e',
      headAccent: '#b92628',
      tunic: '#a62628',
      tunicShade: '#75181a',
      cloak: '#2f4569',
      belt: '#f6cf4e',
      boots: '#2d190d'
    },
    wedrowiec: {
      skin: '#e9bd93',
      skinShade: '#c8976a',
      hair: '#4e3522',
      headgear: 'hat',
      headPrimary: '#5c4830',
      headAccent: '#7d6446',
      tunic: '#4c6e42',
      tunicShade: '#354f2d',
      cloak: '#6b4e34',
      belt: '#382414',
      boots: '#2d1c0f'
    },
    rycerz: {
      skin: '#efc39b',
      skinShade: '#d19f74',
      hair: '#442b1a',
      headgear: 'helmet',
      headPrimary: '#98a3ad',
      headAccent: '#69747e',
      tunic: '#7c8791',
      tunicShade: '#57616b',
      cloak: '#9e2a2b',
      belt: '#4a2d17',
      boots: '#332012'
    }
  };

  const tileCache = {};
  const charCache = {};
  const portraitCache = {};
  const itemCache = {};
  const itemUrlCache = {};

  function makeCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  }

  function px(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  }

  function drawGrassBase(ctx, variant) {
    px(ctx, 0, 0, 16, 16, '#4c8c42');
    const speckles = [
      [2, 3, '#5aa04e'], [10, 2, '#3f7937'], [13, 11, '#5aa04e'],
      [5, 13, '#3f7937'], [7, 7, '#579c4b']
    ];
    speckles.forEach(([x, y, col]) => px(ctx, x, y, 1, 1, col));

    if (variant === 1) {
      px(ctx, 4, 5, 1, 2, '#64ad57');
      px(ctx, 5, 4, 1, 2, '#3d7434');
      px(ctx, 11, 10, 1, 2, '#64ad57');
    } else if (variant === 2) {
      px(ctx, 3, 10, 1, 1, '#f4d35e');
      px(ctx, 12, 4, 1, 1, '#fff5d6');
      px(ctx, 9, 12, 1, 2, '#64ad57');
    } else if (variant === 3) {
      px(ctx, 2, 7, 2, 1, '#3e7736');
      px(ctx, 10, 6, 1, 2, '#64ad57');
      px(ctx, 6, 12, 1, 1, '#f09d51');
    }
  }

  function renderTile(char, animFrame, variant) {
    const key = char + '_' + animFrame + '_' + variant;
    if (tileCache[key]) return tileCache[key];

    const c = makeCanvas(TILE_SIZE, TILE_SIZE);
    const ctx = c.getContext('2d');

    switch (char) {
      case '.': {
        drawGrassBase(ctx, variant);
        break;
      }
      case 'A': {
        drawGrassBase(ctx, 0);
        const flowers = [
          [3, 3, '#f2c94c', '#fff'],
          [11, 4, '#d94848', '#ffd166'],
          [6, 10, '#fff7e0', '#f2c94c'],
          [12, 12, '#6ec1e4', '#fff']
        ];
        flowers.forEach(([fx, fy, petal, center]) => {
          px(ctx, fx, fy - 1, 1, 1, petal);
          px(ctx, fx, fy + 1, 1, 1, petal);
          px(ctx, fx - 1, fy, 1, 1, petal);
          px(ctx, fx + 1, fy, 1, 1, petal);
          px(ctx, fx, fy, 1, 1, center);
        });
        break;
      }
      case ',': {
        px(ctx, 0, 0, 16, 16, '#c7a46a');
        px(ctx, 0, 0, 16, 1, '#b59055');
        px(ctx, 2, 4, 2, 1, '#d7b780');
        px(ctx, 10, 3, 2, 1, '#b38e54');
        px(ctx, 6, 9, 2, 1, '#d7b780');
        px(ctx, 12, 12, 2, 1, '#b38e54');
        px(ctx, 3, 13, 1, 1, '#9c7842');
        break;
      }
      case '=': {
        px(ctx, 0, 0, 16, 16, '#7a7064');
        const stones = [
          [1, 1, 6, 6, '#9e9486', '#b1a798'],
          [8, 1, 7, 5, '#91877a', '#a3998b'],
          [1, 8, 7, 7, '#8d8376', '#a19788'],
          [9, 7, 6, 8, '#a09687', '#b3a99a']
        ];
        stones.forEach(([sx, sy, sw, sh, fill, hi]) => {
          px(ctx, sx, sy, sw, sh, fill);
          px(ctx, sx, sy, sw - 1, 1, hi);
          px(ctx, sx, sy, 1, sh - 1, hi);
        });
        break;
      }
      case '~': {
        px(ctx, 0, 0, 16, 16, '#2d6fa3');
        px(ctx, 0, 0, 16, 2, '#276191');
        const shift = animFrame === 0 ? 0 : 3;
        px(ctx, (2 + shift) % 14, 4, 4, 1, '#68b2e3');
        px(ctx, (9 - shift + 14) % 13, 9, 4, 1, '#58a3d6');
        px(ctx, (4 + shift) % 13, 13, 3, 1, '#7bc4f2');
        break;
      }
      case 'B': {
        px(ctx, 0, 0, 16, 16, '#2d6fa3');
        px(ctx, 1, 0, 14, 16, '#704422');
        for (let y = 0; y < 16; y += 4) {
          px(ctx, 2, y, 12, 3, '#9c6438');
          px(ctx, 2, y, 12, 1, '#b67948');
        }
        px(ctx, 1, 0, 1, 16, '#4d2d14');
        px(ctx, 14, 0, 1, 16, '#4d2d14');
        px(ctx, 1, 2, 14, 1, '#5e381a');
        px(ctx, 1, 12, 14, 1, '#5e381a');
        break;
      }
      case 'T': {
        drawGrassBase(ctx, 0);
        // Cień i pień
        px(ctx, 4, 13, 8, 2, '#2d5927');
        px(ctx, 6, 10, 4, 5, '#6b4223');
        px(ctx, 7, 10, 2, 5, '#82522d');
        // Korona
        px(ctx, 3, 2, 10, 9, '#1f4d1f');
        px(ctx, 2, 4, 12, 6, '#2a6627');
        px(ctx, 4, 1, 8, 8, '#387d33');
        px(ctx, 5, 2, 5, 4, '#4c9644');
        px(ctx, 4, 8, 8, 2, '#235220');
        break;
      }
      case 'H': {
        drawGrassBase(ctx, 0);
        px(ctx, 3, 5, 10, 9, '#235421');
        px(ctx, 2, 6, 12, 7, '#2f6e2b');
        px(ctx, 4, 4, 8, 6, '#3f8739');
        px(ctx, 5, 6, 1, 1, '#c93838');
        px(ctx, 10, 7, 1, 1, '#c93838');
        px(ctx, 7, 9, 1, 1, '#c93838');
        break;
      }
      case 'O': {
        drawGrassBase(ctx, 0);
        px(ctx, 3, 6, 10, 8, '#55524d');
        px(ctx, 2, 8, 12, 5, '#6f6b64');
        px(ctx, 4, 5, 8, 6, '#87837b');
        px(ctx, 5, 6, 4, 2, '#a39f96');
        px(ctx, 4, 11, 3, 2, '#4a7a3f');
        break;
      }
      case 'P': {
        drawGrassBase(ctx, 0);
        for (let x = 0; x < 16; x += 4) {
          px(ctx, x, 3, 4, 13, '#54351b');
          px(ctx, x, 3, 3, 12, '#7c502b');
          px(ctx, x + 1, 2, 2, 1, '#9c683b');
          px(ctx, x + 1, 4, 1, 10, '#925f34');
        }
        px(ctx, 0, 7, 16, 2, '#452a14');
        px(ctx, 0, 12, 16, 2, '#452a14');
        break;
      }
      case 'G': {
        px(ctx, 0, 0, 16, 16, '#c7a46a');
        px(ctx, 0, 0, 2, 16, '#6b4222');
        px(ctx, 14, 0, 2, 16, '#6b4222');
        px(ctx, 0, 0, 16, 2, '#82522d');
        px(ctx, 2, 1, 12, 1, '#a36b3e');
        px(ctx, 4, 10, 2, 1, '#b59055');
        px(ctx, 10, 6, 2, 1, '#b59055');
        break;
      }
      case 'W': {
        px(ctx, 0, 0, 16, 16, '#e0d3b8');
        px(ctx, 0, 0, 16, 2, '#5a3a21');
        px(ctx, 0, 14, 16, 2, '#5a3a21');
        px(ctx, 0, 0, 2, 16, '#5a3a21');
        px(ctx, 14, 0, 2, 16, '#5a3a21');
        px(ctx, 5, 4, 6, 6, '#442b17');
        px(ctx, 6, 5, 4, 4, '#5a87a8');
        px(ctx, 7, 5, 1, 4, '#442b17');
        px(ctx, 6, 7, 4, 1, '#442b17');
        break;
      }
      case 'R': {
        px(ctx, 0, 0, 16, 16, '#b07432');
        for (let y = 0; y < 16; y += 3) {
          px(ctx, 0, y, 16, 1, '#c98c44');
          px(ctx, 0, y + 2, 16, 1, '#8c5820');
        }
        px(ctx, 3, 2, 1, 12, '#9c6426');
        px(ctx, 11, 1, 1, 13, '#9c6426');
        break;
      }
      case 'K': {
        px(ctx, 0, 0, 16, 16, '#8f2626');
        for (let y = 0; y < 16; y += 4) {
          px(ctx, 0, y, 16, 1, '#b33939');
          px(ctx, 0, y + 3, 16, 1, '#681818');
        }
        px(ctx, 7, 1, 2, 14, '#e5b73b');
        break;
      }
      case 'C': {
        px(ctx, 0, 0, 16, 16, '#d6ccb8');
        px(ctx, 0, 5, 16, 1, '#b5aa94');
        px(ctx, 0, 11, 16, 1, '#b5aa94');
        px(ctx, 7, 0, 1, 5, '#b5aa94');
        px(ctx, 3, 5, 1, 6, '#b5aa94');
        px(ctx, 11, 5, 1, 6, '#b5aa94');
        px(ctx, 6, 3, 4, 7, '#5a6e7d');
        px(ctx, 7, 4, 2, 5, '#86a8c2');
        px(ctx, 7, 1, 2, 2, '#d4a030');
        break;
      }
      case 'D': {
        px(ctx, 0, 0, 16, 16, '#d6ccb8');
        px(ctx, 3, 2, 10, 14, '#472812');
        px(ctx, 4, 3, 8, 13, '#6e401f');
        px(ctx, 7, 3, 1, 13, '#472812');
        px(ctx, 10, 9, 1, 2, '#f2c94c');
        break;
      }
      case 'F': {
        drawGrassBase(ctx, 0);
        // Kamienie i drewno
        px(ctx, 4, 11, 8, 3, '#6e6a63');
        px(ctx, 5, 10, 6, 2, '#5a3519');
        if (animFrame === 0) {
          px(ctx, 6, 5, 4, 6, '#e85d1a');
          px(ctx, 7, 4, 2, 6, '#f6b93b');
          px(ctx, 7, 7, 2, 3, '#fff3b0');
        } else {
          px(ctx, 5, 6, 5, 5, '#e85d1a');
          px(ctx, 6, 3, 3, 7, '#f6b93b');
          px(ctx, 7, 6, 2, 3, '#fff3b0');
        }
        break;
      }
      case 'S': {
        drawGrassBase(ctx, 0);
        px(ctx, 7, 6, 2, 9, '#5e391b');
        px(ctx, 3, 3, 10, 5, '#a8723e');
        px(ctx, 4, 4, 8, 1, '#c98f55');
        px(ctx, 4, 6, 7, 1, '#7a4d24');
        break;
      }
      case 'X': {
        drawGrassBase(ctx, 0);
        px(ctx, 3, 2, 2, 13, '#633c1e');
        px(ctx, 3, 1, 2, 1, '#f2c94c');
        const wave = animFrame === 0 ? 0 : 1;
        px(ctx, 5, 2 + wave, 8, 6, '#a62628');
        px(ctx, 5, 3 + wave, 8, 1, '#f2c94c');
        px(ctx, 8, 4 + wave, 2, 3, '#fff5d6');
        break;
      }
      case 't': {
        drawGrassBase(ctx, variant);
        // Cień i drewniany pień po ściętym drzewie
        px(ctx, 4, 12, 8, 2, '#356630');
        px(ctx, 5, 8, 6, 5, '#5e381b');
        px(ctx, 6, 9, 4, 4, '#784a26');
        px(ctx, 5, 7, 6, 3, '#c7955b');
        px(ctx, 6, 8, 4, 1, '#9e6c38');
        px(ctx, 7, 8, 2, 1, '#dec08c');
        break;
      }
      case 'h': {
        drawGrassBase(ctx, 0);
        // Krzew bez jagód (po zebraniu)
        px(ctx, 3, 5, 10, 9, '#235421');
        px(ctx, 2, 6, 12, 7, '#2f6e2b');
        px(ctx, 4, 4, 8, 6, '#3f8739');
        px(ctx, 5, 6, 2, 1, '#4c9644');
        break;
      }
      case 'f': {
        drawGrassBase(ctx, 0);
        // Zgaszone ognisko — kamienie, węgiel i popiół
        px(ctx, 4, 11, 8, 3, '#6e6a63');
        px(ctx, 5, 10, 6, 2, '#3b332d');
        px(ctx, 6, 9, 4, 2, '#5c5852');
        px(ctx, 6, 9, 1, 1, '#8c8881');
        px(ctx, 9, 10, 1, 1, '#a19d96');
        break;
      }
      default: {
        drawGrassBase(ctx, 0);
      }
    }

    tileCache[key] = c;
    return c;
  }

  const ALLOWED_HEADGEAR = new Set([
    'none', 'cap', 'beret', 'hood', 'hat', 'helmet',
    'ducal_cap', 'royal_crown', 'veil_circlet', 'flower_crown'
  ]);

  function getDefaultHeroStyle(gender) {
    const key = gender === 'girl' ? 'girl' : 'boy';
    return Object.assign({}, DEFAULT_HERO_STYLES[key]);
  }

  function normalizeHeroStyle(raw, gender) {
    const out = getDefaultHeroStyle(gender);
    if (raw && typeof raw === 'object') {
      const hexFields = ['skin', 'hair', 'eyeColor', 'headPrimary', 'headAccent', 'tunic', 'belt', 'boots'];
      for (let i = 0; i < hexFields.length; i += 1) {
        const f = hexFields[i];
        if (isValidHex(raw[f])) {
          out[f] = raw[f];
        }
      }
      if (raw.cloak === 'none' || isValidHex(raw.cloak)) {
        out.cloak = raw.cloak;
      }
      if (raw.hairStyle === 'long' || raw.hairStyle === 'short') {
        out.hairStyle = raw.hairStyle;
      }
      if (typeof raw.beard === 'boolean') {
        out.beard = raw.beard;
      } else if (isValidHex(raw.beard)) {
        out.beard = raw.beard;
      }
      if (ALLOWED_HEADGEAR.has(raw.headgear)) {
        out.headgear = raw.headgear;
      }
    }
    out.skinShade = darkenHex(out.skin, 0.14);
    out.tunicShade = darkenHex(out.tunic, 0.24);
    return out;
  }

  function getEffectiveHeroStyle(gender) {
    const saved = HistGame.Storage && typeof HistGame.Storage.getHeroSkin === 'function'
      ? HistGame.Storage.getHeroSkin(gender)
      : null;
    return normalizeHeroStyle(saved, gender);
  }

  function invalidateCharacterCache(spriteId) {
    const prefix = spriteId + '_';
    Object.keys(charCache).forEach((k) => {
      if (k.indexOf(prefix) === 0) {
        delete charCache[k];
      }
    });
    delete portraitCache[spriteId];
  }

  function applyHeroSkinsFromStorage() {
    CHARACTER_STYLES.hero_boy = getEffectiveHeroStyle('boy');
    CHARACTER_STYLES.hero_girl = getEffectiveHeroStyle('girl');
    invalidateCharacterCache('hero_boy');
    invalidateCharacterCache('hero_girl');
  }

  function drawCharacterCanvas(st, dir, frame) {
    const c = makeCanvas(16, 16);
    const ctx = c.getContext('2d');

    const bobY = frame === 0 ? 0 : -1;
    const legL = frame === 1 ? -1 : frame === 2 ? 1 : 0;
    const legR = frame === 1 ? 1 : frame === 2 ? -1 : 0;
    const eyeCol = st.eyeColor || '#23170d';
    const beardCol = st.beard === true ? st.hair : st.beard;

    // Płaszcz z tyłu (widoczny z boku i z tyłu)
    if (st.cloak && st.cloak !== 'none') {
      if (dir === 'up') {
        px(ctx, 4, 7 + bobY, 8, 6, st.cloak);
      } else if (dir === 'left') {
        px(ctx, 8, 7 + bobY, 4, 6, st.cloak);
      } else if (dir === 'right') {
        px(ctx, 4, 7 + bobY, 4, 6, st.cloak);
      } else {
        px(ctx, 3, 8 + bobY, 1, 5, st.cloak);
        px(ctx, 12, 8 + bobY, 1, 5, st.cloak);
      }
    }

    // Tułów / tunika
    px(ctx, 4, 7 + bobY, 8, 5, st.tunic);
    px(ctx, 4, 11 + bobY, 8, 1, st.tunicShade);
    px(ctx, 4, 10 + bobY, 8, 1, st.belt);

    // Ręce
    const armShift = frame === 1 ? 1 : frame === 2 ? -1 : 0;
    if (dir === 'down' || dir === 'up') {
      px(ctx, 3, 8 + bobY + armShift, 1, 3, st.tunicShade);
      px(ctx, 12, 8 + bobY - armShift, 1, 3, st.tunicShade);
      px(ctx, 3, 11 + bobY + armShift, 1, 1, st.skin);
      px(ctx, 12, 11 + bobY - armShift, 1, 1, st.skin);
    } else if (dir === 'left') {
      px(ctx, 6, 8 + bobY + armShift, 2, 3, st.tunicShade);
      px(ctx, 6, 11 + bobY + armShift, 2, 1, st.skin);
    } else {
      px(ctx, 8, 8 + bobY + armShift, 2, 3, st.tunicShade);
      px(ctx, 8, 11 + bobY + armShift, 2, 1, st.skin);
    }

    // Nogi i buty
    px(ctx, 5, 12 + legL, 2, 3, st.boots);
    px(ctx, 9, 12 + legR, 2, 3, st.boots);

    // Głowa
    px(ctx, 4, 2 + bobY, 8, 5, st.skin);
    px(ctx, 4, 6 + bobY, 8, 1, st.skinShade);

    // Włosy i twarz w zależności od kierunku
    if (dir === 'up') {
      px(ctx, 4, 2 + bobY, 8, st.hairStyle === 'long' ? 7 : 5, st.hair);
    } else if (dir === 'left') {
      px(ctx, 7, 2 + bobY, 5, 5, st.hair);
      if (st.hairStyle === 'long') {
        px(ctx, 9, 3 + bobY, 3, 5, st.hair);
      }
      px(ctx, 5, 4 + bobY, 1, 1, eyeCol);
      if (beardCol) {
        px(ctx, 4, 5 + bobY, 3, 2, beardCol);
      }
    } else if (dir === 'right') {
      px(ctx, 4, 2 + bobY, 5, 5, st.hair);
      if (st.hairStyle === 'long') {
        px(ctx, 4, 3 + bobY, 3, 5, st.hair);
      }
      px(ctx, 10, 4 + bobY, 1, 1, eyeCol);
      if (beardCol) {
        px(ctx, 9, 5 + bobY, 3, 2, beardCol);
      }
    } else {
      px(ctx, 4, 2 + bobY, 8, 1, st.hair);
      const sideH = st.hairStyle === 'long' ? 5 : 2;
      px(ctx, 4, 3 + bobY, 1, sideH, st.hair);
      px(ctx, 11, 3 + bobY, 1, sideH, st.hair);
      px(ctx, 5, 4 + bobY, 1, 1, eyeCol);
      px(ctx, 10, 4 + bobY, 1, 1, eyeCol);
      if (beardCol) {
        px(ctx, 5, 6 + bobY, 6, 1, beardCol);
        px(ctx, 6, 7 + bobY, 4, 1, beardCol);
      }
    }

    // Nakrycie głowy / atrybut historyczny
    switch (st.headgear) {
      case 'none':
        break;
      case 'cap':
        px(ctx, 4, 1 + bobY, 8, 2, st.headPrimary);
        px(ctx, 5, 1 + bobY, 6, 1, st.headAccent);
        break;
      case 'beret':
        px(ctx, 3, 1 + bobY, 9, 2, st.headPrimary);
        px(ctx, 10, 1 + bobY, 1, 1, st.headAccent);
        px(ctx, 4, 3 + bobY, 1, 3, st.hair);
        px(ctx, 11, 3 + bobY, 1, 3, st.hair);
        break;
      case 'ducal_cap':
        px(ctx, 4, 1 + bobY, 8, 2, st.headPrimary);
        px(ctx, 3, 2 + bobY, 10, 1, '#f4efe2');
        px(ctx, 7, 1 + bobY, 2, 1, st.headAccent);
        break;
      case 'veil_circlet':
        px(ctx, 3, 2 + bobY, 10, 4, st.headPrimary);
        if (dir !== 'up') {
          px(ctx, 5, 3 + bobY, 6, 4, st.skin);
          px(ctx, 5, 4 + bobY, 1, 1, eyeCol);
          px(ctx, 10, 4 + bobY, 1, 1, eyeCol);
        }
        px(ctx, 4, 1 + bobY, 8, 1, st.headAccent);
        break;
      case 'mitre':
        px(ctx, 5, 0 + bobY, 6, 3, st.headPrimary);
        px(ctx, 6, 0 + bobY, 4, 1, st.headAccent);
        px(ctx, 7, 0 + bobY, 2, 3, st.headAccent);
        break;
      case 'hood':
        px(ctx, 3, 1 + bobY, 10, 2, st.headPrimary);
        px(ctx, 3, 3 + bobY, 1, 4, st.headPrimary);
        px(ctx, 12, 3 + bobY, 1, 4, st.headPrimary);
        break;
      case 'imperial_crown':
      case 'royal_crown':
        px(ctx, 4, 1 + bobY, 8, 2, st.headPrimary);
        px(ctx, 4, 0 + bobY, 2, 1, st.headPrimary);
        px(ctx, 7, 0 + bobY, 2, 1, st.headPrimary);
        px(ctx, 10, 0 + bobY, 2, 1, st.headPrimary);
        px(ctx, 7, 1 + bobY, 2, 1, st.headAccent);
        break;
      case 'helmet':
        px(ctx, 4, 1 + bobY, 8, 3, st.headPrimary);
        px(ctx, 7, 1 + bobY, 2, 4, st.headAccent);
        break;
      case 'flower_crown':
        px(ctx, 4, 1 + bobY, 8, 1, '#4c9644');
        px(ctx, 4, 1 + bobY, 1, 1, '#f2c94c');
        px(ctx, 6, 1 + bobY, 1, 1, '#d94848');
        px(ctx, 8, 1 + bobY, 1, 1, '#fff7e0');
        px(ctx, 10, 1 + bobY, 1, 1, '#6ec1e4');
        if (dir !== 'up') {
          px(ctx, 5, 2 + bobY, 1, 1, '#f2c94c');
          px(ctx, 10, 2 + bobY, 1, 1, '#d94848');
        }
        break;
      case 'hat':
      default:
        px(ctx, 3, 2 + bobY, 10, 1, st.headPrimary);
        px(ctx, 5, 0 + bobY, 6, 2, st.headAccent);
        break;
    }

    return c;
  }

  function renderCharacter(spriteId, dir, frame) {
    const key = spriteId + '_' + dir + '_' + frame;
    if (charCache[key]) return charCache[key];

    const st = CHARACTER_STYLES[spriteId] || CHARACTER_STYLES.wedrowiec;
    const c = drawCharacterCanvas(st, dir, frame);
    charCache[key] = c;
    return c;
  }

  function renderCharacterWithStyle(style, dir, frame) {
    return drawCharacterCanvas(style || DEFAULT_HERO_STYLES.boy, dir || 'down', frame || 0);
  }

  function renderPortraitDataUrl(spriteId) {
    if (portraitCache[spriteId]) return portraitCache[spriteId];

    const charCanvas = renderCharacter(spriteId, 'down', 0);
    const out = makeCanvas(64, 64);
    const ctx = out.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    // Tło medalionu
    ctx.fillStyle = '#ead9b7';
    ctx.fillRect(0, 0, 64, 64);
    ctx.fillStyle = '#d4b886';
    ctx.fillRect(0, 48, 64, 16);

    // Zbliżenie na głowę i ramiona
    ctx.drawImage(charCanvas, 1, 0, 14, 13, 4, 4, 56, 56);

    const url = out.toDataURL();
    portraitCache[spriteId] = url;
    return url;
  }

  function renderItem(iconId) {
    if (itemCache[iconId]) return itemCache[iconId];
    const c = makeCanvas(16, 16);
    const ctx = c.getContext('2d');

    switch (iconId) {
      case 'cross':
        px(ctx, 6, 2, 4, 12, '#d4a030');
        px(ctx, 3, 5, 10, 3, '#d4a030');
        px(ctx, 7, 3, 2, 10, '#f8dc75');
        px(ctx, 4, 6, 8, 1, '#f8dc75');
        px(ctx, 7, 6, 2, 2, '#b82c2d');
        break;
      case 'book':
        px(ctx, 3, 2, 10, 12, '#6d2323');
        px(ctx, 4, 3, 8, 10, '#9e2a2b');
        px(ctx, 3, 3, 2, 10, '#461515');
        px(ctx, 6, 5, 4, 5, '#f2c94c');
        px(ctx, 5, 12, 7, 1, '#f4e8cd');
        break;
      case 'scroll':
        px(ctx, 4, 2, 8, 12, '#f4e4bd');
        px(ctx, 3, 2, 10, 2, '#c99c52');
        px(ctx, 3, 12, 10, 2, '#c99c52');
        px(ctx, 5, 6, 6, 1, '#6b4728');
        px(ctx, 5, 8, 5, 1, '#6b4728');
        px(ctx, 6, 10, 4, 1, '#9e2a2b');
        break;
      case 'crown':
        px(ctx, 2, 9, 12, 4, '#d4a030');
        px(ctx, 2, 5, 2, 5, '#f2c94c');
        px(ctx, 7, 4, 2, 6, '#f2c94c');
        px(ctx, 12, 5, 2, 5, '#f2c94c');
        px(ctx, 4, 8, 8, 2, '#f2c94c');
        px(ctx, 7, 9, 2, 2, '#b82c2d');
        break;
      case 'relic':
        px(ctx, 4, 5, 8, 8, '#d4a030');
        px(ctx, 5, 3, 6, 3, '#f2c94c');
        px(ctx, 6, 7, 4, 4, '#b82c2d');
        px(ctx, 7, 8, 2, 2, '#fff5d6');
        break;
      case 'coin':
        px(ctx, 4, 4, 8, 8, '#d4a030');
        px(ctx, 5, 3, 6, 10, '#f2c94c');
        px(ctx, 7, 5, 2, 6, '#9c6e14');
        break;
      case 'sword':
        px(ctx, 11, 2, 3, 3, '#c8d1d9');
        px(ctx, 9, 4, 3, 3, '#c8d1d9');
        px(ctx, 7, 6, 3, 3, '#9aa5b0');
        px(ctx, 4, 8, 5, 2, '#d4a030');
        px(ctx, 3, 11, 3, 3, '#6b4222');
        break;
      case 'shield':
      default:
        px(ctx, 3, 2, 10, 8, '#9e2a2b');
        px(ctx, 4, 10, 8, 2, '#9e2a2b');
        px(ctx, 6, 12, 4, 2, '#9e2a2b');
        px(ctx, 7, 4, 2, 7, '#f4e8cd');
        px(ctx, 5, 6, 6, 2, '#f4e8cd');
        break;
    }

    itemCache[iconId] = c;
    return c;
  }

  function renderItemDataUrl(iconId) {
    if (itemUrlCache[iconId]) return itemUrlCache[iconId];
    const icon = renderItem(iconId);
    const out = makeCanvas(32, 32);
    const ctx = out.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(icon, 0, 0, 32, 32);
    const url = out.toDataURL();
    itemUrlCache[iconId] = url;
    return url;
  }

  HistGame.Sprites = {
    TILE_SIZE: TILE_SIZE,
    DRAW_SCALE: DRAW_SCALE,
    TILES: TILES,
    CHARACTER_STYLES: CHARACTER_STYLES,
    isTileSolid: function (char) {
      const t = TILES[char];
      return t ? Boolean(t.solid) : true;
    },
    isValidHex: isValidHex,
    darkenHex: darkenHex,
    getDefaultHeroStyle: getDefaultHeroStyle,
    normalizeHeroStyle: normalizeHeroStyle,
    getEffectiveHeroStyle: getEffectiveHeroStyle,
    invalidateCharacterCache: invalidateCharacterCache,
    applyHeroSkinsFromStorage: applyHeroSkinsFromStorage,
    getTileCanvas: renderTile,
    getCharacterCanvas: renderCharacter,
    renderCharacterWithStyle: renderCharacterWithStyle,
    getPortraitDataUrl: renderPortraitDataUrl,
    getItemCanvas: renderItem,
    getItemDataUrl: renderItemDataUrl
  };
})();
