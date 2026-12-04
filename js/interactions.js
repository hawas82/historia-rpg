(function () {
  'use strict';

  const HistGame = window.HistGame;

  const quipCounters = Object.create(null);

  function pickRotating(key, options) {
    if (!options || options.length === 0) return '';
    const idx = quipCounters[key] || 0;
    quipCounters[key] = (idx + 1) % options.length;
    return options[idx];
  }

  const INTERACTABLE_TILES = new Set([
    'T', 't', 'O', 'H', 'h', 'A', 'F', 'f', 'S', 'X', 'D', '~', 'P'
  ]);

  function isInteractableTile(ch) {
    return INTERACTABLE_TILES.has(ch);
  }

  function getTilePrompt(ch, isBorder) {
    switch (ch) {
      case 'T':
        return isBorder
          ? { actionLabel: 'Sprawdź', promptText: '[E] Sprawdź dąb' }
          : { actionLabel: 'Zetnij', promptText: '[E] Zetnij drzewo' };
      case 't':
        return { actionLabel: 'Sprawdź', promptText: '[E] Sprawdź pień' };
      case 'O':
        return { actionLabel: 'Kopnij', promptText: '[E] Kopnij głaz' };
      case 'H':
        return { actionLabel: 'Zbierz', promptText: '[E] Zbierz jagody' };
      case 'h':
        return { actionLabel: 'Przeszukaj', promptText: '[E] Przeszukaj krzew' };
      case 'A':
        return { actionLabel: 'Zerwij', promptText: '[E] Zerwij kwiaty' };
      case 'F':
        return { actionLabel: 'Zgaś', promptText: '[E] Zgaś ognisko' };
      case 'f':
        return { actionLabel: 'Rozpal', promptText: '[E] Rozpal ognisko' };
      case 'S':
        return { actionLabel: 'Przeczytaj', promptText: '[E] Przeczytaj znak' };
      case 'X':
        return { actionLabel: 'Obejrzyj', promptText: '[E] Obejrzyj sztandar' };
      case 'D':
        return { actionLabel: 'Zapukaj', promptText: '[E] Zapukaj do drzwi' };
      case '~':
        return { actionLabel: 'Chlapnij', promptText: '[E] Chlapnij wodą' };
      case 'P':
        return { actionLabel: 'Sprawdź', promptText: '[E] Sprawdź palisadę' };
      default:
        return null;
    }
  }

  function trigger(ch, ctx) {
    const info = ctx || {};
    const isBorder = Boolean(info.isBorder);

    switch (ch) {
      case 'T': {
        if (isBorder) {
          return {
            newTile: null,
            bubble: 'Ten wielki dąb wyznacza granicę puszczy — nie da się go ściąć!',
            sfx: 'chop',
            particles: { kind: 'wood', count: 6 },
            heroAnim: 'chop',
            tileShake: true,
            speak: true
          };
        }
        return {
          newTile: 't',
          bubble: pickRotating('T', [
            'Ciach! Drzewo ścięte — aż wióry poleciały!',
            'Łubudu! Mam teraz przejście i zapas drewna!',
            'Ale ze mnie {zręczny drwal|zręczna drwalka}! Został tylko pień.'
          ]),
          sfx: 'chop',
          particles: { kind: 'wood', count: 12 },
          heroAnim: 'chop',
          tileShake: false,
          speak: true
        };
      }

      case 't':
        return {
          newTile: null,
          bubble: pickRotating('t', [
            'Świeży pień po drzewie! Idealne siedzisko dla {zmęczonego kronikarza|zmęczonej kronikarki}.',
            'Można policzyć słoje — to drzewo pamięta czasy Piastów!'
          ]),
          sfx: 'knock',
          particles: { kind: 'wood', count: 5 },
          heroAnim: null,
          tileShake: true,
          speak: true
        };

      case 'O':
        return {
          newTile: null,
          bubble: pickRotating('O', [
            'Auć! Ale twardy głaz! Prawie {złamałem|złamałam} palec!',
            'Auć! Ten kamień nawet nie drgnął!',
            'Ałaa! Następnym razem obejdę go bokiem!'
          ]),
          sfx: 'ouch',
          particles: { kind: 'stone', count: 8 },
          heroAnim: 'kick',
          tileShake: true,
          speak: true
        };

      case 'H':
        return {
          newTile: 'h',
          bubble: pickRotating('H', [
            'Mniam! Pyszne leśne jagody — od razu mam więcej siły!',
            'Słodkie jagody z piastowskiego boru! Pycha!'
          ]),
          sfx: 'rustle',
          particles: { kind: 'berries', count: 10 },
          heroAnim: 'hop',
          tileShake: true,
          speak: true
        };

      case 'h':
        return {
          newTile: null,
          bubble: pickRotating('h', [
            'Szeleści... ale wszystkie jagody już {zjadłem|zjadłam}!',
            'Same liście! Nowe owoce wyrosną dopiero latem.'
          ]),
          sfx: 'rustle',
          particles: { kind: 'berries', count: 4 },
          heroAnim: null,
          tileShake: true,
          speak: true
        };

      case 'A':
        return {
          newTile: '.',
          bubble: pickRotating('A', [
            'Piękny polny bukiet! Ale cudnie pachną!',
            'Kolorowe kwiatki zerwane — będą pasować do kroniki!'
          ]),
          sfx: 'rustle',
          particles: { kind: 'flowers', count: 10 },
          heroAnim: 'hop',
          tileShake: false,
          speak: true
        };

      case 'F':
        return {
          newTile: 'f',
          bubble: pickRotating('F', [
            'Psss! Ognisko zgaszone — bezpieczeństwo przede wszystkim!',
            'Zasypane! Został tylko popiół i węgle.'
          ]),
          sfx: 'fire_off',
          particles: { kind: 'smoke', count: 9 },
          heroAnim: null,
          tileShake: true,
          speak: true
        };

      case 'f':
        return {
          newTile: 'F',
          bubble: pickRotating('f', [
            'Krzeszę iskry... i znów wesoło trzaska ogień!',
            'Ciepło bije od płomieni — od razu przytulniej!'
          ]),
          sfx: 'fire_on',
          particles: { kind: 'fire', count: 10 },
          heroAnim: 'hop',
          tileShake: true,
          speak: true
        };

      case 'S': {
        let signText = 'Drogowskaz wskazuje pobliskie trakty i osady.';
        if (info.levelId === 'level-01-chrzest-polski') {
          if (typeof info.ty === 'number' && info.ty <= 10) {
            signText = 'Drogowskaz: Zachód — Gród Gniezno, Wschód — Plac Katedralny, Południe — Trakt i Jezioro.';
          } else {
            signText = 'Drogowskaz: Północ — Gniezno, Zachód — Wyspa Chrzcielna, Wschód — Puszcza.';
          }
        }
        return {
          newTile: null,
          bubble: signText,
          sfx: 'knock',
          particles: { kind: 'wood', count: 4 },
          heroAnim: null,
          tileShake: true,
          speak: true
        };
      }

      case 'X':
        return {
          newTile: null,
          bubble: pickRotating('X', [
            'Dumnie powiewa sztandar Piastów!',
            'Złote zdobienia lśnią w słońcu jak za dawnych królów!'
          ]),
          sfx: 'rustle',
          particles: { kind: 'sparkle', count: 8 },
          heroAnim: null,
          tileShake: true,
          speak: true
        };

      case 'D': {
        const doorText = info.zoneId === 'katedra'
          ? 'Puk, puk! Wielkie dębowe wrota katedry są zamknięte przed nabożeństwem.'
          : 'Puk, puk! Nikogo nie ma w chacie — wszyscy wyszli na dziedziniec.';
        return {
          newTile: null,
          bubble: doorText,
          sfx: 'knock',
          particles: { kind: 'wood', count: 4 },
          heroAnim: 'chop',
          tileShake: true,
          speak: true
        };
      }

      case '~':
        return {
          newTile: null,
          bubble: pickRotating('~', [
            'Chlap! Ale zimna woda w jeziorze!',
            'Plusk! Kręgi rozchodzą się po tafli jeziora.'
          ]),
          sfx: 'splash',
          particles: { kind: 'water', count: 10 },
          heroAnim: 'hop',
          tileShake: false,
          speak: true
        };

      case 'P':
        return {
          newTile: null,
          bubble: pickRotating('P', [
            'Solidne dębowe bale! Nikt nieproszony tędy nie przejdzie.',
            'Mocna palisada strzeże grodu z każdej strony!'
          ]),
          sfx: 'knock',
          particles: { kind: 'wood', count: 5 },
          heroAnim: null,
          tileShake: true,
          speak: true
        };

      default:
        return null;
    }
  }

  HistGame.Interactions = {
    isInteractableTile: isInteractableTile,
    getTilePrompt: getTilePrompt,
    trigger: trigger
  };
})();
