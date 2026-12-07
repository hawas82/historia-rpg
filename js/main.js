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

    HistGame.UI.init({
      onStartLevel: function (levelId, forceFresh) {
        const lvl = HistGame.getLevel(levelId);
        if (!lvl) return;
        HistGame.Engine.startLevel(lvl, Boolean(forceFresh));
      },
      onExitToMenu: function () {
        HistGame.Engine.stop();
        HistGame.UI.showScreen('menu');
      }
    });

    HistGame.UI.showScreen('menu');
  });
})();
