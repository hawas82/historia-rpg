(function () {
  'use strict';

  const HistGame = window.HistGame;

  const QuestSystem = {
    level: null,
    questStates: {},
    stepDone: {},
    inventory: [],
    collectedItemIds: [],
    unlockedChronicleIds: [],
    unreadChronicleCount: 0,
    mistakes: 0,

    init: function (level, savedSnapshot) {
      this.level = level;
      this.questStates = {};
      this.stepDone = {};
      this.inventory = [];
      this.collectedItemIds = [];
      this.unlockedChronicleIds = [];
      this.unreadChronicleCount = 0;
      this.mistakes = 0;

      if (savedSnapshot && typeof savedSnapshot === 'object') {
        this.questStates = Object.assign({}, savedSnapshot.questStates || {});
        this.stepDone = Object.assign({}, savedSnapshot.stepDone || {});
        this.inventory = Array.isArray(savedSnapshot.inventory) ? savedSnapshot.inventory.slice() : [];
        this.collectedItemIds = Array.isArray(savedSnapshot.collectedItemIds) ? savedSnapshot.collectedItemIds.slice() : [];
        this.unlockedChronicleIds = Array.isArray(savedSnapshot.unlockedChronicleIds)
          ? savedSnapshot.unlockedChronicleIds.slice()
          : [];
        this.unreadChronicleCount = Number(savedSnapshot.unreadChronicleCount) || 0;
        this.mistakes = Number(savedSnapshot.mistakes) || 0;
      }

      // Upewnij się, że każda misja ma zainicjalizowany stan
      (level.quests || []).forEach((q) => {
        if (!this.questStates[q.id]) {
          this.questStates[q.id] = q.prerequisites && q.prerequisites.length > 0 ? 'locked' : 'available';
        }
        (q.steps || []).forEach((step) => {
          if (typeof this.stepDone[step.id] !== 'boolean') {
            this.stepDone[step.id] = false;
          }
        });
      });

      this._refreshAvailability();
    },

    getSnapshot: function () {
      return {
        questStates: Object.assign({}, this.questStates),
        stepDone: Object.assign({}, this.stepDone),
        inventory: this.inventory.slice(),
        collectedItemIds: this.collectedItemIds.slice(),
        unlockedChronicleIds: this.unlockedChronicleIds.slice(),
        unreadChronicleCount: this.unreadChronicleCount,
        mistakes: this.mistakes
      };
    },

    getQuestState: function (qId) {
      return this.questStates[qId] || 'locked';
    },

    isStepDone: function (stepId) {
      return Boolean(this.stepDone[stepId]);
    },

    getCompletedCount: function () {
      if (!this.level) return 0;
      return (this.level.quests || []).filter((q) => this.questStates[q.id] === 'completed').length;
    },

    getTotalQuestCount: function () {
      return this.level ? (this.level.quests || []).length : 0;
    },

    _refreshAvailability: function () {
      if (!this.level) return;
      (this.level.quests || []).forEach((q) => {
        if (this.questStates[q.id] === 'locked') {
          const reqs = q.prerequisites || [];
          const allMet = reqs.every((reqId) => this.questStates[reqId] === 'completed');
          if (allMet) {
            this.questStates[q.id] = 'available';
          }
        }
      });
    },

    _evaluateQuestProgress: function (quest) {
      if (!quest) return;
      if (this.questStates[quest.id] !== 'active') return;
      const steps = quest.steps || [];
      const allDone = steps.every((s) => Boolean(this.stepDone[s.id]));
      if (allDone) {
        this.questStates[quest.id] = 'ready_to_turn_in';
      }
    },

    getActiveQuestSummary: function () {
      if (!this.level) return '';
      const quests = this.level.quests || [];

      const ready = quests.find((q) => this.questStates[q.id] === 'ready_to_turn_in');
      if (ready) {
        const npc = this._findNpc(ready.giverNpcId);
        return ready.title + ' — wróć do: ' + (npc ? npc.name : ready.giverNpcId);
      }

      const active = quests.find((q) => this.questStates[q.id] === 'active');
      if (active) {
        const nextStep = (active.steps || []).find((s) => !this.stepDone[s.id]);
        if (nextStep) {
          return active.title + ': ' + nextStep.description;
        }
        return active.title;
      }

      const available = quests.find((q) => this.questStates[q.id] === 'available');
      if (available) {
        const npc = this._findNpc(available.giverNpcId);
        return 'Nowa misja u: ' + (npc ? npc.name : available.giverNpcId);
      }

      return 'Wszystkie misje ukończone!';
    },

    getNpcIndicator: function (npcId) {
      if (!this.level) return null;
      const quests = this.level.quests || [];

      // 1. Oddanie misji ma najwyższy priorytet
      if (quests.some((q) => q.giverNpcId === npcId && this.questStates[q.id] === 'ready_to_turn_in')) {
        return 'turnin';
      }

      // 2. Nowa misja albo aktywny krok rozmowy z tą postacią
      const hasAvailable = quests.some((q) => q.giverNpcId === npcId && this.questStates[q.id] === 'available');
      const isTalkTarget = quests.some(
        (q) =>
          this.questStates[q.id] === 'active' &&
          (q.steps || []).some((s) => s.type === 'talk' && s.targetNpcId === npcId && !this.stepDone[s.id])
      );
      if (hasAvailable || isTalkTarget) {
        return 'available';
      }

      // 3. Misja w trakcie (npc czeka na wykonanie kroków)
      if (quests.some((q) => q.giverNpcId === npcId && this.questStates[q.id] === 'active')) {
        return 'inprogress';
      }

      return null;
    },

    getTargetCoordsForMinimap: function () {
      if (!this.level) return [];
      const coords = [];
      const quests = this.level.quests || [];

      // Zbieralne przedmioty do aktywnych misji
      (this.level.items || []).forEach((item) => {
        if (this.isItemVisibleOnMap(item)) {
          coords.push({ x: item.x, y: item.y, kind: 'item' });
        }
      });

      // NPC ze wskaźnikiem 'turnin' lub 'available'
      (this.level.npcs || []).forEach((npc) => {
        const ind = this.getNpcIndicator(npc.id);
        if (ind === 'turnin' || ind === 'available') {
          coords.push({ x: npc.x, y: npc.y, kind: ind });
        }
      });

      // Jeśli brak celów (rzadka sytuacja), wskaż pierwsze aktywne/available
      if (coords.length === 0) {
        const q = quests.find((item) => this.questStates[item.id] === 'active' || this.questStates[item.id] === 'available');
        if (q) {
          const npc = this._findNpc(q.giverNpcId);
          if (npc) coords.push({ x: npc.x, y: npc.y, kind: 'available' });
        }
      }

      return coords;
    },

    isItemVisibleOnMap: function (item) {
      if (!item) return false;
      if (this.collectedItemIds.includes(item.id)) return false;
      if (!item.requiredQuestId) return true;
      return this.questStates[item.requiredQuestId] === 'active';
    },

    collectItem: function (item) {
      if (!item || this.collectedItemIds.includes(item.id)) {
        return { ok: false };
      }

      this.collectedItemIds.push(item.id);
      this.inventory.push(item.id);

      let questReadyTitle = null;
      (this.level.quests || []).forEach((q) => {
        if (this.questStates[q.id] !== 'active') return;
        let touched = false;
        (q.steps || []).forEach((s) => {
          if (s.type === 'collect' && s.itemId === item.id && !this.stepDone[s.id]) {
            this.stepDone[s.id] = true;
            touched = true;
          }
        });
        if (touched) {
          this._evaluateQuestProgress(q);
          if (this.questStates[q.id] === 'ready_to_turn_in') {
            questReadyTitle = q.title;
          }
        }
      });

      const unlockedCount = item.unlocksChronicle ? this.unlockChronicle(item.unlocksChronicle) : 0;

      return {
        ok: true,
        itemName: item.name,
        questReadyTitle: questReadyTitle,
        unlockedChronicleCount: unlockedCount
      };
    },

    recordMistake: function () {
      this.mistakes += 1;
    },

    unlockChronicle: function (ids) {
      if (!ids) return 0;
      const list = Array.isArray(ids) ? ids : [ids];
      let added = 0;
      list.forEach((id) => {
        if (id && !this.unlockedChronicleIds.includes(id)) {
          this.unlockedChronicleIds.push(id);
          added += 1;
        }
      });
      if (added > 0) {
        this.unreadChronicleCount += added;
      }
      return added;
    },

    markChronicleRead: function () {
      this.unreadChronicleCount = 0;
    },

    computeStars: function () {
      if (this.mistakes <= 2) return 3;
      if (this.mistakes <= 6) return 2;
      return 1;
    },

    handleNpcInteraction: function (npc, callbacks) {
      if (!this.level || !npc) return;
      const quests = this.level.quests || [];
      const cb = callbacks || {};

      // 1. Aktywny krok rozmowy z tym NPC
      for (let i = 0; i < quests.length; i += 1) {
        const q = quests[i];
        if (this.questStates[q.id] !== 'active') continue;
        const talkStep = (q.steps || []).find(
          (s) => s.type === 'talk' && s.targetNpcId === npc.id && !this.stepDone[s.id]
        );
        if (talkStep) {
          cb.showDialogue(npc, talkStep.dialogue || ['Dziękuję za rozmowę!'], () => {
            this.stepDone[talkStep.id] = true;
            const added = talkStep.unlocksChronicle ? this.unlockChronicle(talkStep.unlocksChronicle) : 0;
            this._evaluateQuestProgress(q);
            if (added > 0 && cb.onChronicleUnlock) cb.onChronicleUnlock(added);
            if (this.questStates[q.id] === 'ready_to_turn_in' && cb.onToast) {
              const giver = this._findNpc(q.giverNpcId);
              cb.onToast('Zadanie gotowe! Wróć do: ' + (giver ? giver.name : q.giverNpcId), 'success');
            }
            if (cb.onStateChange) cb.onStateChange();
          });
          return;
        }
      }

      // 2. Misja gotowa do oddania u tego NPC
      const readyQuest = quests.find(
        (q) => q.giverNpcId === npc.id && this.questStates[q.id] === 'ready_to_turn_in'
      );
      if (readyQuest) {
        const launchTurnIn = () => {
          if (readyQuest.turnInMinigameId && cb.startMinigame) {
            cb.startMinigame(readyQuest.turnInMinigameId, () => {
              this._completeQuest(readyQuest, npc, cb);
            });
          } else {
            this._completeQuest(readyQuest, npc, cb);
          }
        };

        if (readyQuest.turnInDialogue && readyQuest.turnInDialogue.length > 0) {
          cb.showDialogue(npc, readyQuest.turnInDialogue, launchTurnIn);
        } else {
          launchTurnIn();
        }
        return;
      }

      // 3. Nowa misja do przyjęcia u tego NPC
      const availQuest = quests.find(
        (q) => q.giverNpcId === npc.id && this.questStates[q.id] === 'available'
      );
      if (availQuest) {
        const lines = availQuest.offerDialogue && availQuest.offerDialogue.length > 0
          ? availQuest.offerDialogue
          : ['Mam dla Ciebie ważną misję historyczną!'];

        cb.showDialogue(npc, lines, () => {
          this.questStates[availQuest.id] = 'active';
          const added = availQuest.acceptChronicle ? this.unlockChronicle(availQuest.acceptChronicle) : 0;
          if (added > 0 && cb.onChronicleUnlock) cb.onChronicleUnlock(added);

          // Jeżeli misja nie ma kroków pośrednich (np. finał), od razu staje się gotowa do oddania
          if (!availQuest.steps || availQuest.steps.length === 0) {
            this.questStates[availQuest.id] = 'ready_to_turn_in';
            if (cb.onStateChange) cb.onStateChange();

            if (availQuest.turnInMinigameId && cb.startMinigame) {
              cb.startMinigame(availQuest.turnInMinigameId, () => {
                this._completeQuest(availQuest, npc, cb);
              });
            } else {
              this._completeQuest(availQuest, npc, cb);
            }
            return;
          }

          if (cb.onToast) {
            cb.onToast('Nowa misja: ' + availQuest.title);
          }
          if (cb.onStateChange) cb.onStateChange();
        });
        return;
      }

      // 4. Przypomnienie aktywnej misji u jej zleceniodawcy
      const activeQuest = quests.find(
        (q) => q.giverNpcId === npc.id && this.questStates[q.id] === 'active'
      );
      if (activeQuest) {
        const remaining = (activeQuest.steps || [])
          .filter((s) => !this.stepDone[s.id])
          .map((s) => s.description);
        const reminderLines = activeQuest.reminderDialogue && activeQuest.reminderDialogue.length > 0
          ? activeQuest.reminderDialogue
          : ['Pamiętaj o zadaniu: **' + (remaining[0] || activeQuest.title) + '**.'];
        cb.showDialogue(npc, reminderLines, () => {
          if (cb.onStateChange) cb.onStateChange();
        });
        return;
      }

      // 5. Zablokowana misja (np. finał zanim ukończono poprzednie zadania)
      const lockedQuest = quests.find(
        (q) => q.giverNpcId === npc.id && this.questStates[q.id] === 'locked'
      );
      if (lockedQuest && lockedQuest.lockedDialogue && lockedQuest.lockedDialogue.length > 0) {
        cb.showDialogue(npc, lockedQuest.lockedDialogue, () => {
          if (cb.onStateChange) cb.onStateChange();
        });
        return;
      }

      // 6. Zwykła rozmowa / komentarz historyczny po ukończeniu lub u NPC pobocznego
      const completedQuest = quests.find(
        (q) => q.giverNpcId === npc.id && this.questStates[q.id] === 'completed'
      );
      if (completedQuest && completedQuest.afterDialogue && completedQuest.afterDialogue.length > 0) {
        cb.showDialogue(npc, completedQuest.afterDialogue);
        return;
      }

      const idle = npc.idleDialogue && npc.idleDialogue.length > 0
        ? npc.idleDialogue
        : ['Witaj, {młody kronikarzu|młoda kronikarko}! Powodzenia w odkrywaniu historii Polski.'];
      cb.showDialogue(npc, idle);
    },

    _completeQuest: function (quest, npc, cb) {
      this.questStates[quest.id] = 'completed';

      // Usuń z paska ekwipunku przedmioty zużyte w tej misji
      if (quest.consumeItems !== false && quest.steps) {
        const usedIds = quest.steps.filter((s) => s.type === 'collect').map((s) => s.itemId);
        this.inventory = this.inventory.filter((id) => !usedIds.includes(id));
      }

      const added = quest.rewardChronicle ? this.unlockChronicle(quest.rewardChronicle) : 0;
      this._refreshAvailability();

      if (cb.onQuestComplete) cb.onQuestComplete(quest);
      if (added > 0 && cb.onChronicleUnlock) cb.onChronicleUnlock(added);

      const finish = () => {
        if (cb.onStateChange) cb.onStateChange();
        if (quest.isFinal && cb.onLevelComplete) {
          cb.onLevelComplete();
        }
      };

      if (quest.completeDialogue && quest.completeDialogue.length > 0) {
        cb.showDialogue(npc, quest.completeDialogue, finish);
      } else {
        finish();
      }
    },

    _findNpc: function (npcId) {
      if (!this.level) return null;
      return (this.level.npcs || []).find((n) => n.id === npcId) || null;
    }
  };

  HistGame.QuestSystem = QuestSystem;
})();
