(function () {
  'use strict';

  const HistGame = window.HistGame;

  const TILE_PX = 48; // 16 * 3
  const PLAYER_SPEED = 168; // px/s

  const Engine = {
    level: null,
    running: false,
    rafId: null,
    lastTs: 0,
    elapsed: 0,

    canvas: null,
    ctx: null,
    minimapCanvas: null,

    player: {
      x: 0,
      y: 0,
      dir: 'down',
      walkTimer: 0,
      moving: false
    },

    camX: 0,
    camY: 0,
    currentZoneId: null,

    keys: {},
    touchDir: { up: false, down: false, left: false, right: false },
    clickTarget: null,
    nearestTarget: null,

    tileMap: null,
    tileChanges: {},
    particles: [],
    tileShakes: [],
    heroBubble: null,
    heroAnim: null,

    _initialized: false,

    init: function () {
      if (this._initialized) return;
      this._initialized = true;

      this.canvas = document.getElementById('game-canvas');
      this.ctx = this.canvas.getContext('2d');
      this.ctx.imageSmoothingEnabled = false;

      this._bindKeyboard();
      this._bindTouchControls();
      this._bindCanvasClick();
    },

    startLevel: function (level, forceFresh) {
      this.init();
      this.level = level;

      const savedProgress = HistGame.Storage.getLevelProgress(level.id);
      const snapshot = !forceFresh && savedProgress.inProgress ? savedProgress.inProgress : null;

      if (forceFresh) {
        HistGame.Storage.clearInProgress(level.id);
      }

      HistGame.QuestSystem.init(level, snapshot ? snapshot.quests : null);

      this.tileMap = (level.map || []).map((row) => row.split(''));
      this.tileChanges = {};
      this.particles = [];
      this.tileShakes = [];
      this.heroBubble = null;
      this.heroAnim = null;

      if (snapshot && snapshot.tileChanges && typeof snapshot.tileChanges === 'object') {
        Object.keys(snapshot.tileChanges).forEach((key) => {
          const parts = key.split(',');
          const tx = parseInt(parts[0], 10);
          const ty = parseInt(parts[1], 10);
          const ch = snapshot.tileChanges[key];
          if (
            Number.isInteger(tx) &&
            Number.isInteger(ty) &&
            !this._isBorderTile(tx, ty) &&
            typeof ch === 'string' &&
            ch.length === 1 &&
            HistGame.Sprites.TILES[ch]
          ) {
            this.tileMap[ty][tx] = ch;
            this.tileChanges[key] = ch;
          }
        });
      }

      const spawnX = snapshot && typeof snapshot.playerX === 'number'
        ? snapshot.playerX
        : (level.heroSpawn.x + 0.5) * TILE_PX;
      const spawnY = snapshot && typeof snapshot.playerY === 'number'
        ? snapshot.playerY
        : (level.heroSpawn.y + 0.5) * TILE_PX;

      this.player = {
        x: spawnX,
        y: spawnY,
        dir: (snapshot && snapshot.playerDir) || 'down',
        walkTimer: 0,
        moving: false
      };

      this.keys = {};
      this.touchDir = { up: false, down: false, left: false, right: false };
      this.clickTarget = null;
      this.currentZoneId = null;

      this._buildMinimapBase();
      this._updateCamera();
      this._checkZone(true);
      this._updateNearestTarget();

      HistGame.UI.setLevel(level);
      HistGame.UI.showScreen('game');
      HistGame.Audio.playLevelMusic(level);
      HistGame.UI.syncAudioButtons();

      if (!snapshot && level.introDialogue && level.introDialogue.length > 0) {
        const speaker = (level.npcs || []).find((n) => n.id === level.introSpeakerId) || {
          name: 'Kronikarz',
          role: 'Przewodnik',
          sprite: 'kronikarz'
        };
        HistGame.UI.showDialogue(speaker, level.introDialogue, () => {
          this.saveSnapshot();
        });
      } else {
        this.saveSnapshot();
      }

      this.running = true;
      this.lastTs = performance.now();
      if (this.rafId) cancelAnimationFrame(this.rafId);
      const loop = (ts) => {
        if (!this.running) return;
        const dt = Math.min((ts - this.lastTs) / 1000, 0.05);
        this.lastTs = ts;
        this.elapsed += dt;
        this._update(dt);
        this._render();
        this.rafId = requestAnimationFrame(loop);
      };
      this.rafId = requestAnimationFrame(loop);
    },

    stop: function () {
      if (HistGame.Speech) HistGame.Speech.stop();
      if (this.level && this.running && !HistGame.UI.isVictoryOpen()) {
        this.saveSnapshot();
      }
      this.running = false;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      this.keys = {};
      this.touchDir = { up: false, down: false, left: false, right: false };
      this.clickTarget = null;
    },

    saveSnapshot: function () {
      if (!this.level) return;
      if (HistGame.QuestSystem.getCompletedCount() >= HistGame.QuestSystem.getTotalQuestCount()) return;
      HistGame.Storage.saveInProgress(this.level.id, {
        playerX: Math.round(this.player.x),
        playerY: Math.round(this.player.y),
        playerDir: this.player.dir,
        tileChanges: Object.assign({}, this.tileChanges),
        quests: HistGame.QuestSystem.getSnapshot()
      });
    },

    _getTile: function (tx, ty) {
      if (this.tileMap && this.tileMap[ty] && tx >= 0 && tx < this.tileMap[ty].length) {
        return this.tileMap[ty][tx];
      }
      if (this.level && this.level.map && this.level.map[ty] && tx >= 0 && tx < this.level.map[ty].length) {
        return this.level.map[ty][tx];
      }
      return null;
    },

    _isBorderTile: function (tx, ty) {
      const grid = this.tileMap || (this.level && this.level.map);
      if (!grid || grid.length === 0) return true;
      const rows = grid.length;
      const cols = grid[0].length;
      return tx <= 0 || ty <= 0 || tx >= cols - 1 || ty >= rows - 1;
    },

    _setTile: function (tx, ty, newChar) {
      if (!this.tileMap || this._isBorderTile(tx, ty) || !newChar) return false;
      if (!this.tileMap[ty] || tx < 0 || tx >= this.tileMap[ty].length) return false;
      this.tileMap[ty][tx] = newChar;
      this.tileChanges[tx + ',' + ty] = newChar;
      if (this.minimapCanvas) {
        const mctx = this.minimapCanvas.getContext('2d');
        const tileDef = HistGame.Sprites.TILES[newChar];
        mctx.fillStyle = tileDef ? tileDef.minimapColor : '#2d4a26';
        mctx.fillRect(tx * 4, ty * 4, 4, 4);
      }
      return true;
    },

    _buildMinimapBase: function () {
      const grid = this.tileMap || (this.level && this.level.map);
      if (!grid || grid.length === 0) return;
      const rows = grid.length;
      const cols = grid[0].length;
      const scale = 4;
      const c = document.createElement('canvas');
      c.width = cols * scale;
      c.height = rows * scale;
      const mctx = c.getContext('2d');

      for (let y = 0; y < rows; y += 1) {
        const line = grid[y];
        for (let x = 0; x < cols; x += 1) {
          const ch = line[x];
          const tileDef = HistGame.Sprites.TILES[ch];
          mctx.fillStyle = tileDef ? tileDef.minimapColor : '#2d4a26';
          mctx.fillRect(x * scale, y * scale, scale, scale);
        }
      }
      this.minimapCanvas = c;
    },

    _bindKeyboard: function () {
      window.addEventListener('keydown', (e) => {
        if (!this.running) return;
        const code = e.code;

        if (code === 'Escape') {
          if (HistGame.UI.closeTopOverlay()) {
            e.preventDefault();
          }
          return;
        }

        if (HistGame.UI.isVoiceSettingsOpen && HistGame.UI.isVoiceSettingsOpen()) {
          return;
        }

        if (HistGame.UI.isSkinEditorOpen && HistGame.UI.isSkinEditorOpen()) {
          return;
        }

        if (HistGame.UI.isDialogueOpen()) {
          if (code === 'Space' || code === 'Enter' || code === 'KeyE') {
            e.preventDefault();
            HistGame.UI.advanceDialogue();
          } else if (code === 'KeyR') {
            e.preventDefault();
            HistGame.UI.toggleSpeakCurrentDialogue();
          } else if (code === 'KeyL') {
            e.preventDefault();
            HistGame.UI.toggleVoicePreference();
          }
          return;
        }

        if (code === 'KeyK') {
          if (!HistGame.UI.isVictoryOpen()) {
            e.preventDefault();
            if (HistGame.UI.isChronicleOpen()) {
              HistGame.UI.closeChronicle();
            } else {
              HistGame.UI.openChronicle();
            }
          }
          return;
        }

        if (code === 'KeyM') {
          if (!HistGame.Minigames.isOpen() && !HistGame.UI.isVictoryOpen() && !HistGame.UI.isChronicleOpen()) {
            e.preventDefault();
            if (HistGame.UI.isQuestsOpen()) {
              HistGame.UI.closeQuests();
            } else {
              HistGame.UI.openQuests();
            }
          }
          return;
        }

        if (code === 'KeyN') {
          e.preventDefault();
          HistGame.Audio.toggleMusic();
          HistGame.UI.syncAudioButtons();
          return;
        }

        if (code === 'KeyL') {
          e.preventDefault();
          HistGame.UI.toggleVoicePreference();
          return;
        }

        if (HistGame.UI.isAnyModalOpen()) {
          return;
        }

        if (code === 'Space' || code === 'Enter' || code === 'KeyE') {
          e.preventDefault();
          this.interact();
          return;
        }

        if (
          code === 'ArrowUp' || code === 'ArrowDown' || code === 'ArrowLeft' || code === 'ArrowRight' ||
          code === 'KeyW' || code === 'KeyS' || code === 'KeyA' || code === 'KeyD'
        ) {
          e.preventDefault();
          this.keys[code] = true;
          this.clickTarget = null;
        }
      });

      window.addEventListener('keyup', (e) => {
        this.keys[e.code] = false;
      });

      window.addEventListener('blur', () => {
        this.keys = {};
        this.touchDir = { up: false, down: false, left: false, right: false };
      });
    },

    _bindTouchControls: function () {
      const bindDirBtn = (id, dirKey) => {
        const btn = document.getElementById(id);
        if (!btn) return;
        const press = (e) => {
          e.preventDefault();
          this.touchDir[dirKey] = true;
          this.clickTarget = null;
          btn.classList.add('is-active');
        };
        const release = (e) => {
          if (e) e.preventDefault();
          this.touchDir[dirKey] = false;
          btn.classList.remove('is-active');
        };
        btn.addEventListener('pointerdown', press);
        btn.addEventListener('pointerup', release);
        btn.addEventListener('pointercancel', release);
        btn.addEventListener('pointerleave', release);
      };

      bindDirBtn('dpad-up', 'up');
      bindDirBtn('dpad-down', 'down');
      bindDirBtn('dpad-left', 'left');
      bindDirBtn('dpad-right', 'right');

      const actionBtn = document.getElementById('btn-action');
      if (actionBtn) {
        actionBtn.addEventListener('click', () => {
          if (!this.running) return;
          if (HistGame.UI.isDialogueOpen()) {
            HistGame.UI.advanceDialogue();
          } else if (!HistGame.UI.isAnyModalOpen()) {
            this.interact();
          }
        });
      }
    },

    _bindCanvasClick: function () {
      this.canvas.addEventListener('click', (e) => {
        if (!this.running || HistGame.UI.isAnyModalOpen()) return;

        const rect = this.canvas.getBoundingClientRect();
        const canvasAspect = this.canvas.width / this.canvas.height;
        const rectAspect = rect.width / rect.height;

        let renderW = rect.width;
        let renderH = rect.height;
        let offsetX = 0;
        let offsetY = 0;

        if (rectAspect > canvasAspect) {
          renderW = rect.height * canvasAspect;
          offsetX = (rect.width - renderW) / 2;
        } else {
          renderH = rect.width / canvasAspect;
          offsetY = (rect.height - renderH) / 2;
        }

        const relX = (e.clientX - rect.left - offsetX) / renderW;
        const relY = (e.clientY - rect.top - offsetY) / renderH;
        if (relX < 0 || relX > 1 || relY < 0 || relY > 1) return;

        const wx = this.camX + relX * this.canvas.width;
        const wy = this.camY + relY * this.canvas.height;

        // Sprawdź, czy kliknięto bezpośrednio na pobliski cel (NPC lub przedmiot)
        const target = this._findTargetAtWorld(wx, wy);
        if (target) {
          const distTiles = Math.hypot(target.wx - this.player.x, target.wy - this.player.y) / TILE_PX;
          if (distTiles <= 1.65) {
            this.clickTarget = null;
            this._triggerTarget(target);
            return;
          }
        }

        this.clickTarget = { wx: wx, wy: wy };
      });
    },

    _updateEffects: function (dt) {
      if (this.particles.length > 0) {
        for (let i = this.particles.length - 1; i >= 0; i -= 1) {
          const p = this.particles[i];
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vy += p.gravity * dt;
          p.life -= dt;
          if (p.life <= 0) {
            this.particles.splice(i, 1);
          }
        }
      }

      if (this.tileShakes.length > 0) {
        for (let i = this.tileShakes.length - 1; i >= 0; i -= 1) {
          this.tileShakes[i].timer -= dt;
          if (this.tileShakes[i].timer <= 0) {
            this.tileShakes.splice(i, 1);
          }
        }
      }

      if (this.heroAnim) {
        this.heroAnim.timer -= dt;
        if (this.heroAnim.timer <= 0) {
          this.heroAnim = null;
        }
      }

      if (this.heroBubble) {
        this.heroBubble.timer -= dt;
        if (this.heroBubble.timer <= 0 || HistGame.UI.isDialogueOpen()) {
          this.heroBubble = null;
        }
      }
    },

    _spawnParticles: function (wx, wy, spec) {
      if (!spec) return;
      const palettes = {
        wood: ['#8c582b', '#b57b42', '#5e381a', '#d7a968'],
        stone: ['#7a766f', '#9c978e', '#595651', '#bab4aa'],
        berries: ['#c93838', '#e35d5d', '#3f8739', '#2f6e2b'],
        flowers: ['#f2c94c', '#d94848', '#6ec1e4', '#fff7e0', '#64ad57'],
        smoke: ['#7f7b75', '#a6a19a', '#d1ccc4'],
        fire: ['#e85d1a', '#f6b93b', '#fff3b0'],
        water: ['#58a3d6', '#7bc4f2', '#d6f0ff'],
        sparkle: ['#f2c94c', '#fff3b0', '#e35d5d']
      };
      const colors = palettes[spec.kind] || palettes.wood;
      const count = spec.count || 8;
      const isUpward = spec.kind === 'smoke' || spec.kind === 'fire' || spec.kind === 'sparkle';

      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.6;
        const speed = isUpward ? 16 + Math.random() * 28 : 28 + Math.random() * 54;
        const life = 0.45 + Math.random() * 0.38;
        this.particles.push({
          x: wx + (Math.random() - 0.5) * 14,
          y: wy + (Math.random() - 0.5) * 12,
          vx: Math.cos(angle) * speed,
          vy: isUpward ? -24 - Math.random() * 30 : Math.sin(angle) * speed - 35,
          gravity: isUpward ? -20 : 185,
          size: 3 + Math.floor(Math.random() * 3),
          color: colors[i % colors.length],
          life: life,
          maxLife: life
        });
      }
    },

    _addTileShake: function (tx, ty) {
      this.tileShakes.push({ tx: tx, ty: ty, timer: 0.28, duration: 0.28 });
    },

    _update: function (dt) {
      this._updateEffects(dt);

      if (HistGame.UI.isAnyModalOpen()) {
        this.keys = {};
        this.player.moving = false;
        this.player.walkTimer = 0;
        return;
      }

      let dx = 0;
      let dy = 0;
      if (this.keys.ArrowLeft || this.keys.KeyA || this.touchDir.left) dx -= 1;
      if (this.keys.ArrowRight || this.keys.KeyD || this.touchDir.right) dx += 1;
      if (this.keys.ArrowUp || this.keys.KeyW || this.touchDir.up) dy -= 1;
      if (this.keys.ArrowDown || this.keys.KeyS || this.touchDir.down) dy += 1;

      if (dx === 0 && dy === 0 && this.clickTarget) {
        const diffX = this.clickTarget.wx - this.player.x;
        const diffY = this.clickTarget.wy - this.player.y;
        const dist = Math.hypot(diffX, diffY);
        if (dist > 8) {
          dx = diffX / dist;
          dy = diffY / dist;
        } else {
          this.clickTarget = null;
        }
      }

      if (dx !== 0 || dy !== 0) {
        const len = Math.hypot(dx, dy);
        dx /= len;
        dy /= len;

        if (Math.abs(dx) > Math.abs(dy)) {
          this.player.dir = dx < 0 ? 'left' : 'right';
        } else {
          this.player.dir = dy < 0 ? 'up' : 'down';
        }

        const stepX = dx * PLAYER_SPEED * dt;
        const stepY = dy * PLAYER_SPEED * dt;

        const movedX = this._tryMove(stepX, 0);
        const movedY = this._tryMove(0, stepY);

        if (!movedX && !movedY && this.clickTarget) {
          this.clickTarget = null;
        }

        this.player.moving = movedX || movedY;
        if (this.player.moving) {
          this.player.walkTimer += dt;
          HistGame.Audio.step();
        }
      } else {
        this.player.moving = false;
        this.player.walkTimer = 0;
      }

      this._updateCamera();
      this._checkZone(false);
      this._updateNearestTarget();
    },

    _tryMove: function (dx, dy) {
      if (dx === 0 && dy === 0) return false;
      const nx = this.player.x + dx;
      const ny = this.player.y + dy;

      if (!this._collidesAt(nx, ny)) {
        this.player.x = nx;
        this.player.y = ny;
        return true;
      }

      // Delikatne wygładzanie narożników przy przejściu przez bramy i mosty
      const nudge = 8;
      if (dx !== 0 && dy === 0) {
        if (!this._collidesAt(nx, ny - nudge)) {
          this.player.x = nx;
          this.player.y = ny - 2;
          return true;
        }
        if (!this._collidesAt(nx, ny + nudge)) {
          this.player.x = nx;
          this.player.y = ny + 2;
          return true;
        }
      } else if (dy !== 0 && dx === 0) {
        if (!this._collidesAt(nx - nudge, ny)) {
          this.player.x = nx - 2;
          this.player.y = ny;
          return true;
        }
        if (!this._collidesAt(nx + nudge, ny)) {
          this.player.x = nx + 2;
          this.player.y = ny;
          return true;
        }
      }
      return false;
    },

    _collidesAt: function (px, py) {
      const map = this.tileMap || (this.level && this.level.map);
      if (!map || map.length === 0) return true;
      const rows = map.length;
      const cols = map[0].length;

      // Hitbox stóp bohatera (24x18 px w obrębie kafelka 48x48)
      const left = px - 12;
      const right = px + 12;
      const top = py + 2;
      const bottom = py + 20;

      if (left < 0 || top < 0 || right >= cols * TILE_PX || bottom >= rows * TILE_PX) {
        return true;
      }

      const txMin = Math.floor(left / TILE_PX);
      const txMax = Math.floor(right / TILE_PX);
      const tyMin = Math.floor(top / TILE_PX);
      const tyMax = Math.floor(bottom / TILE_PX);

      for (let ty = tyMin; ty <= tyMax; ty += 1) {
        for (let tx = txMin; tx <= txMax; tx += 1) {
          const ch = map[ty][tx];
          if (HistGame.Sprites.isTileSolid(ch)) {
            return true;
          }
        }
      }

      // Kolizja z postaciami NPC (żeby nie wchodzić w ich tułów)
      const npcs = this.level.npcs || [];
      for (let i = 0; i < npcs.length; i += 1) {
        const npc = npcs[i];
        const nx = (npc.x + 0.5) * TILE_PX;
        const ny = (npc.y + 0.5) * TILE_PX;
        if (Math.abs(px - nx) < 26 && Math.abs(py - ny) < 22) {
          return true;
        }
      }

      return false;
    },

    _updateCamera: function () {
      const grid = this.tileMap || (this.level && this.level.map);
      if (!grid || grid.length === 0) return;
      const mapW = grid[0].length * TILE_PX;
      const mapH = grid.length * TILE_PX;

      this.camX = HistGame.clamp(
        Math.round(this.player.x - this.canvas.width / 2),
        0,
        Math.max(0, mapW - this.canvas.width)
      );
      this.camY = HistGame.clamp(
        Math.round(this.player.y - this.canvas.height / 2),
        0,
        Math.max(0, mapH - this.canvas.height)
      );
    },

    _checkZone: function (initial) {
      if (!this.level || !this.level.zones) return;
      const tx = Math.floor(this.player.x / TILE_PX);
      const ty = Math.floor(this.player.y / TILE_PX);

      const zone = this.level.zones.find(
        (z) => tx >= z.x1 && tx <= z.x2 && ty >= z.y1 && ty <= z.y2
      );
      if (zone && zone.id !== this.currentZoneId) {
        this.currentZoneId = zone.id;
        if (!initial) {
          HistGame.UI.showZoneBanner(zone.name);
        } else {
          HistGame.UI.showZoneBanner(zone.name);
        }
      }
    },

    _findTargetAtWorld: function (wx, wy) {
      if (!this.level) return null;
      const items = this.level.items || [];
      for (let i = 0; i < items.length; i += 1) {
        const item = items[i];
        if (!HistGame.QuestSystem.isItemVisibleOnMap(item)) continue;
        const ix = (item.x + 0.5) * TILE_PX;
        const iy = (item.y + 0.5) * TILE_PX;
        if (Math.hypot(wx - ix, wy - iy) <= 30) {
          return {
            type: 'item',
            data: item,
            wx: ix,
            wy: iy,
            actionLabel: 'Podnieś',
            promptText: '[E] Podnieś'
          };
        }
      }

      const npcs = this.level.npcs || [];
      for (let i = 0; i < npcs.length; i += 1) {
        const npc = npcs[i];
        const nx = (npc.x + 0.5) * TILE_PX;
        const ny = (npc.y + 0.5) * TILE_PX;
        if (Math.hypot(wx - nx, wy - ny) <= 32) {
          return {
            type: 'npc',
            data: npc,
            wx: nx,
            wy: ny,
            actionLabel: 'Rozmawiaj',
            promptText: '[E] Rozmawiaj'
          };
        }
      }

      if (HistGame.Interactions) {
        const tx = Math.floor(wx / TILE_PX);
        const ty = Math.floor(wy / TILE_PX);
        const ch = this._getTile(tx, ty);
        if (ch && HistGame.Interactions.isInteractableTile(ch)) {
          const isBorder = this._isBorderTile(tx, ty);
          const prompt = HistGame.Interactions.getTilePrompt(ch, isBorder);
          if (prompt) {
            return {
              type: 'tile',
              tx: tx,
              ty: ty,
              ch: ch,
              isBorder: isBorder,
              wx: (tx + 0.5) * TILE_PX,
              wy: (ty + 0.5) * TILE_PX,
              actionLabel: prompt.actionLabel,
              promptText: prompt.promptText
            };
          }
        }
      }

      return null;
    },

    _updateNearestTarget: function () {
      if (!this.level) {
        this.nearestTarget = null;
        return;
      }

      let best = null;
      let bestDist = 1.45 * TILE_PX;

      (this.level.items || []).forEach((item) => {
        if (!HistGame.QuestSystem.isItemVisibleOnMap(item)) return;
        const ix = (item.x + 0.5) * TILE_PX;
        const iy = (item.y + 0.5) * TILE_PX;
        const d = Math.hypot(ix - this.player.x, iy - this.player.y);
        if (d < bestDist) {
          bestDist = d;
          best = {
            type: 'item',
            data: item,
            wx: ix,
            wy: iy,
            actionLabel: 'Podnieś',
            promptText: '[E] Podnieś'
          };
        }
      });

      (this.level.npcs || []).forEach((npc) => {
        const nx = (npc.x + 0.5) * TILE_PX;
        const ny = (npc.y + 0.5) * TILE_PX;
        const d = Math.hypot(nx - this.player.x, ny - this.player.y);
        if (d < bestDist) {
          bestDist = d;
          best = {
            type: 'npc',
            data: npc,
            wx: nx,
            wy: ny,
            actionLabel: 'Rozmawiaj',
            promptText: '[E] Rozmawiaj'
          };
        }
      });

      if (!best && HistGame.Interactions) {
        const feetX = this.player.x;
        const feetY = this.player.y + 11;
        const lookOff = {
          left: [-0.78 * TILE_PX, 0],
          right: [0.78 * TILE_PX, 0],
          up: [0, -0.78 * TILE_PX],
          down: [0, 0.78 * TILE_PX]
        }[this.player.dir] || [0, 0.78 * TILE_PX];

        const candidates = [
          [Math.floor((feetX + lookOff[0]) / TILE_PX), Math.floor((feetY + lookOff[1]) / TILE_PX)],
          [Math.floor(feetX / TILE_PX), Math.floor(feetY / TILE_PX)]
        ];

        for (let i = 0; i < candidates.length; i += 1) {
          const tx = candidates[i][0];
          const ty = candidates[i][1];
          const ch = this._getTile(tx, ty);
          if (ch && HistGame.Interactions.isInteractableTile(ch)) {
            const isBorder = this._isBorderTile(tx, ty);
            const prompt = HistGame.Interactions.getTilePrompt(ch, isBorder);
            if (prompt) {
              best = {
                type: 'tile',
                tx: tx,
                ty: ty,
                ch: ch,
                isBorder: isBorder,
                wx: (tx + 0.5) * TILE_PX,
                wy: (ty + 0.5) * TILE_PX,
                actionLabel: prompt.actionLabel,
                promptText: prompt.promptText
              };
              break;
            }
          }
        }
      }

      this.nearestTarget = best;
      if (best) {
        HistGame.UI.updateActionButton(best.actionLabel, true);
      } else {
        HistGame.UI.updateActionButton('Działaj', false);
      }
    },

    interact: function () {
      if (!this.nearestTarget) return;
      this._triggerTarget(this.nearestTarget);
    },

    _triggerTarget: function (target) {
      if (!target || !this.level) return;

      if (target.type === 'item') {
        const res = HistGame.QuestSystem.collectItem(target.data);
        if (res.ok) {
          HistGame.Audio.pickup();
          HistGame.UI.showToast('Znaleziono: ' + res.itemName, 'success');
          if (res.questReadyTitle) {
            HistGame.UI.showToast('Zadanie "' + res.questReadyTitle + '" gotowe do oddania!', 'success');
          }
          if (res.unlockedChronicleCount > 0) {
            HistGame.Audio.chronicle();
          }
          HistGame.UI.updateHud(this.level);
          this.saveSnapshot();
        }
        return;
      }

      if (target.type === 'npc') {
        const npc = target.data;
        const qs = HistGame.QuestSystem;
        qs.handleNpcInteraction(npc, {
          showDialogue: (speaker, pages, onDone) => {
            HistGame.UI.showDialogue(speaker, pages, onDone);
          },
          startMinigame: (minigameId, onPass) => {
            const mgDef = (this.level.minigames || {})[minigameId];
            if (!mgDef) {
              onPass();
              return;
            }
            HistGame.Minigames.open(mgDef, {
              onPass: onPass,
              onMistake: () => {
                qs.recordMistake();
                this.saveSnapshot();
              },
              onClose: () => {
                this.saveSnapshot();
              }
            });
          },
          onQuestComplete: (quest) => {
            HistGame.Audio.questComplete();
            HistGame.UI.showToast('Ukończono misję: ' + quest.title + '!', 'success');
          },
          onChronicleUnlock: (added) => {
            HistGame.Audio.chronicle();
            HistGame.UI.showToast(
              added === 1 ? 'Nowy wpis w Kronice wiedzy!' : 'Nowe wpisy w Kronice: +' + added,
              'success'
            );
          },
          onToast: (msg, kind) => {
            HistGame.UI.showToast(msg, kind);
          },
          onStateChange: () => {
            HistGame.UI.updateHud(this.level);
            this.saveSnapshot();
          },
          onLevelComplete: () => {
            HistGame.UI.showVictory(this.level);
          }
        });
        return;
      }

      if (target.type === 'tile' && HistGame.Interactions) {
        const ch = this._getTile(target.tx, target.ty);
        if (!ch || !HistGame.Interactions.isInteractableTile(ch)) return;

        const isBorder = this._isBorderTile(target.tx, target.ty);
        const res = HistGame.Interactions.trigger(ch, {
          tx: target.tx,
          ty: target.ty,
          isBorder: isBorder,
          zoneId: this.currentZoneId,
          levelId: this.level.id
        });
        if (!res) return;

        const dx = target.wx - this.player.x;
        const dy = target.wy - (this.player.y + 11);
        if (Math.hypot(dx, dy) >= 10) {
          if (Math.abs(dx) > Math.abs(dy)) {
            this.player.dir = dx < 0 ? 'left' : 'right';
          } else {
            this.player.dir = dy < 0 ? 'up' : 'down';
          }
        }

        if (res.newTile && !isBorder) {
          this._setTile(target.tx, target.ty, res.newTile);
          this.saveSnapshot();
        }

        if (res.sfx === 'chop' && HistGame.Audio.chop) HistGame.Audio.chop();
        else if (res.sfx === 'ouch' && HistGame.Audio.ouch) HistGame.Audio.ouch();
        else if (res.sfx === 'rustle' && HistGame.Audio.rustle) HistGame.Audio.rustle();
        else if (res.sfx === 'splash' && HistGame.Audio.splash) HistGame.Audio.splash();
        else if (res.sfx === 'knock' && HistGame.Audio.knock) HistGame.Audio.knock();
        else if (res.sfx === 'fire_on' && HistGame.Audio.fire) HistGame.Audio.fire(true);
        else if (res.sfx === 'fire_off' && HistGame.Audio.fire) HistGame.Audio.fire(false);

        if (res.particles) {
          this._spawnParticles(target.wx, target.wy, res.particles);
        }
        if (res.tileShake) {
          this._addTileShake(target.tx, target.ty);
        }
        if (res.heroAnim) {
          this.heroAnim = { kind: res.heroAnim, timer: 0.24, duration: 0.24, dir: this.player.dir };
        }

        if (res.bubble) {
          const resolved = HistGame.resolvePlainText
            ? HistGame.resolvePlainText(res.bubble)
            : res.bubble;
          this.heroBubble = { text: resolved, timer: 2.9, duration: 2.9 };
          if (
            res.speak &&
            HistGame.Speech &&
            HistGame.Speech.isSupported() &&
            HistGame.Speech.isEnabled() &&
            !HistGame.Audio.isMuted()
          ) {
            const heroSpriteId = HistGame.Storage.getHeroGender() === 'girl' ? 'hero_girl' : 'hero_boy';
            HistGame.Speech.speak(resolved, { name: 'Ty', sprite: heroSpriteId });
          }
        }

        this._updateNearestTarget();
      }
    },

    _render: function () {
      const map = this.tileMap || (this.level && this.level.map);
      if (!map || map.length === 0) return;
      const ctx = this.ctx;
      const rows = map.length;
      const cols = map[0].length;
      const animFrame = Math.floor(this.elapsed * 2) % 2;

      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      // 1. Kafelki mapy (tylko widoczny obszar kamery)
      const startCol = Math.max(0, Math.floor(this.camX / TILE_PX));
      const endCol = Math.min(cols - 1, Math.ceil((this.camX + this.canvas.width) / TILE_PX));
      const startRow = Math.max(0, Math.floor(this.camY / TILE_PX));
      const endRow = Math.min(rows - 1, Math.ceil((this.camY + this.canvas.height) / TILE_PX));

      for (let ty = startRow; ty <= endRow; ty += 1) {
        const line = map[ty];
        for (let tx = startCol; tx <= endCol; tx += 1) {
          const ch = line[tx];
          const variant = (tx * 7 + ty * 13) % 4;
          const tileCanvas = HistGame.Sprites.getTileCanvas(ch, animFrame, variant);
          let shakeX = 0;
          if (this.tileShakes.length > 0) {
            for (let s = 0; s < this.tileShakes.length; s += 1) {
              const sk = this.tileShakes[s];
              if (sk.tx === tx && sk.ty === ty) {
                shakeX = Math.round(Math.sin(sk.timer * 55) * 2.5);
                break;
              }
            }
          }
          ctx.drawImage(
            tileCanvas,
            Math.round(tx * TILE_PX - this.camX + shakeX),
            Math.round(ty * TILE_PX - this.camY),
            TILE_PX,
            TILE_PX
          );
        }
      }

      // 2. Przedmioty na mapie
      (this.level.items || []).forEach((item) => {
        if (!HistGame.QuestSystem.isItemVisibleOnMap(item)) return;
        const sx = Math.round(item.x * TILE_PX - this.camX);
        const sy = Math.round(item.y * TILE_PX - this.camY);
        const bob = Math.round(Math.sin(this.elapsed * 4 + item.x) * 3);

        // Poświata pod przedmiotem
        ctx.fillStyle = 'rgba(242, 201, 76, 0.35)';
        ctx.beginPath();
        ctx.ellipse(sx + 24, sy + 37, 13, 6, 0, 0, Math.PI * 2);
        ctx.fill();

        const iconCanvas = HistGame.Sprites.getItemCanvas(item.icon);
        ctx.drawImage(iconCanvas, sx + 9, sy + 6 + bob, 30, 30);

        // Złota iskierka
        if (Math.floor(this.elapsed * 3 + item.y) % 2 === 0) {
          ctx.fillStyle = '#fff5b8';
          ctx.fillRect(sx + 34, sy + 6 + bob, 4, 4);
        }
      });

      // 3. Postacie sortowane po osi Y
      const heroSpriteId = HistGame.Storage.getHeroGender() === 'girl' ? 'hero_girl' : 'hero_boy';
      const walkCycle = [0, 1, 0, 2];
      const heroFrame = this.player.moving
        ? walkCycle[Math.floor(this.player.walkTimer * 8) % 4]
        : 0;

      let heroOffX = 0;
      let heroOffY = 0;
      if (this.heroAnim) {
        const p = Math.sin((this.heroAnim.timer / this.heroAnim.duration) * Math.PI);
        if (this.heroAnim.kind === 'hop') {
          heroOffY = -Math.round(p * 6);
        } else if (this.heroAnim.kind === 'kick' || this.heroAnim.kind === 'chop') {
          const amt = Math.round(p * 5);
          if (this.heroAnim.dir === 'left') heroOffX = -amt;
          else if (this.heroAnim.dir === 'right') heroOffX = amt;
          else if (this.heroAnim.dir === 'up') heroOffY = -amt;
          else heroOffY = amt;
        }
      }

      const actors = [
        {
          kind: 'hero',
          sortY: this.player.y,
          wx: this.player.x + heroOffX,
          wy: this.player.y + heroOffY,
          sprite: heroSpriteId,
          dir: this.player.dir,
          frame: heroFrame,
          name: 'Ty'
        }
      ];

      (this.level.npcs || []).forEach((npc) => {
        actors.push({
          kind: 'npc',
          sortY: (npc.y + 0.5) * TILE_PX,
          wx: (npc.x + 0.5) * TILE_PX,
          wy: (npc.y + 0.5) * TILE_PX,
          sprite: npc.sprite || 'wedrowiec',
          dir: npc.dir || 'down',
          frame: 0,
          name: npc.name,
          id: npc.id
        });
      });

      actors.sort((a, b) => a.sortY - b.sortY);

      actors.forEach((actor) => {
        const dx = Math.round(actor.wx - this.camX - TILE_PX / 2);
        const dy = Math.round(actor.wy - this.camY - TILE_PX / 2);

        // Cień pod postacią
        ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
        ctx.beginPath();
        ctx.ellipse(dx + 24, dy + 42, 13, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        const spriteCanvas = HistGame.Sprites.getCharacterCanvas(actor.sprite, actor.dir, actor.frame);
        ctx.drawImage(spriteCanvas, dx, dy, TILE_PX, TILE_PX);

        if (actor.kind === 'npc') {
          // Podpis postaci
          ctx.font = 'bold 12px Nunito, sans-serif';
          const label = actor.name;
          const tw = ctx.measureText(label).width;
          const bx = Math.round(dx + 24 - tw / 2 - 5);
          const by = dy + 46;
          ctx.fillStyle = 'rgba(28, 18, 10, 0.78)';
          ctx.fillRect(bx, by, Math.round(tw + 10), 16);
          ctx.fillStyle = '#faf1dc';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(label, dx + 24, by + 8);

          // Znacznik misji (! lub ?)
          const indicator = HistGame.QuestSystem.getNpcIndicator(actor.id);
          if (indicator) {
            const floatY = Math.round(Math.sin(this.elapsed * 4.5 + actor.wx) * 3);
            const markX = dx + 24;
            const markY = dy - 14 + floatY;
            const symbol = indicator === 'available' ? '!' : '?';
            const bgColor = indicator === 'inprogress' ? '#b8b0a0' : '#f2c94c';
            const fgColor = '#23170d';

            ctx.fillStyle = '#23170d';
            ctx.fillRect(markX - 10, markY - 10, 20, 20);
            ctx.fillStyle = bgColor;
            ctx.fillRect(markX - 8, markY - 8, 16, 16);
            ctx.fillStyle = fgColor;
            ctx.font = 'bold 14px Pixelify Sans, monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(symbol, markX, markY + 1);
          }
        }
      });

      // 3b. Cząsteczki efektów (wióry, odłamki, płatki, krople, iskry)
      if (this.particles.length > 0) {
        for (let i = 0; i < this.particles.length; i += 1) {
          const p = this.particles[i];
          ctx.save();
          ctx.globalAlpha = HistGame.clamp(p.life / p.maxLife, 0, 1);
          ctx.fillStyle = p.color;
          ctx.fillRect(Math.round(p.x - this.camX), Math.round(p.y - this.camY), p.size, p.size);
          ctx.restore();
        }
      }

      // 4. Dymek podpowiedzi interakcji nad najbliższym celem
      if (this.nearestTarget) {
        const t = this.nearestTarget;
        const promptText = t.promptText || (t.type === 'item' ? '[E] Podnieś' : '[E] Rozmawiaj');
        const px = Math.round(t.wx - this.camX);
        const py = Math.round(t.wy - this.camY - (t.type === 'tile' ? 36 : 46));
        ctx.font = 'bold 12px Nunito, sans-serif';
        const w = Math.round(ctx.measureText(promptText).width + 14);
        const rx = HistGame.clamp(px - Math.round(w / 2), 6, this.canvas.width - w - 6);
        const ry = Math.max(8, py);

        ctx.fillStyle = '#23170d';
        ctx.fillRect(rx - 2, ry - 2, w + 4, 24);
        ctx.fillStyle = t.type === 'tile' ? '#efe7d1' : '#fff2c2';
        ctx.fillRect(rx, ry, w, 20);
        ctx.fillStyle = '#23170d';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(promptText, rx + w / 2, ry + 10);
      }

      // 4b. Komiksowy dymek reakcji nad bohaterem
      if (this.heroBubble && !HistGame.UI.isAnyModalOpen()) {
        this._renderHeroBubble(ctx);
      }

      // 5. Kompaktowa minimapa w prawym górnym rogu
      this._renderMinimap(ctx);
    },

    _renderHeroBubble: function (ctx) {
      const bubble = this.heroBubble;
      if (!bubble || !bubble.text) return;

      ctx.save();
      ctx.globalAlpha = HistGame.clamp(bubble.timer / 0.35, 0, 1);
      ctx.font = 'bold 12px Nunito, sans-serif';

      const maxLineW = 240;
      const words = String(bubble.text).split(/\s+/);
      const lines = [];
      let cur = '';
      for (let i = 0; i < words.length; i += 1) {
        const next = cur ? cur + ' ' + words[i] : words[i];
        if (ctx.measureText(next).width > maxLineW && cur) {
          lines.push(cur);
          cur = words[i];
          if (lines.length >= 4) break;
        } else {
          cur = next;
        }
      }
      if (cur && lines.length < 4) {
        lines.push(cur);
      }

      let maxW = 0;
      for (let i = 0; i < lines.length; i += 1) {
        maxW = Math.max(maxW, ctx.measureText(lines[i]).width);
      }

      const padX = 10;
      const padY = 6;
      const lineH = 15;
      const boxW = Math.round(maxW + padX * 2);
      const boxH = Math.round(lines.length * lineH + padY * 2);

      const heroScreenX = Math.round(this.player.x - this.camX);
      const heroScreenY = Math.round(this.player.y - this.camY);

      const bx = HistGame.clamp(heroScreenX - Math.round(boxW / 2), 8, this.canvas.width - boxW - 8);
      const by = HistGame.clamp(heroScreenY - boxH - 34, 8, this.canvas.height - boxH - 18);
      const tailX = HistGame.clamp(heroScreenX, bx + 10, bx + boxW - 10);

      // Obrys i tło dymka
      ctx.fillStyle = '#23170d';
      ctx.fillRect(bx - 2, by - 2, boxW + 4, boxH + 4);
      ctx.fillStyle = '#fff9e8';
      ctx.fillRect(bx, by, boxW, boxH);

      // Ogonek wskazujący na bohatera
      ctx.fillStyle = '#23170d';
      ctx.beginPath();
      ctx.moveTo(tailX - 6, by + boxH + 2);
      ctx.lineTo(tailX + 6, by + boxH + 2);
      ctx.lineTo(tailX, by + boxH + 9);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#fff9e8';
      ctx.beginPath();
      ctx.moveTo(tailX - 4, by + boxH);
      ctx.lineTo(tailX + 4, by + boxH);
      ctx.lineTo(tailX, by + boxH + 6);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#23170d';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let i = 0; i < lines.length; i += 1) {
        ctx.fillText(lines[i], bx + boxW / 2, by + padY + lineH * i + lineH / 2);
      }

      ctx.restore();
    },

    _renderMinimap: function (ctx) {
      if (!this.minimapCanvas) return;
      const mw = this.minimapCanvas.width;
      const mh = this.minimapCanvas.height;
      const mx = this.canvas.width - mw - 10;
      const my = 10;

      ctx.save();
      ctx.globalAlpha = 0.9;
      ctx.fillStyle = '#23170d';
      ctx.fillRect(mx - 3, my - 3, mw + 6, mh + 6);
      ctx.strokeStyle = '#d4a030';
      ctx.lineWidth = 2;
      ctx.strokeRect(mx - 2, my - 2, mw + 4, mh + 4);
      ctx.drawImage(this.minimapCanvas, mx, my);

      // Cele aktywnych misji (pulsujące złote punkty)
      const pulse = 0.65 + 0.35 * Math.sin(this.elapsed * 5);
      const targets = HistGame.QuestSystem.getTargetCoordsForMinimap();
      targets.forEach((t) => {
        ctx.fillStyle = 'rgba(242, 201, 76, ' + pulse + ')';
        ctx.fillRect(mx + t.x * 4 - 1, my + t.y * 4 - 1, 6, 6);
      });

      // Pozycja gracza (biały punkt z obwódką)
      const ptx = this.player.x / TILE_PX;
      const pty = this.player.y / TILE_PX;
      ctx.fillStyle = '#23170d';
      ctx.fillRect(mx + Math.round(ptx * 4) - 2, my + Math.round(pty * 4) - 2, 6, 6);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(mx + Math.round(ptx * 4) - 1, my + Math.round(pty * 4) - 1, 4, 4);
      ctx.restore();
    }
  };

  HistGame.Engine = Engine;
})();
