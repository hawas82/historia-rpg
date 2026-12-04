(function () {
  'use strict';

  const HistGame = (window.HistGame = window.HistGame || {});

  HistGame.levels = HistGame.levels || [];

  HistGame.registerLevel = function (def) {
    if (!def || !def.id) {
      throw new Error('Poziom musi posiadać unikalne pole id.');
    }
    const existingIndex = HistGame.levels.findIndex((lvl) => lvl.id === def.id);
    if (existingIndex >= 0) {
      HistGame.levels[existingIndex] = def;
    } else {
      HistGame.levels.push(def);
    }
    HistGame.levels.sort((a, b) => (a.order || 0) - (b.order || 0));
    return def;
  };

  HistGame.getLevel = function (id) {
    return HistGame.levels.find((lvl) => lvl.id === id) || null;
  };

  HistGame.clamp = function (value, min, max) {
    return Math.max(min, Math.min(max, value));
  };

  HistGame.escapeHtml = function (str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  HistGame.resolvePlainText = function (str) {
    const isGirl = HistGame.Storage && HistGame.Storage.getHeroGender() === 'girl';
    const resolved = String(str == null ? '' : str).replace(
      /\{([^{}|]+)\|([^{}|]+)\}/g,
      (_, male, female) => (isGirl ? female : male)
    );
    return resolved.replace(/\*\*(.+?)\*\*/g, '$1');
  };

  HistGame.formatRichText = function (str) {
    const isGirl = HistGame.Storage && HistGame.Storage.getHeroGender() === 'girl';
    const resolved = String(str == null ? '' : str).replace(
      /\{([^{}|]+)\|([^{}|]+)\}/g,
      (_, male, female) => (isGirl ? female : male)
    );
    const escaped = HistGame.escapeHtml(resolved);
    return escaped.replace(/\*\*(.+?)\*\*/g, '<strong class="kw">$1</strong>');
  };
})();
