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
        } else if (info.levelId === 'level-02-demokracja-szlachecka') {
          if (typeof info.ty === 'number' && info.ty <= 10) {
            signText = 'Drogowskaz: Zachód — Zagroda Szlachecka, Wschód — Zamek Sejmowy w Piotrkowie, Południe — Sejmik i Obóz.';
          } else {
            signText = 'Drogowskaz: Północ — Zagroda i Zamek Sejmowy, Zachód — Plac Sejmiku Ziemskiego, Wschód — Obóz Pospolitego Ruszenia.';
          }
        } else if (info.levelId === 'level-03-w-folwarku-szlacheckim') {
          if (typeof info.ty === 'number' && info.ty <= 10) {
            signText = 'Drogowskaz: Zachód — Dwór Szlachecki i Lamus, Wschód — Port w Gdańsku, Południe — Pola Folwarku i Wisła.';
          } else {
            signText = 'Drogowskaz: Północ — Mostem do Portu w Gdańsku, Zachód — Pola, Stodoła i Młyn, Wschód — Przystań Szkut nad Wisłą.';
          }
        } else if (info.levelId === 'level-04-ostatni-jagiellonowie') {
          if (typeof info.ty === 'number' && info.ty <= 10) {
            signText = 'Drogowskaz: Zachód — Dwór Jagiellonów, Wschód — Rynek w Krakowie (Hołd Pruski), Południe — Orsza i Inflanty.';
          } else {
            signText = 'Drogowskaz: Północ — Kraków, Zachód — Pole Bitwy pod Orszą, Wschód — Wybrzeże Inflant i Port w Rydze.';
          }
        } else if (info.levelId === 'level-05-odrodzenie-w-polsce') {
          if (typeof info.ty === 'number' && info.ty <= 10) {
            signText = 'Drogowskaz: Zachód — Dziedziniec Wawelu i Kaplica Zygmuntowska, Wschód — Wieża Zygmuntowska, Południe — Drukarnia i Frombork.';
          } else {
            signText = 'Drogowskaz: Północ — Wawel, Zachód — Drukarnia Pisarzy Odrodzenia, Wschód — Obserwatorium Kopernika we Fromborku.';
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
        let doorText = info.zoneId === 'katedra'
          ? 'Puk, puk! Wielkie dębowe wrota katedry są zamknięte przed nabożeństwem.'
          : 'Puk, puk! Nikogo nie ma w chacie — wszyscy wyszli na dziedziniec.';

        if (info.levelId === 'level-02-demokracja-szlachecka') {
          if (info.zoneId === 'sejm_walny') {
            doorText = 'Puk, puk! Za drzwiami zamku trwają uroczyste obrady trzech stanów sejmujących.';
          } else if (info.zoneId === 'sejmik') {
            doorText = 'Puk, puk! W izbie sejmikowej szlachta spisuje właśnie instrukcje dla swoich posłów.';
          } else if (info.zoneId === 'oboz') {
            doorText = 'Puk, puk! W namiocie rycerskim złożono zbroje i szable pospolitego ruszenia.';
          } else {
            doorText = 'Puk, puk! Nad drzwiami dworku wisi herb Nałęcz — wszyscy wyszli na dziedziniec.';
          }
        } else if (info.levelId === 'level-03-w-folwarku-szlacheckim') {
          if (info.zoneId === 'port_gdansk') {
            doorText = 'Puk, puk! W gdańskim spichlerzu nad Motławą piętrzą się worki zboża ze spławu.';
          } else if (info.zoneId === 'szlak_wislany') {
            doorText = 'Puk, puk! W nadrzecznym spichlerzu ziarno czeka na załadunek na szkuty!';
          } else if (info.zoneId === 'folwark_pola') {
            if (typeof info.tx === 'number' && typeof info.ty === 'number') {
              if (info.tx <= 6 && info.ty <= 15) {
                doorText = 'Puk, puk! W stodole słychać stukot cepów przy młóceniu zboża.';
              } else if (info.tx >= 9 && info.ty <= 15) {
                doorText = 'Puk, puk! Małe okienka spichlerza wietrzą ziarno i chronią je przed zepsuciem.';
              } else if (info.tx <= 6 && info.ty >= 18) {
                doorText = 'Puk, puk! W młynie żarna mielą właśnie żyto i pszenicę na mąkę.';
              } else {
                doorText = 'Puk, puk! W jednoizbowej chacie chłopskiej nikogo teraz nie ma — wszyscy pracują w polu.';
              }
            }
          } else if (typeof info.tx === 'number' && info.tx <= 5) {
            doorText = 'Puk, puk! W lamusie przechowywane są dawne zbroje, dokumenty i nieużywane sprzęty.';
          } else {
            doorText = 'Puk, puk! Ganek i narożne alkierze dworu stoją otworem dla gości.';
          }
        } else if (info.levelId === 'level-04-ostatni-jagiellonowie') {
          if (info.zoneId === 'rynek_krakowski') {
            doorText = 'Puk, puk! W Sukiennicach na krakowskim rynku kupcy wystawiają towary z całej Europy.';
          } else if (info.zoneId === 'twierdza_orsza') {
            doorText = 'Puk, puk! W warowni zgromadzono zapasy prochu i artylerię na obronę granic.';
          } else if (info.zoneId === 'port_inflanty') {
            doorText = 'Puk, puk! W domu kupieckim w Rydze spisuje się właśnie towary płynące przez Bałtyk.';
          } else {
            doorText = 'Puk, puk! W komnatach dworu Jagiellonów obradują posłowie nad sprawami Mazowsza i Prus.';
          }
        } else if (info.levelId === 'level-05-odrodzenie-w-polsce') {
          if (info.zoneId === 'wieza_zygmuntowska') {
            doorText = 'Puk, puk! Na szczycie Wieży Zygmuntowskiej wisi pięć dzwonów, w tym potężny dzwon Zygmunt.';
          } else if (info.zoneId === 'drukarnia_pisarzy') {
            if (typeof info.ty === 'number' && info.ty >= 19) {
              doorText = 'Puk, puk! W składzie papieru leżą czyste arkusze gotowe do druku polskich książek.';
            } else {
              doorText = 'Puk, puk! W drukarni prasa właśnie odbija fraszki i polskie przekłady ksiąg!';
            }
          } else if (info.zoneId === 'obserwatorium_frombork') {
            doorText = 'Puk, puk! W katedrze we Fromborku spoczywają pisma i przyrządy astronomiczne Mikołaja Kopernika.';
          } else {
            doorText = 'Puk, puk! Złota kopuła kaplicy Zygmuntowskiej lśni nad wawelskimi krużgankami.';
          }
        }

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
