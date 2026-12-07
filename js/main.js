(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const HistGame = window.HistGame;

    HistGame.Storage.load();
    if (HistGame.Sprites && HistGame.Sprites.applyHeroSkinsFromStorage) {
      HistGame.Sprites.applyHeroSkinsFromStorage();
    }
    HistGame.Audio.init();
    if (HistGame.Speech) HistGame.Speech.init();

    if (HistGame.Arcade && typeof HistGame.Arcade.init === 'function') {
      HistGame.Arcade.init({
        onExitToMenu: function () {
          HistGame.UI.showScreen('menu');
        }
      });
    }

    HistGame.UI.init({
      onStartLevel: function (levelId, forceFresh) {
        const lvl = HistGame.getLevel(levelId);
        if (!lvl) return;
        HistGame.Engine.startLevel(lvl, Boolean(forceFresh));
      },
      onStartArcade: function (levelId) {
        const lvl = HistGame.getLevel(levelId);
        if (!lvl) return;
        HistGame.Engine.stop();
        if (HistGame.Arcade) HistGame.Arcade.open(lvl);
      },
      onExitToMenu: function () {
        HistGame.Engine.stop();
        HistGame.UI.showScreen('menu');
      }
    });

    HistGame.UI.showScreen('menu');
  });
})();
