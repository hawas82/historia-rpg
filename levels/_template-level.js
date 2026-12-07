/**
 * SZABLON NOWEGO POZIOMU (LEKCJI Z PODRĘCZNIKA)
 *
 * Jak dodać nową lekcję:
 * 1. Skopiuj ten plik, np. jako `levels/level-02-kazimierz-wielki.js`.
 * 2. Zmień `id`, `order`, `title`, `era`, mapę, postacie, przedmioty, misje, mini-gry i Kronikę.
 * 3. Dodaj `<script src="levels/level-02-kazimierz-wielki.js"></script>` w `index.html` przed `js/main.js`.
 *
 * Dostępne znaki kafelków na mapie (wszystkie wiersze muszą mieć tę samą długość):
 *   '.' trawa (przejście)     ',' trakt/droga (przejście)   '=' bruk (przejście)
 *   'A' kwiaty (przejście)    'B' most (przejście)          'G' brama (przejście)
 *   '~' woda (blokada)        'T' drzewo (blokada)          'P' palisada (blokada)
 *   'W' ściana chaty (blok.)  'R' strzecha (blokada)        'K' dach katedry (blok.)
 *   'C' mur katedry (blok.)   'D' drzwi (blokada)           'F' ognisko (blokada)
 *   'S' drogowskaz (blokada)  'H' krzew (blokada)           'O' głaz (blokada)
 *   'X' sztandar (blokada)
 *
 * Dostępne wyglądy postaci (`sprite`):
 *   'mieszko', 'dobrawa', 'jordan', 'kronikarz', 'otton', 'chrobry', 'wedrowiec', 'rycerz'
 *
 * Dostępne ikony przedmiotów (`icon`):
 *   'cross', 'book', 'scroll', 'relic', 'coin', 'crown', 'sword', 'shield'
 *
 * Muzyka w tle (`music`) — każdy poziom może mieć własny motyw zgodny z epoką:
 *   1) Gotowy motyw epokowy (string):
 *      'piastowie'      — wczesne średniowiecze (Chrzest Polski, pierwsi Piastowie)
 *      'rozbicie'       — średniowieczna ballada (Rozbicie dzielnicowe)
 *      'kazimierz'      — dworski taniec 6/8 (Czasy Kazimierza Wielkiego)
 *      'grunwald'       — rycerski marsz (Jagiełło, Grunwald, XV w.)
 *      'zloty_wiek'     — renesans na Wawelu (Złoty Wiek, XVI w.)
 *      'rzeczypospolita' — uroczysty polonez 3/4 (XVII w.)
 *      'zabory'         — pieśń patriotyczna (XVIII–XIX w.)
 *      'niepodleglosc'  — marsz ku Niepodległej (XX w.)
 *   2) Nadpisanie gotowego motywu: { theme: 'kazimierz', title: 'Własny tytuł', bpm: 108 }
 *   3) Własna kompozycja nutowa: { title: 'Nazwa', bpm: 100, stepsPerBeat: 2, tracks: [{ instrument: 'flute', volume: 0.13, notes: [['D4', 2], ...] }] }
 *   4) Własny plik MP3/OGG: { title: 'Nazwa', src: 'audio/moj-utwor.mp3', volume: 0.35 }
 *   (Gdy pole `music` zostanie pominięte, silnik automatycznie dobierze inny motyw na podstawie `order`).
 *
 * Wyróżnianie pojęć i dat w dialogach oraz Kronice:
 *   Otocz ważne słowo dwiema gwiazdkami, np. **1364 r.** lub **Kazimierz Wielki**.
 */
