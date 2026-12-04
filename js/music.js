(function () {
  'use strict';

  const HistGame = window.HistGame;

  const SEMITONES = {
    C: 0,
    D: 2,
    E: 4,
    F: 5,
    G: 7,
    A: 9,
    B: 11
  };

  /**
   * Zamienia nazwę nuty (np. 'D4', 'F#4', 'Bb3') na częstotliwość w Hz.
   * Zwraca null dla pauz (null / '' / '-').
   */
  function noteToFreq(note) {
    if (note == null || note === '' || note === '-') return null;
    const match = /^([A-Ga-g])([#b]?)(-?\d)$/.exec(String(note).trim());
    if (!match) return null;
    const letter = match[1].toUpperCase();
    const accidental = match[2];
    const octave = parseInt(match[3], 10);
    let semitone = SEMITONES[letter];
    if (semitone == null) return null;
    if (accidental === '#') semitone += 1;
    if (accidental === 'b') semitone -= 1;
    const midi = (octave + 1) * 12 + semitone;
    const freq = 440 * Math.pow(2, (midi - 69) / 12);
    return Number.isFinite(freq) && freq > 0 ? freq : null;
  }

  /**
   * Biblioteka motywów muzycznych dopasowanych do epok z programu historii (klasy 4–6).
   * Każdy takt jest zapisany jako tablica par [nutaLubAkordLubNull, czasWKrokach].
   */
  const themes = {
    // Motyw menu głównego — ciepły, gawędziarski temat otwierający kronikę dziejów (4/4, 16 taktów = 128 kroków)
    menu: {
      id: 'menu',
      title: 'Kronika Dziejów',
      bpm: 88,
      stepsPerBeat: 2,
      tracks: [
        {
          instrument: 'flute',
          volume: 0.13,
          notes: [
            // A (takty 1-4)
            ['E4', 2], ['G4', 2], ['B4', 3], ['A4', 1],
            ['F#4', 2], ['A4', 2], ['D4', 4],
            ['E4', 2], ['G4', 2], ['C5', 2], ['B4', 2],
            ['A4', 4], [null, 4],
            // A' (takty 5-8)
            ['E4', 2], ['G4', 2], ['B4', 2], ['E5', 2],
            ['D5', 2], ['B4', 2], ['F#4', 4],
            ['G4', 2], ['A4', 2], ['B4', 2], ['G4', 2],
            ['A4', 6], [null, 2],
            // B (takty 9-12)
            ['B4', 2], ['D5', 2], ['G5', 3], ['D5', 1],
            ['F#5', 2], ['D5', 2], ['A4', 4],
            ['C5', 2], ['B4', 2], ['A4', 2], ['G4', 2],
            ['B4', 4], ['A4', 4],
            // A'' (takty 13-16)
            ['G4', 2], ['E4', 2], ['C5', 3], ['B4', 1],
            ['B4', 2], ['G4', 2], ['D4', 4],
            ['E4', 2], ['G4', 2], ['F#4', 2], ['A4', 2],
            ['G4', 6], [null, 2]
          ]
        },
        {
          instrument: 'lute',
          volume: 0.08,
          notes: [
            // A
            ['E3', 2], ['B3', 2], ['E4', 2], ['B3', 2],
            ['D3', 2], ['A3', 2], ['D4', 2], ['A3', 2],
            ['C3', 2], ['G3', 2], ['C4', 2], ['G3', 2],
            ['G3', 2], ['D4', 2], ['D3', 2], ['A3', 2],
            // A'
            ['E3', 2], ['B3', 2], ['E4', 2], ['B3', 2],
            ['B2', 2], ['F#3', 2], ['B3', 2], ['F#3', 2],
            ['C3', 2], ['G3', 2], ['E4', 2], ['G3', 2],
            ['D3', 2], ['A3', 2], ['F#4', 2], ['A3', 2],
            // B
            ['G3', 2], ['D4', 2], ['G4', 2], ['D4', 2],
            ['D3', 2], ['A3', 2], ['F#4', 2], ['A3', 2],
            ['A2', 2], ['E3', 2], ['C4', 2], ['E3', 2],
            ['E3', 2], ['B3', 2], ['D3', 2], ['A3', 2],
            // A''
            ['C3', 2], ['G3', 2], ['E4', 2], ['G3', 2],
            ['B2', 2], ['G3', 2], ['D4', 2], ['G3', 2],
            ['A2', 2], ['E3', 2], ['D3', 2], ['A3', 2],
            ['G2', 2], ['D3', 2], ['G3', 2], ['B3', 2]
          ]
        },
        {
          instrument: 'drone',
          volume: 0.07,
          notes: [
            [['E2', 'B2'], 8], [['D2', 'A2'], 8], [['C2', 'G2'], 8], [['G2', 'D3'], 4], [['D2', 'A2'], 4],
            [['E2', 'B2'], 8], [['B2', 'F#3'], 8], [['C2', 'G2'], 8], [['D2', 'A2'], 8],
            [['G2', 'D3'], 8], [['D2', 'A2'], 8], [['A2', 'E3'], 8], [['E2', 'B2'], 4], [['D2', 'A2'], 4],
            [['C2', 'G2'], 8], [['B2', 'G3'], 8], [['A2', 'E3'], 4], [['D2', 'A2'], 4], [['G2', 'D3'], 8]
          ]
        }
      ]
    },

    // Poziom 1: Chrzest Polski i pierwsi królowie (966–1025) — skala dorycka D, styl wczesnopiastowski
    piastowie: {
      id: 'piastowie',
      title: 'Pieśń Gnieźnieńska (966–1025)',
      bpm: 92,
      stepsPerBeat: 2,
      tracks: [
        {
          instrument: 'flute',
          volume: 0.14,
          notes: [
            // A (takty 1-4): temat grodu Gniezno w doryckim D
            ['D4', 2], ['F4', 2], ['A4', 3], ['G4', 1],
            ['E4', 2], ['G4', 2], ['C4', 4],
            ['D4', 2], ['E4', 2], ['F4', 2], ['G4', 2],
            ['A4', 6], [null, 2],
            // A' (takty 5-8): wyspa i chrzest
            ['A4', 2], ['C5', 2], ['D5', 3], ['C5', 1],
            ['A4', 2], ['G4', 2], ['F4', 4],
            ['G4', 2], ['E4', 2], ['C4', 2], ['E4', 2],
            ['D4', 6], [null, 2],
            // B (takty 9-12): chorał katedralny z doryckim B naturalnym
            ['F4', 2], ['A4', 2], ['C5', 4],
            ['G4', 2], ['B4', 2], ['D5', 4],
            ['C5', 2], ['A4', 2], ['G4', 2], ['F4', 2],
            ['E4', 4], ['A4', 4],
            // A'' (takty 13-16): zjazd i korona 1025
            ['D4', 2], ['F4', 2], ['A4', 2], ['D5', 2],
            ['C5', 2], ['B4', 2], ['A4', 4],
            ['G4', 2], ['F4', 2], ['E4', 2], ['C4', 2],
            ['D4', 6], [null, 2]
          ]
        },
        {
          instrument: 'lute',
          volume: 0.085,
          notes: [
            // A
            ['D3', 2], ['A3', 2], ['D4', 2], ['A3', 2],
            ['C3', 2], ['G3', 2], ['C4', 2], ['G3', 2],
            ['D3', 2], ['A3', 2], ['F4', 2], ['A3', 2],
            ['A2', 2], ['E3', 2], ['D3', 2], ['A3', 2],
            // A'
            ['D3', 2], ['A3', 2], ['D4', 2], ['A3', 2],
            ['F3', 2], ['C4', 2], ['F4', 2], ['C4', 2],
            ['C3', 2], ['G3', 2], ['E4', 2], ['G3', 2],
            ['D3', 2], ['A3', 2], ['D4', 2], ['A3', 2],
            // B
            ['F3', 2], ['C4', 2], ['F4', 2], ['C4', 2],
            ['G3', 2], ['D4', 2], ['G4', 2], ['D4', 2],
            ['C3', 2], ['G3', 2], ['E4', 2], ['G3', 2],
            ['A2', 2], ['E3', 2], ['A3', 2], ['E3', 2],
            // A''
            ['D3', 2], ['A3', 2], ['F4', 2], ['A3', 2],
            ['C3', 2], ['G3', 2], ['E4', 2], ['G3', 2],
            ['A2', 2], ['E3', 2], ['C3', 2], ['G3', 2],
            ['D3', 2], ['A3', 2], ['D4', 4]
          ]
        },
        {
          instrument: 'organ',
          volume: 0.065,
          notes: [
            // Subtelne akordy kościelne w sekcji B i kadencjach
            [null, 24], [['A3', 'E4'], 4], [['D3', 'A3', 'F4'], 4],
            [null, 24], [['D3', 'A3', 'F4'], 8],
            [['F3', 'A3', 'C4'], 8], [['G3', 'B3', 'D4'], 8], [['C3', 'G3', 'E4'], 8], [['A3', 'C4', 'E4'], 8],
            [['D3', 'A3', 'F4'], 8], [['C3', 'G3', 'E4'], 8], [['A2', 'E3', 'C4'], 4], [['C3', 'G3', 'E4'], 4], [['D3', 'A3', 'D4'], 8]
          ]
        },
        {
          instrument: 'drone',
          volume: 0.08,
          notes: [
            [['D2', 'A2'], 8], [['C2', 'G2'], 8], [['D2', 'A2'], 8], [['A2', 'E3'], 4], [['D2', 'A2'], 4],
            [['D2', 'A2'], 8], [['F2', 'C3'], 8], [['C2', 'G2'], 8], [['D2', 'A2'], 8],
            [['F2', 'C3'], 8], [['G2', 'D3'], 8], [['C2', 'G2'], 8], [['A2', 'E3'], 8],
            [['D2', 'A2'], 8], [['C2', 'G2'], 8], [['A2', 'E3'], 4], [['C2', 'G2'], 4], [['D2', 'A2'], 8]
          ]
        },
        {
          instrument: 'drum',
          volume: 0.075,
          notes: [
            ['tom', 2], [null, 2], ['tap', 2], [null, 2],
            ['tom', 2], [null, 2], ['tap', 2], ['tap', 2]
          ]
        }
      ]
    },

    // Poziom 2: Rozbicie dzielnicowe (1138–1320) — nastrojowa ballada w E eolskim
    rozbicie: {
      id: 'rozbicie',
      title: 'Pieśń Dzielnicowa (XII–XIII w.)',
      bpm: 94,
      stepsPerBeat: 2,
      tracks: [
        {
          instrument: 'flute',
          volume: 0.135,
          notes: [
            // A
            ['E4', 2], ['G4', 2], ['B4', 4],
            ['A4', 2], ['G4', 2], ['F#4', 4],
            ['G4', 2], ['F#4', 2], ['E4', 2], ['D4', 2],
            ['E4', 6], [null, 2],
            // A'
            ['E4', 2], ['B4', 2], ['D5', 3], ['C5', 1],
            ['B4', 2], ['A4', 2], ['G4', 4],
            ['A4', 2], ['G4', 2], ['F#4', 2], ['D4', 2],
            ['E4', 6], [null, 2],
            // B
            ['G4', 2], ['A4', 2], ['B4', 2], ['D5', 2],
            ['C5', 2], ['B4', 2], ['A4', 4],
            ['F#4', 2], ['G4', 2], ['A4', 2], ['F#4', 2],
            ['B4', 6], [null, 2],
            // A''
            ['E5', 2], ['D5', 2], ['C5', 2], ['B4', 2],
            ['A4', 2], ['G4', 2], ['F#4', 4],
            ['G4', 2], ['E4', 2], ['F#4', 2], ['D4', 2],
            ['E4', 6], [null, 2]
          ]
        },
        {
          instrument: 'lute',
          volume: 0.08,
          notes: [
            ['E3', 2], ['B3', 2], ['G4', 2], ['B3', 2],
            ['D3', 2], ['A3', 2], ['F#4', 2], ['A3', 2],
            ['C3', 2], ['G3', 2], ['E4', 2], ['D3', 2],
            ['E3', 2], ['B3', 2], ['E4', 2], ['B3', 2],

            ['E3', 2], ['B3', 2], ['G4', 2], ['B3', 2],
            ['G3', 2], ['D4', 2], ['B4', 2], ['D4', 2],
            ['D3', 2], ['A3', 2], ['F#4', 2], ['A3', 2],
            ['E3', 2], ['B3', 2], ['E4', 2], ['B3', 2],

            ['G3', 2], ['D4', 2], ['B4', 2], ['D4', 2],
            ['A2', 2], ['E3', 2], ['C4', 2], ['E3', 2],
            ['D3', 2], ['A3', 2], ['F#4', 2], ['A3', 2],
            ['B2', 2], ['F#3', 2], ['B3', 2], ['F#3', 2],

            ['C3', 2], ['G3', 2], ['E4', 2], ['G3', 2],
            ['D3', 2], ['A3', 2], ['F#4', 2], ['A3', 2],
            ['B2', 2], ['G3', 2], ['D3', 2], ['A3', 2],
            ['E3', 2], ['B3', 2], ['E4', 4]
          ]
        },
        {
          instrument: 'drone',
          volume: 0.075,
          notes: [
            [['E2', 'B2'], 8], [['D2', 'A2'], 8], [['C2', 'G2'], 4], [['D2', 'A2'], 4], [['E2', 'B2'], 8],
            [['E2', 'B2'], 8], [['G2', 'D3'], 8], [['D2', 'A2'], 8], [['E2', 'B2'], 8],
            [['G2', 'D3'], 8], [['A2', 'E3'], 8], [['D2', 'A2'], 8], [['B2', 'F#3'], 8],
            [['C2', 'G2'], 8], [['D2', 'A2'], 8], [['B2', 'F#3'], 4], [['D2', 'A2'], 4], [['E2', 'B2'], 8]
          ]
        },
        {
          instrument: 'drum',
          volume: 0.065,
          notes: [
            ['tom', 3], ['tap', 1], ['tom', 2], ['tap', 2]
          ]
        }
      ]
    },

    // Poziom 3: Czasy Kazimierza Wielkiego (XIV w.) — dworski taniec 6/8 w G miksolidyjskim (16 taktów = 96 kroków)
    kazimierz: {
      id: 'kazimierz',
      title: 'Dwór Kazimierza (XIV w.)',
      bpm: 110,
      stepsPerBeat: 3,
      tracks: [
        {
          instrument: 'flute',
          volume: 0.135,
          notes: [
            // A (takty 1-4, po 6 kroków na takt)
            ['G4', 2], ['A4', 1], ['B4', 2], ['G4', 1],
            ['D5', 2], ['C5', 1], ['B4', 2], ['A4', 1],
            ['G4', 2], ['F4', 1], ['E4', 2], ['G4', 1],
            ['A4', 5], [null, 1],
            // A' (takty 5-8)
            ['G4', 2], ['A4', 1], ['B4', 2], ['D5', 1],
            ['E5', 2], ['D5', 1], ['C5', 2], ['B4', 1],
            ['A4', 2], ['G4', 1], ['F4', 2], ['A4', 1],
            ['G4', 5], [null, 1],
            // B (takty 9-12)
            ['D5', 2], ['E5', 1], ['F5', 2], ['D5', 1],
            ['C5', 2], ['D5', 1], ['E5', 2], ['C5', 1],
            ['B4', 2], ['C5', 1], ['D5', 2], ['B4', 1],
            ['A4', 5], [null, 1],
            // A'' (takty 13-16)
            ['B4', 2], ['D5', 1], ['G5', 2], ['D5', 1],
            ['C5', 2], ['B4', 1], ['A4', 2], ['G4', 1],
            ['F4', 2], ['G4', 1], ['A4', 2], ['F4', 1],
            ['G4', 5], [null, 1]
          ]
        },
        {
          instrument: 'lute',
          volume: 0.085,
          notes: [
            ['G3', 2], ['D4', 1], ['B4', 2], ['D4', 1],
            ['G3', 2], ['D4', 1], ['A4', 2], ['D4', 1],
            ['F3', 2], ['C4', 1], ['C4', 2], ['G3', 1],
            ['D3', 2], ['A3', 1], ['D4', 2], ['A3', 1],

            ['G3', 2], ['D4', 1], ['B4', 2], ['D4', 1],
            ['C3', 2], ['G3', 1], ['E4', 2], ['G3', 1],
            ['D3', 2], ['A3', 1], ['F3', 2], ['C4', 1],
            ['G3', 2], ['D4', 1], ['G4', 3],

            ['F3', 2], ['C4', 1], ['A4', 2], ['C4', 1],
            ['C3', 2], ['G3', 1], ['E4', 2], ['G3', 1],
            ['G3', 2], ['D4', 1], ['B4', 2], ['D4', 1],
            ['D3', 2], ['A3', 1], ['D4', 2], ['A3', 1],

            ['G3', 2], ['D4', 1], ['B4', 2], ['D4', 1],
            ['C3', 2], ['G3', 1], ['A3', 2], ['E4', 1],
            ['F3', 2], ['C4', 1], ['D3', 2], ['A3', 1],
            ['G2', 2], ['D3', 1], ['G3', 3]
          ]
        },
        {
          instrument: 'drone',
          volume: 0.07,
          notes: [
            [['G2', 'D3'], 12], [['F2', 'C3'], 6], [['D2', 'A2'], 6],
            [['G2', 'D3'], 6], [['C2', 'G2'], 6], [['D2', 'A2'], 6], [['G2', 'D3'], 6],
            [['F2', 'C3'], 6], [['C2', 'G2'], 6], [['G2', 'D3'], 6], [['D2', 'A2'], 6],
            [['G2', 'D3'], 6], [['C2', 'G2'], 6], [['F2', 'C3'], 3], [['D2', 'A2'], 3], [['G2', 'D3'], 6]
          ]
        },
        {
          instrument: 'drum',
          volume: 0.075,
          notes: [
            ['tom', 2], ['tap', 1], ['tom', 2], ['tap', 1]
          ]
        }
      ]
    },

    // Poziom 4: Jadwiga, Jagiełło i Grunwald (XV w.) — rycerski marsz w D minor (16 taktów = 128 kroków)
    grunwald: {
      id: 'grunwald',
      title: 'Marsz Rycerski (XV w.)',
      bpm: 114,
      stepsPerBeat: 2,
      tracks: [
        {
          instrument: 'horn',
          volume: 0.13,
          notes: [
            // A
            ['D4', 4], ['A4', 2], ['F4', 2],
            ['G4', 3], ['A4', 1], ['Bb4', 4],
            ['A4', 2], ['G4', 2], ['F4', 2], ['E4', 2],
            ['D4', 6], [null, 2],
            // A'
            ['D4', 4], ['A4', 2], ['D5', 2],
            ['C5', 2], ['Bb4', 2], ['A4', 4],
            ['G4', 2], ['F4', 2], ['E4', 2], ['C#4', 2],
            ['D4', 6], [null, 2],
            // B
            ['F4', 2], ['G4', 2], ['A4', 4],
            ['Bb4', 2], ['C5', 2], ['D5', 4],
            ['C5', 2], ['Bb4', 2], ['A4', 2], ['G4', 2],
            ['A4', 6], [null, 2],
            // A''
            ['D5', 3], ['C5', 1], ['Bb4', 2], ['A4', 2],
            ['G4', 2], ['F4', 2], ['E4', 4],
            ['F4', 2], ['G4', 2], ['A4', 2], ['E4', 2],
            ['D4', 6], [null, 2]
          ]
        },
        {
          instrument: 'lute',
          volume: 0.08,
          notes: [
            ['D3', 2], ['A3', 2], ['F3', 2], ['A3', 2],
            ['G3', 2], ['D4', 2], ['Bb3', 2], ['D4', 2],
            ['A2', 2], ['E3', 2], ['C#4', 2], ['E3', 2],
            ['D3', 2], ['A3', 2], ['D4', 2], ['A3', 2],

            ['D3', 2], ['A3', 2], ['F3', 2], ['A3', 2],
            ['C3', 2], ['G3', 2], ['F3', 2], ['C4', 2],
            ['G3', 2], ['Bb3', 2], ['A2', 2], ['E3', 2],
            ['D3', 2], ['A3', 2], ['D4', 2], ['A3', 2],

            ['F3', 2], ['C4', 2], ['A3', 2], ['C4', 2],
            ['Bb2', 2], ['F3', 2], ['D4', 2], ['F3', 2],
            ['C3', 2], ['G3', 2], ['Bb3', 2], ['G3', 2],
            ['A2', 2], ['E3', 2], ['A3', 2], ['E3', 2],

            ['D3', 2], ['A3', 2], ['Bb2', 2], ['F3', 2],
            ['G2', 2], ['D3', 2], ['A2', 2], ['E3', 2],
            ['F3', 2], ['G3', 2], ['A3', 2], ['A2', 2],
            ['D3', 2], ['A3', 2], ['D4', 4]
          ]
        },
        {
          instrument: 'drone',
          volume: 0.08,
          notes: [
            [['D2', 'A2'], 8], [['G2', 'D3'], 8], [['A2', 'E3'], 8], [['D2', 'A2'], 8],
            [['D2', 'A2'], 8], [['C2', 'G2'], 4], [['F2', 'C3'], 4], [['G2', 'D3'], 4], [['A2', 'E3'], 4], [['D2', 'A2'], 8],
            [['F2', 'C3'], 8], [['Bb2', 'F3'], 8], [['C2', 'G2'], 8], [['A2', 'E3'], 8],
            [['D2', 'A2'], 4], [['Bb2', 'F3'], 4], [['G2', 'D3'], 4], [['A2', 'E3'], 4], [['A2', 'E3'], 8], [['D2', 'A2'], 8]
          ]
        },
        {
          instrument: 'drum',
          volume: 0.085,
          notes: [
            ['kick', 2], ['snare', 2], ['kick', 2], ['snare', 1], ['tap', 1]
          ]
        }
      ]
    },

    // Poziom 5: Złoty Wiek i Renesans (XVI w.) — dworski lutniowo-klawesynowy w F-dur (16 taktów = 128 kroków)
    zloty_wiek: {
      id: 'zloty_wiek',
      title: 'Renesans na Wawelu (XVI w.)',
      bpm: 100,
      stepsPerBeat: 2,
      tracks: [
        {
          instrument: 'flute',
          volume: 0.125,
          notes: [
            // A
            ['F4', 2], ['A4', 2], ['C5', 3], ['Bb4', 1],
            ['A4', 2], ['G4', 2], ['F4', 4],
            ['G4', 2], ['A4', 2], ['Bb4', 2], ['G4', 2],
            ['A4', 4], ['C5', 4],
            // A'
            ['F5', 2], ['E5', 2], ['D5', 3], ['C5', 1],
            ['Bb4', 2], ['A4', 2], ['G4', 4],
            ['A4', 2], ['Bb4', 2], ['C5', 2], ['G4', 2],
            ['F4', 6], [null, 2],
            // B
            ['C5', 2], ['D5', 2], ['E5', 4],
            ['D5', 2], ['C5', 2], ['A4', 4],
            ['Bb4', 2], ['A4', 2], ['G4', 2], ['F4', 2],
            ['G4', 6], [null, 2],
            // A''
            ['A4', 2], ['C5', 2], ['F5', 3], ['D5', 1],
            ['C5', 2], ['Bb4', 2], ['A4', 4],
            ['G4', 2], ['A4', 2], ['Bb4', 2], ['G4', 2],
            ['F4', 6], [null, 2]
          ]
        },
        {
          instrument: 'harpsichord',
          volume: 0.08,
          notes: [
            // A
            [['F3', 'A3', 'C4'], 4], [['C4', 'E4'], 2], [['F3', 'A3', 'C4'], 2],
            [['C3', 'G3', 'Bb3'], 4], [['F3', 'A3', 'C4'], 4],
            [['G3', 'Bb3', 'D4'], 4], [['C3', 'G3', 'Bb3'], 4],
            [['F3', 'A3', 'C4'], 4], [['C4', 'E4', 'G4'], 4],
            // A'
            [['F3', 'A3', 'C4'], 4], [['D3', 'F3', 'A3'], 4],
            [['Bb3', 'D4', 'F4'], 4], [['C3', 'G3', 'Bb3'], 4],
            [['F3', 'A3', 'C4'], 4], [['C3', 'G3', 'Bb3'], 4],
            [['F3', 'A3', 'C4'], 6], [null, 2],
            // B
            [['C3', 'E3', 'G3'], 4], [['A3', 'C4', 'E4'], 4],
            [['D3', 'F3', 'A3'], 4], [['F3', 'A3', 'C4'], 4],
            [['Bb3', 'D4'], 4], [['G3', 'Bb3', 'D4'], 4],
            [['C3', 'E3', 'G3'], 6], [null, 2],
            // A''
            [['F3', 'A3', 'C4'], 4], [['D3', 'A3', 'D4'], 4],
            [['Bb3', 'D4'], 4], [['F3', 'A3', 'C4'], 4],
            [['G3', 'Bb3'], 4], [['C3', 'G3', 'Bb3'], 4],
            [['F3', 'A3', 'C4'], 8]
          ]
        },
        {
          instrument: 'lute',
          volume: 0.08,
          notes: [
            ['F2', 2], ['C3', 2], ['F3', 2], ['C3', 2],
            ['C2', 2], ['G2', 2], ['F2', 2], ['C3', 2],
            ['G2', 2], ['D3', 2], ['C2', 2], ['G2', 2],
            ['F2', 2], ['C3', 2], ['C2', 2], ['G2', 2],

            ['F2', 2], ['C3', 2], ['D2', 2], ['A2', 2],
            ['Bb2', 2], ['F3', 2], ['C2', 2], ['G2', 2],
            ['F2', 2], ['C3', 2], ['C2', 2], ['G2', 2],
            ['F2', 2], ['C3', 2], ['F3', 4],

            ['C2', 2], ['G2', 2], ['A2', 2], ['E3', 2],
            ['D2', 2], ['A2', 2], ['F2', 2], ['C3', 2],
            ['Bb2', 2], ['F3', 2], ['G2', 2], ['D3', 2],
            ['C2', 2], ['G2', 2], ['C3', 4],

            ['F2', 2], ['C3', 2], ['D2', 2], ['A2', 2],
            ['Bb2', 2], ['F3', 2], ['F2', 2], ['C3', 2],
            ['G2', 2], ['D3', 2], ['C2', 2], ['G2', 2],
            ['F2', 2], ['C3', 2], ['F3', 4]
          ]
        }
      ]
    },

    // Poziom 6: Rzeczpospolita Obojga Narodów (XVII w.) — uroczysty polonez w 3/4 (16 taktów = 96 kroków)
    rzeczypospolita: {
      id: 'rzeczypospolita',
      title: 'Polonez Rzeczypospolitej (XVII w.)',
      bpm: 102,
      stepsPerBeat: 2,
      tracks: [
        {
          instrument: 'horn',
          volume: 0.12,
          notes: [
            // A (po 6 kroków = 3/4 na takt, akcent polonezowy 2+1+1+2 lub 1+1+2+2)
            ['A4', 1], ['B4', 1], ['C5', 2], ['E4', 2],
            ['F4', 1], ['G#4', 1], ['A4', 2], ['E4', 2],
            ['D5', 1], ['C5', 1], ['B4', 2], ['A4', 2],
            ['G#4', 2], ['E4', 4],
            // A'
            ['A4', 1], ['B4', 1], ['C5', 2], ['E5', 2],
            ['D5', 1], ['C5', 1], ['B4', 2], ['G4', 2],
            ['C5', 1], ['B4', 1], ['A4', 2], ['F4', 2],
            ['E4', 4], [null, 2],
            // B
            ['C5', 1], ['D5', 1], ['E5', 2], ['C5', 2],
            ['D5', 1], ['E5', 1], ['F5', 2], ['D5', 2],
            ['E5', 1], ['D5', 1], ['C5', 2], ['B4', 2],
            ['E4', 2], ['G#4', 2], ['B4', 2],
            // A''
            ['A4', 1], ['C5', 1], ['E5', 2], ['D5', 2],
            ['C5', 1], ['B4', 1], ['A4', 2], ['F4', 2],
            ['E4', 1], ['A4', 1], ['B4', 2], ['G#4', 2],
            ['A4', 5], [null, 1]
          ]
        },
        {
          instrument: 'harpsichord',
          volume: 0.08,
          notes: [
            [['A3', 'C4', 'E4'], 2], [['A3', 'C4', 'E4'], 1], [['A3', 'C4', 'E4'], 1], [['A3', 'C4', 'E4'], 2],
            [['D3', 'F3', 'A3'], 2], [['E3', 'G#3', 'B3'], 2], [['A3', 'C4', 'E4'], 2],
            [['D3', 'F3', 'A3'], 2], [['E3', 'G#3', 'B3'], 2], [['A3', 'C4'], 2],
            [['E3', 'G#3', 'B3'], 4], [null, 2],

            [['A3', 'C4', 'E4'], 2], [['A3', 'C4', 'E4'], 1], [['A3', 'C4', 'E4'], 1], [['A3', 'C4', 'E4'], 2],
            [['G3', 'B3', 'D4'], 2], [['G3', 'B3', 'D4'], 2], [['C3', 'E3', 'G3'], 2],
            [['F3', 'A3', 'C4'], 2], [['D3', 'F3', 'A3'], 2], [['F3', 'A3', 'D4'], 2],
            [['E3', 'G#3', 'B3'], 4], [null, 2],

            [['C3', 'E3', 'G3'], 2], [['C3', 'E3', 'G3'], 2], [['C3', 'E3', 'G3'], 2],
            [['D3', 'F3', 'A3'], 2], [['D3', 'F3', 'A3'], 2], [['D3', 'F3', 'A3'], 2],
            [['A3', 'C4', 'E4'], 2], [['D3', 'F3', 'A3'], 2], [['E3', 'G#3', 'B3'], 2],
            [['E3', 'G#3', 'B3'], 6],

            [['A3', 'C4', 'E4'], 2], [['A3', 'C4', 'E4'], 2], [['D3', 'F3', 'A3'], 2],
            [['A3', 'C4', 'E4'], 2], [['F3', 'A3', 'C4'], 2], [['D3', 'F3', 'A3'], 2],
            [['E3', 'A3', 'C4'], 2], [['E3', 'G#3', 'B3'], 4],
            [['A3', 'C4', 'E4'], 6]
          ]
        },
        {
          instrument: 'drone',
          volume: 0.075,
          notes: [
            [['A2', 'E3'], 6], [['D2', 'A2'], 6], [['E2', 'B2'], 6], [['E2', 'B2'], 6],
            [['A2', 'E3'], 6], [['G2', 'D3'], 6], [['F2', 'C3'], 6], [['E2', 'B2'], 6],
            [['C2', 'G2'], 6], [['D2', 'A2'], 6], [['A2', 'E3'], 6], [['E2', 'B2'], 6],
            [['A2', 'E3'], 6], [['F2', 'C3'], 6], [['E2', 'B2'], 6], [['A2', 'E3'], 6]
          ]
        },
        {
          instrument: 'drum',
          volume: 0.075,
          notes: [
            ['kick', 1], ['tap', 1], ['snare', 2], ['tap', 2]
          ]
        }
      ]
    },

    // Poziom 7: Zabory i walka o wolność (XVIII–XIX w.) — liryczna pieśń w C minor (16 taktów = 128 kroków)
    zabory: {
      id: 'zabory',
      title: 'Pieśń o Ojczyźnie (XVIII–XIX w.)',
      bpm: 86,
      stepsPerBeat: 2,
      tracks: [
        {
          instrument: 'flute',
          volume: 0.13,
          notes: [
            // A
            ['G4', 2], ['C5', 2], ['Eb5', 3], ['D5', 1],
            ['C5', 2], ['Bb4', 2], ['Ab4', 4],
            ['G4', 2], ['F4', 2], ['G4', 2], ['Ab4', 2],
            ['G4', 6], [null, 2],
            // A'
            ['G4', 2], ['C5', 2], ['F5', 3], ['Eb5', 1],
            ['D5', 2], ['C5', 2], ['B4', 4],
            ['C5', 2], ['Bb4', 2], ['Ab4', 2], ['G4', 2],
            ['G4', 6], [null, 2],
            // B
            ['Eb5', 2], ['D5', 2], ['C5', 4],
            ['Bb4', 2], ['C5', 2], ['Eb5', 4],
            ['F5', 2], ['Eb5', 2], ['D5', 2], ['C5', 2],
            ['D5', 4], ['B4', 4],
            // A''
            ['C5', 2], ['Eb5', 2], ['G5', 3], ['F5', 1],
            ['Eb5', 2], ['D5', 2], ['C5', 4],
            ['Ab4', 2], ['G4', 2], ['F4', 2], ['D4', 2],
            ['C4', 6], [null, 2]
          ]
        },
        {
          instrument: 'lute',
          volume: 0.08,
          notes: [
            ['C3', 2], ['G3', 2], ['Eb4', 2], ['G3', 2],
            ['Ab2', 2], ['Eb3', 2], ['C4', 2], ['Eb3', 2],
            ['F2', 2], ['C3', 2], ['Ab3', 2], ['C3', 2],
            ['G2', 2], ['D3', 2], ['B3', 2], ['D3', 2],

            ['C3', 2], ['G3', 2], ['F3', 2], ['C4', 2],
            ['G2', 2], ['D3', 2], ['B3', 2], ['D3', 2],
            ['Ab2', 2], ['Eb3', 2], ['F2', 2], ['C3', 2],
            ['G2', 2], ['D3', 2], ['G3', 2], ['D3', 2],

            ['Eb3', 2], ['Bb3', 2], ['Ab2', 2], ['Eb3', 2],
            ['Bb2', 2], ['F3', 2], ['Eb3', 2], ['Bb3', 2],
            ['F2', 2], ['C3', 2], ['Ab3', 2], ['C3', 2],
            ['G2', 2], ['D3', 2], ['B3', 2], ['D3', 2],

            ['C3', 2], ['G3', 2], ['Eb4', 2], ['G3', 2],
            ['G2', 2], ['D3', 2], ['C3', 2], ['G3', 2],
            ['F2', 2], ['C3', 2], ['G2', 2], ['D3', 2],
            ['C3', 2], ['G3', 2], ['C4', 4]
          ]
        },
        {
          instrument: 'organ',
          volume: 0.06,
          notes: [
            [['C3', 'Eb3', 'G3'], 8], [['Ab2', 'Eb3', 'Ab3'], 8], [['F2', 'C3', 'Ab3'], 8], [['G2', 'D3', 'B3'], 8],
            [['C3', 'Eb3', 'G3'], 8], [['G2', 'D3', 'B3'], 8], [['Ab2', 'Eb3', 'C4'], 8], [['G2', 'D3', 'G3'], 8],
            [['Eb3', 'G3', 'Bb3'], 8], [['Bb2', 'F3', 'D4'], 8], [['F2', 'C3', 'Ab3'], 8], [['G2', 'D3', 'B3'], 8],
            [['C3', 'Eb3', 'G3'], 8], [['G2', 'D3', 'Bb3'], 4], [['C3', 'Eb3', 'G3'], 4], [['F2', 'C3', 'Ab3'], 4], [['G2', 'D3', 'B3'], 4], [['C3', 'Eb3', 'G3'], 8]
          ]
        },
        {
          instrument: 'drone',
          volume: 0.075,
          notes: [
            [['C2', 'G2'], 8], [['Ab2', 'Eb3'], 8], [['F2', 'C3'], 8], [['G2', 'D3'], 8],
            [['C2', 'G2'], 8], [['G2', 'D3'], 8], [['Ab2', 'Eb3'], 8], [['G2', 'D3'], 8],
            [['Eb2', 'Bb2'], 8], [['Bb2', 'F3'], 8], [['F2', 'C3'], 8], [['G2', 'D3'], 8],
            [['C2', 'G2'], 8], [['G2', 'D3'], 8], [['F2', 'C3'], 4], [['G2', 'D3'], 4], [['C2', 'G2'], 8]
          ]
        }
      ]
    },

    // Poziom 8: Odzyskanie Niepodległości i XX wiek — podniosły marsz w B-dur (16 taktów = 128 kroków)
    niepodleglosc: {
      id: 'niepodleglosc',
      title: 'Ku Niepodległej (XX w.)',
      bpm: 116,
      stepsPerBeat: 2,
      tracks: [
        {
          instrument: 'horn',
          volume: 0.125,
          notes: [
            // A
            ['Bb4', 3], ['F4', 1], ['Bb4', 2], ['D5', 2],
            ['F5', 4], ['D5', 4],
            ['Eb5', 2], ['D5', 2], ['C5', 2], ['Bb4', 2],
            ['C5', 6], [null, 2],
            // A'
            ['Bb4', 3], ['F4', 1], ['Bb4', 2], ['D5', 2],
            ['G5', 4], ['F5', 4],
            ['Eb5', 2], ['C5', 2], ['D5', 2], ['A4', 2],
            ['Bb4', 6], [null, 2],
            // B
            ['Eb5', 2], ['F5', 2], ['G5', 4],
            ['F5', 2], ['Eb5', 2], ['D5', 4],
            ['C5', 2], ['D5', 2], ['Eb5', 2], ['C5', 2],
            ['F5', 6], [null, 2],
            // A''
            ['D5', 3], ['C5', 1], ['Bb4', 2], ['D5', 2],
            ['Eb5', 2], ['G5', 2], ['F5', 4],
            ['Eb5', 2], ['D5', 2], ['C5', 2], ['A4', 2],
            ['Bb4', 6], [null, 2]
          ]
        },
        {
          instrument: 'flute',
          volume: 0.085,
          notes: [
            [null, 8], ['F5', 2], ['Bb5', 2], ['F5', 4], [null, 8], ['A5', 4], [null, 4],
            [null, 8], ['G5', 2], ['Eb5', 2], ['F5', 4], [null, 8], ['D5', 4], [null, 4],
            ['G5', 4], ['Bb5', 4], ['A5', 4], ['F5', 4], ['Eb5', 4], ['G5', 4], ['F5', 4], [null, 4],
            ['F5', 4], ['D5', 4], ['G5', 4], ['F5', 4], ['Eb5', 2], ['D5', 2], ['C5', 4], ['Bb4', 4], [null, 4]
          ]
        },
        {
          instrument: 'lute',
          volume: 0.075,
          notes: [
            ['Bb2', 2], ['F3', 2], ['D4', 2], ['F3', 2],
            ['Bb2', 2], ['F3', 2], ['Bb3', 2], ['F3', 2],
            ['Eb3', 2], ['Bb3', 2], ['C3', 2], ['G3', 2],
            ['F2', 2], ['C3', 2], ['A3', 2], ['C3', 2],

            ['Bb2', 2], ['F3', 2], ['D4', 2], ['F3', 2],
            ['Eb3', 2], ['Bb3', 2], ['Bb2', 2], ['F3', 2],
            ['C3', 2], ['G3', 2], ['F2', 2], ['C3', 2],
            ['Bb2', 2], ['F3', 2], ['Bb3', 2], ['F3', 2],

            ['Eb3', 2], ['Bb3', 2], ['G4', 2], ['Bb3', 2],
            ['Bb2', 2], ['F3', 2], ['D4', 2], ['F3', 2],
            ['C3', 2], ['G3', 2], ['Eb4', 2], ['G3', 2],
            ['F2', 2], ['C3', 2], ['A3', 2], ['C3', 2],

            ['Bb2', 2], ['F3', 2], ['D4', 2], ['F3', 2],
            ['Eb3', 2], ['Bb3', 2], ['Bb2', 2], ['F3', 2],
            ['C3', 2], ['G3', 2], ['F2', 2], ['C3', 2],
            ['Bb2', 2], ['F3', 2], ['Bb3', 4]
          ]
        },
        {
          instrument: 'drone',
          volume: 0.08,
          notes: [
            [['Bb2', 'F3'], 8], [['Bb2', 'F3'], 8], [['Eb2', 'Bb2'], 4], [['C2', 'G2'], 4], [['F2', 'C3'], 8],
            [['Bb2', 'F3'], 8], [['Eb2', 'Bb2'], 4], [['Bb2', 'F3'], 4], [['C2', 'G2'], 4], [['F2', 'C3'], 4], [['Bb2', 'F3'], 8],
            [['Eb2', 'Bb2'], 8], [['Bb2', 'F3'], 8], [['C2', 'G2'], 8], [['F2', 'C3'], 8],
            [['Bb2', 'F3'], 8], [['Eb2', 'Bb2'], 4], [['Bb2', 'F3'], 4], [['C2', 'G2'], 4], [['F2', 'C3'], 4], [['Bb2', 'F3'], 8]
          ]
        },
        {
          instrument: 'drum',
          volume: 0.085,
          notes: [
            ['kick', 2], ['snare', 2], ['kick', 2], ['snare', 1], ['tap', 1]
          ]
        }
      ]
    }
  };

  // Kolejność motywów przypisywana automatycznie poziomom bez jawnego pola `music`
  const levelFallbackOrder = [
    'piastowie',
    'rozbicie',
    'kazimierz',
    'grunwald',
    'zloty_wiek',
    'rzeczypospolita',
    'zabory',
    'niepodleglosc'
  ];

  function registerTheme(id, def) {
    if (!id || !def) {
      throw new Error('Motyw muzyczny musi mieć nazwę oraz definicję.');
    }
    themes[id] = Object.assign({ id: id }, def);
    return themes[id];
  }

  function getTheme(id) {
    return (id && themes[id]) || null;
  }

  function resolveThemeSpec(themeOrId, keyPrefix) {
    if (typeof themeOrId === 'string') {
      const preset = getTheme(themeOrId);
      if (preset) {
        return {
          type: 'synth',
          key: 'preset:' + preset.id,
          title: preset.title || preset.id,
          theme: preset
        };
      }
      return null;
    }

    if (themeOrId && typeof themeOrId === 'object') {
      if (themeOrId.src) {
        return {
          type: 'file',
          key: 'file:' + themeOrId.src,
          title: themeOrId.title || 'Muzyka poziomu',
          src: String(themeOrId.src),
          volume: typeof themeOrId.volume === 'number' ? themeOrId.volume : 0.35
        };
      }

      if (themeOrId.theme && getTheme(themeOrId.theme)) {
        const base = getTheme(themeOrId.theme);
        const merged = Object.assign({}, base, themeOrId, {
          id: base.id,
          tracks: Array.isArray(themeOrId.tracks) ? themeOrId.tracks : base.tracks
        });
        return {
          type: 'synth',
          key: (keyPrefix || 'override') + ':' + base.id + ':' + (merged.bpm || base.bpm || 96),
          title: merged.title || base.title || base.id,
          theme: merged
        };
      }

      if (Array.isArray(themeOrId.tracks) && themeOrId.tracks.length > 0) {
        return {
          type: 'synth',
          key: (keyPrefix || 'custom') + ':' + (themeOrId.title || 'custom'),
          title: themeOrId.title || 'Motyw własny',
          theme: themeOrId
        };
      }
    }

    return null;
  }

  function resolveForLevel(level) {
    const levelKey = (level && level.id) || 'level';
    if (level && level.music) {
      const explicit = resolveThemeSpec(level.music, 'level:' + levelKey);
      if (explicit) return explicit;
    }

    const order = level && typeof level.order === 'number' ? level.order : 1;
    const idx = Math.max(0, order - 1) % levelFallbackOrder.length;
    const fallbackId = levelFallbackOrder[idx];
    const preset = getTheme(fallbackId) || themes.piastowie;

    return {
      type: 'synth',
      key: 'preset:' + preset.id,
      title: preset.title || preset.id,
      theme: preset
    };
  }

  HistGame.Music = {
    noteToFreq: noteToFreq,
    themes: themes,
    levelFallbackOrder: levelFallbackOrder,
    registerTheme: registerTheme,
    getTheme: getTheme,
    resolveThemeSpec: resolveThemeSpec,
    resolveForLevel: resolveForLevel
  };
})();