(function () {
  'use strict';

  /* Odkomentuj poniższy blok w skopiowanym pliku poziomu:

  window.HistGame.registerLevel({
    id: 'level-02-szablon',
    order: 2,
    title: 'Poziom 2: Tytuł lekcji z książki',
    era: 'np. 1333 – 1370 r.',
    music: 'kazimierz',
    description: 'Krótki opis tego, czego uczeń nauczy się na tej planszy.',
    heroSpawn: { x: 3, y: 3 },
    introSpeakerId: 'przewodnik',
    introDialogue: [
      'Powitanie na nowym poziomie! Rozmawiaj z postaciami oznaczonymi **!**.',
      'Ważne informacje zapisują się automatycznie w Twojej **Kronice wiedzy**.'
    ],

    // Przykładowa siatka 16x12 (zalecane min. 20x15 lub 32x24)
    map: [
      'TTTTTTTTTTTTTTTT',
      'T..,,,,........T',
      'T..,,,,...RRRR.T',
      'T.........WDWW.T',
      'T..=====.......T',
      'T..=====..A....T',
      'T~~~~~~~~BB~~~~T',
      'T~~~~~~~~BB~~~~T',
      'T.....,,,,,,...T',
      'T..H..,,,,,,.O.T',
      'T..............T',
      'TTTTTTTTTTTTTTTT'
    ],

    zones: [
      { id: 'strefa_1', name: 'Nazwa pierwszej krainy', x1: 1, y1: 1, x2: 14, y2: 10 }
    ],

    npcs: [
      {
        id: 'przewodnik',
        name: 'Kronikarz',
        role: 'Przewodnik po lekcji',
        sprite: 'kronikarz',
        x: 5,
        y: 4,
        dir: 'down',
        // Opcjonalnie konfiguracja głosu lektora dla tej postaci:
        // voice: { gender: 'male', pitch: 1.0, rate: 0.98 },
        idleDialogue: ['Powodzenia w odkrywaniu nowej epoki!']
      }
    ],

    items: [
      {
        id: 'przedmiot_1',
        name: 'Stary dokument',
        icon: 'scroll',
        x: 10,
        y: 9,
        requiredQuestId: 'q1_start'
      }
    ],

    quests: [
      {
        id: 'q1_start',
        title: 'Pierwsze zadanie',
        giverNpcId: 'przewodnik',
        isFinal: true, // Ustaw true tylko przy ostatnim zadaniu kończącym poziom
        summary: 'Znajdź stary dokument i rozwiąż quiz.',
        prerequisites: [],
        offerDialogue: [
          'Przynieś proszę **stary dokument** z południowej polany!'
        ],
        acceptChronicle: ['fakt_1'],
        steps: [
          {
            id: 'q1_collect',
            type: 'collect',
            itemId: 'przedmiot_1',
            description: 'Podnieś stary dokument na południu'
          }
        ],
        reminderDialogue: ['Dokument leży za mostkiem na południu.'],
        turnInDialogue: ['Świetnie! Sprawdźmy teraz Twoją wiedzę.'],
        turnInMinigameId: 'quiz_1',
        rewardChronicle: ['fakt_2'],
        completeDialogue: ['Gratulacje! Ukończyłeś poziom!']
      }
    ],

    minigames: {
      quiz_1: {
        type: 'quiz', // dostępne typy: 'quiz', 'match', 'timeline'
        title: 'Krótki sprawdzian',
        subtitle: 'Wybierz właściwą odpowiedź.',
        questions: [
          {
            question: 'Przykładowe pytanie z podręcznika?',
            options: ['Odpowiedź A', 'Odpowiedź B', 'Odpowiedź C'],
            correctIndex: 0,
            hint: 'Podpowiedź po błędnej próbie.',
            explanation: 'Wyjaśnienie wyświetlane po dobrej odpowiedzi.'
          }
        ]
      }
    },

    chronicle: [
      {
        id: 'fakt_1',
        year: 'Data',
        title: 'Pierwsze zagadnienie',
        lockedHint: 'Porozmawiaj z Kronikarzem.',
        text: 'Krótki, przystępny opis pojęcia z lekcji.',
        shortRecap: 'Jedno zdanie do podsumowania na koniec poziomu.'
      },
      {
        id: 'fakt_2',
        year: 'Data',
        title: 'Drugie zagadnienie',
        lockedHint: 'Ukończ zadanie u Kronikarza.',
        text: 'Kolejny ważny fakt historyczny z lekcji.',
        shortRecap: 'Podsumowanie faktu.'
      }
    ],

    // Opcjonalna gra zręcznościowa („Spadające Kroniki”) — w razie braku zostanie zbudowana z Kroniki:
    arcade: {
      theme: 'gniezno', // 'gniezno' | 'sejm' | 'wisla' | 'krakow' | 'wawel' | 'lublin' | 'swiatynie' | 'wola'
      subtitle: 'Krótki opis klimatu epoki do gry zręcznościowej',
      cards: [
        { id: 'c1', cue: 'Data lub pojęcie', answer: 'Pasujące wydarzenie lub opis', category: 'date' } // 'date' | 'person' | 'term'
      ]
    }
  });

  */
})();
