(function () {
  'use strict';

  const HistGame = window.HistGame;

  let voiceEnabled = true;
  let speaking = false;
  let speakToken = 0;
  let startTimer = null;
  let activeUtterance = null;
  let cachedVoices = [];
  let listenersBound = false;
  const stateListeners = [];

  const SPRITE_PROFILES = {
    dobrawa: { gender: 'female', pitch: 1.10, rate: 0.98 },
    hero_girl: { gender: 'female', pitch: 1.08, rate: 0.99 },
    mieszko: { gender: 'male', pitch: 0.88, rate: 0.96 },
    jordan: { gender: 'male', pitch: 0.90, rate: 0.93 },
    kronikarz: { gender: 'male', pitch: 1.00, rate: 0.98 },
    otton: { gender: 'male', pitch: 0.86, rate: 0.95 },
    chrobry: { gender: 'male', pitch: 0.85, rate: 0.98 },
    rycerz: { gender: 'male', pitch: 0.84, rate: 1.00 },
    wedrowiec: { gender: 'male', pitch: 1.04, rate: 1.02 },
    hero_boy: { gender: 'male', pitch: 1.04, rate: 0.99 }
  };

  const FEM_NOM_SAINTS = new Set([
    'jadwiga', 'kinga', 'anna', 'barbara', 'katarzyna', 'helena',
    'maria', 'urszula', 'zofia', 'elżbieta', 'teresa', 'faustyna',
    'klara', 'agnieszka', 'salomea', 'kunegunda'
  ]);

  const MASC_GEN_SAINTS = new Set([
    'wojciecha', 'stanisława', 'piotra', 'pawła', 'jana', 'marka',
    'jerzego', 'kazimierza', 'floriana', 'jacka', 'mikołaja', 'andrzeja',
    'wacława', 'łukasza', 'mateusza', 'tomasza', 'franciszka', 'antoniego',
    'ignacego', 'maksymiliana', 'alberta', 'jakuba', 'michala', 'michała',
    'stefana', 'klemensa', 'bruna', 'zygmunta', 'krzysztofa', 'tadeusza'
  ]);

  const RULER_ROMAN = {
    nom: { I: 'Pierwszy', II: 'Drugi', III: 'Trzeci', IV: 'Czwarty' },
    gen: { I: 'Pierwszego', II: 'Drugiego', III: 'Trzeciego', IV: 'Czwartego' },
    dat: { I: 'Pierwszemu', II: 'Drugiemu', III: 'Trzeciemu', IV: 'Czwartemu' },
    inst: { I: 'Pierwszym', II: 'Drugim', III: 'Trzecim', IV: 'Czwartym' }
  };

  const RULER_CASE_MAP = {
    mieszko: 'nom', mieszka: 'gen', mieszkowi: 'dat', mieszkiem: 'inst', mieszku: 'inst',
    otton: 'nom', ottona: 'gen', ottonowi: 'dat', ottonem: 'inst', ottonie: 'inst',
    bolesław: 'nom', bolesława: 'gen', bolesławowi: 'dat', bolesławem: 'inst', bolesławie: 'inst',
    władysław: 'nom', władysława: 'gen', władysławowi: 'dat', władysławem: 'inst', władysławie: 'inst',
    kazimierz: 'nom', kazimierza: 'gen', kazimierzowi: 'dat', kazimierzem: 'inst', kazimierzu: 'inst',
    zygmunt: 'nom', zygmunta: 'gen', zygmuntowi: 'dat', zygmuntem: 'inst', zygmuncie: 'inst',
    jan: 'nom', jana: 'gen', janowi: 'dat', janem: 'inst', janie: 'inst',
    henryk: 'nom', henryka: 'gen', henrykowi: 'dat', henrykiem: 'inst', henryku: 'inst',
    stanisław: 'nom', stanisława: 'gen', stanisławowi: 'dat', stanisławem: 'inst', stanisławie: 'inst'
  };

  const RULER_NAMES_PATTERN = Object.keys(RULER_CASE_MAP).join('|');
  const RULER_REGEX = new RegExp(
    '(^|[\\s„"\'(])(' + RULER_NAMES_PATTERN + ')\\s+(IV|III|II|I)(?=$|[\\s.,;:!?)»”"])',
    'gi'
  );

  function getSynth() {
    if (typeof window === 'undefined') return null;
    if (!window.speechSynthesis || typeof window.SpeechSynthesisUtterance !== 'function') {
      return null;
    }
    return window.speechSynthesis;
  }

  function isSupported() {
    return Boolean(getSynth());
  }

  function refreshVoices() {
    const synth = getSynth();
    if (!synth || typeof synth.getVoices !== 'function') {
      cachedVoices = [];
      return cachedVoices;
    }
    try {
      const list = synth.getVoices();
      if (Array.isArray(list)) {
        cachedVoices = list;
      }
    } catch (_) {
      cachedVoices = [];
    }
    return cachedVoices;
  }

  function emitStateChange(isNowSpeaking) {
    for (let i = 0; i < stateListeners.length; i += 1) {
      try {
        stateListeners[i](Boolean(isNowSpeaking));
      } catch (_) {
        // Ignore listener errors
      }
    }
  }

  function setDuck(active) {
    if (HistGame.Audio && typeof HistGame.Audio.setSpeechDuck === 'function') {
      HistGame.Audio.setSpeechDuck(Boolean(active));
    }
  }

  function clampNumber(val, min, max, fallback) {
    if (typeof val !== 'number' || !Number.isFinite(val)) return fallback;
    return Math.max(min, Math.min(max, val));
  }

  function resolveCharacterProfile(npc) {
    const info = npc || {};
    const voiceCfg = info.voice && typeof info.voice === 'object' ? info.voice : {};
    const sprite = String(info.sprite || '').toLowerCase();
    const base = SPRITE_PROFILES[sprite] || { gender: 'male', pitch: 0.98, rate: 0.98 };

    const labelText = (String(info.name || '') + ' ' + String(info.role || '')).toLowerCase();
    const looksFemaleByText = /(księżn|królow|księżnicz|cesarzow|kronikark|dobrawa)/.test(labelText);

    let gender = base.gender;
    if (voiceCfg.gender === 'female' || voiceCfg.gender === 'male') {
      gender = voiceCfg.gender;
    } else if (sprite === 'dobrawa' || sprite === 'hero_girl' || sprite === 'krolowa' || sprite === 'ksiezna') {
      gender = 'female';
    } else if (looksFemaleByText) {
      gender = 'female';
    }

    const defaultPitch = gender === 'female' && base.gender !== 'female' ? 1.09 : base.pitch;
    return {
      gender: gender,
      pitch: clampNumber(voiceCfg.pitch, 0.84, 1.14, defaultPitch),
      rate: clampNumber(voiceCfg.rate, 0.93, 1.03, base.rate),
      voiceName: typeof voiceCfg.voiceName === 'string' ? voiceCfg.voiceName : null
    };
  }

  function pickPolishVoice(gender, preferredName) {
    const voices = refreshVoices();
    if (!voices || voices.length === 0) return null;

    if (preferredName) {
      const target = preferredName.toLowerCase();
      const exact = voices.find((v) => String(v.name || '').toLowerCase() === target);
      if (exact) return exact;
    }

    const polishVoices = voices.filter((v) => /^pl([-_]|$)/i.test(String(v.lang || '')));
    if (polishVoices.length === 0) return null;

    const femRe = /(zosia|paulina|ewa|agnieszka|maja|katarzyna|anna|magda|ola|female|kobieta|google polski)/i;
    const maleRe = /(krzysztof|marek|adam|jacek|jan|piotr|paweł|pawel|tomasz|male|mężczyzna)/i;

    let bestVoice = polishVoices[0];
    let bestScore = -999;

    for (let i = 0; i < polishVoices.length; i += 1) {
      const v = polishVoices[i];
      const name = String(v.name || '');
      let score = 0;

      if (/^pl[-_]PL$/i.test(String(v.lang || ''))) score += 5;
      if (/(natural|online|neural|wavenet|enhanced|premium)/i.test(name)) score += 6;
      if (/google/i.test(name)) score += 3;

      const isFem = femRe.test(name);
      const isMale = maleRe.test(name);

      if (gender === 'female') {
        if (isFem) score += 12;
        if (isMale) score -= 8;
      } else {
        if (isMale) score += 12;
        if (isFem && !/google polski/i.test(name)) score -= 4;
      }

      if (v.default) score += 1;

      if (score > bestScore) {
        bestScore = score;
        bestVoice = v;
      }
    }

    return bestVoice;
  }

  function expandSaintWord(abbr, nextWord) {
    const capitalized = abbr.charAt(0) === 'Ś';
    const w = String(nextWord || '').toLowerCase();
    let stem = 'święty';

    if (FEM_NOM_SAINTS.has(w)) {
      stem = 'święta';
    } else if (MASC_GEN_SAINTS.has(w) || /(ego)$/.test(w)) {
      stem = 'świętego';
    } else if (/(owi)$/.test(w)) {
      stem = 'świętemu';
    } else if (/(em)$/.test(w)) {
      stem = 'świętym';
    } else if (/(ą)$/.test(w)) {
      stem = 'świętą';
    } else if (/(i|y)$/.test(w)) {
      stem = 'świętej';
    }

    if (capitalized) {
      return stem.charAt(0).toUpperCase() + stem.slice(1);
    }
    return stem;
  }

  function prepareSpokenText(rawText) {
    let text = HistGame.resolvePlainText
      ? HistGame.resolvePlainText(rawText)
      : String(rawText == null ? '' : rawText).replace(/\*\*(.+?)\*\*/g, '$1');

    // Usuń samotne wykrzykniki używane jako symbol graficzny w tekście (np. "wykrzyknikami ! nad")
    text = text.replace(/(^|\s)!(?=\s|$)/g, '$1');

    // Rozwiń skrót "św." z dopasowaniem przypadka
    text = text.replace(/(^|[\s„"'(])([Śś]w)\.\s+([A-ZĄĆĘŁŃÓŚŹŻa-ząćęłńóśźż]+)/g, (full, pre, abbr, nextWord) => {
      return pre + expandSaintWord(abbr, nextWord) + ' ' + nextWord;
    });

    // Rozwiń lata "997 r." -> "997 roku" oraz wieki "XVI w." -> "XVI wieku"
    text = text.replace(/(\d{3,4})\s+r\.(?=\s|$|[,;!?)\]])/g, '$1 roku');
    text = text.replace(/\b([IVX]{1,5})\s+w\.(?=\s|$|[,;!?)\]])/g, '$1 wieku');

    // Rozwiń liczebniki porządkowe przy imionach władców (Mieszko I, Mieszka I, Otton III, Bolesław II itd.)
    text = text.replace(RULER_REGEX, (_, pre, ruler, roman) => {
      const kase = RULER_CASE_MAP[ruler.toLowerCase()] || 'nom';
      const word = (RULER_ROMAN[kase] && RULER_ROMAN[kase][roman]) || roman;
      return pre + ruler + ' ' + word;
    });

    return text.replace(/\s+/g, ' ').trim();
  }

  function splitIntoChunks(text, maxLen) {
    const limit = maxLen || 210;
    const clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return [];
    if (clean.length <= limit) return [clean];

    const sentences = clean.match(/[^.!?…]+(?:[.!?…]+|$)/g) || [clean];
    const chunks = [];
    let current = '';

    const pushCurrent = () => {
      if (current.trim()) {
        chunks.push(current.trim());
        current = '';
      }
    };

    for (let i = 0; i < sentences.length; i += 1) {
      const sentence = sentences[i].trim();
      if (!sentence) continue;

      if (sentence.length > limit) {
        pushCurrent();
        const words = sentence.split(/\s+/);
        let part = '';
        for (let w = 0; w < words.length; w += 1) {
          const next = part ? part + ' ' + words[w] : words[w];
          if (next.length > limit && part) {
            chunks.push(part);
            part = words[w];
          } else {
            part = next;
          }
        }
        if (part) chunks.push(part);
        continue;
      }

      const candidate = current ? current + ' ' + sentence : sentence;
      if (candidate.length > limit) {
        pushCurrent();
        current = sentence;
      } else {
        current = candidate;
      }
    }

    pushCurrent();
    return chunks;
  }

  function finishSpeech(token) {
    if (token !== speakToken) return;
    activeUtterance = null;
    speaking = false;
    setDuck(false);
    emitStateChange(false);
  }

  function bindGlobalListeners() {
    if (listenersBound) return;
    listenersBound = true;

    const synth = getSynth();
    if (synth && typeof synth.addEventListener === 'function') {
      synth.addEventListener('voiceschanged', refreshVoices);
    } else if (synth) {
      synth.onvoiceschanged = refreshVoices;
    }

    if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          Speech.stop();
        }
      });
    }

    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      window.addEventListener('pagehide', () => Speech.stop());
      window.addEventListener('beforeunload', () => Speech.stop());
    }
  }

  const Speech = {
    init: function () {
      this.syncFromStorage();
      refreshVoices();
      bindGlobalListeners();
    },

    syncFromStorage: function () {
      voiceEnabled = HistGame.Storage ? HistGame.Storage.isVoiceEnabled() : true;
      if (!voiceEnabled) {
        this.stop();
      }
    },

    isSupported: isSupported,

    isEnabled: function () {
      return voiceEnabled;
    },

    isSpeaking: function () {
      return speaking;
    },

    onStateChange: function (listener) {
      if (typeof listener === 'function') {
        stateListeners.push(listener);
      }
    },

    toggleEnabled: function () {
      if (HistGame.Audio && HistGame.Audio.isMuted()) {
        if (HistGame.Audio.toggleMute) {
          HistGame.Audio.toggleMute();
        }
        voiceEnabled = true;
        if (HistGame.Storage) {
          HistGame.Storage.setVoiceEnabled(true);
        }
        return voiceEnabled;
      }

      voiceEnabled = !voiceEnabled;
      if (HistGame.Storage) {
        HistGame.Storage.setVoiceEnabled(voiceEnabled);
      }
      if (!voiceEnabled) {
        this.stop();
      }
      return voiceEnabled;
    },

    speak: function (rawText, npc, options) {
      const synth = getSynth();
      if (!synth) return false;

      const opts = options || {};
      if (HistGame.Audio && HistGame.Audio.isMuted()) {
        this.stop();
        return false;
      }
      if (!voiceEnabled && !opts.force) {
        this.stop();
        return false;
      }

      const prepared = prepareSpokenText(rawText);
      if (!prepared) {
        this.stop();
        return false;
      }

      const chunks = splitIntoChunks(prepared, 210);
      if (chunks.length === 0) {
        this.stop();
        return false;
      }

      speakToken += 1;
      const myToken = speakToken;
      if (startTimer) {
        clearTimeout(startTimer);
        startTimer = null;
      }

      const profile = resolveCharacterProfile(npc);
      refreshVoices();
      const chosenVoice = pickPolishVoice(profile.gender, profile.voiceName);

      const startChunks = () => {
        if (myToken !== speakToken) return;
        let idx = 0;
        speaking = true;
        setDuck(true);
        emitStateChange(true);

        const nextChunk = () => {
          if (myToken !== speakToken) return;
          if (idx >= chunks.length) {
            finishSpeech(myToken);
            return;
          }

          let utt;
          try {
            utt = new window.SpeechSynthesisUtterance(chunks[idx]);
          } catch (_) {
            finishSpeech(myToken);
            return;
          }

          utt.lang = 'pl-PL';
          if (chosenVoice) utt.voice = chosenVoice;
          utt.pitch = profile.pitch;
          utt.rate = profile.rate;
          utt.volume = 1.0;

          activeUtterance = utt;
          utt.onend = () => {
            if (myToken !== speakToken) return;
            idx += 1;
            nextChunk();
          };
          utt.onerror = () => {
            finishSpeech(myToken);
          };

          try {
            synth.speak(utt);
          } catch (_) {
            finishSpeech(myToken);
          }
        };

        nextChunk();
      };

      const needsCancel = Boolean(synth.speaking || synth.pending || activeUtterance || speaking);
      activeUtterance = null;

      if (needsCancel) {
        try {
          synth.cancel();
        } catch (_) {
          // Ignore cancel errors
        }
        startTimer = setTimeout(() => {
          startTimer = null;
          startChunks();
        }, 40);
      } else {
        startChunks();
      }

      return true;
    },

    stop: function () {
      speakToken += 1;
      if (startTimer) {
        clearTimeout(startTimer);
        startTimer = null;
      }
      const wasActive = speaking || Boolean(activeUtterance);
      activeUtterance = null;
      speaking = false;
      setDuck(false);

      const synth = getSynth();
      if (synth) {
        try {
          synth.cancel();
        } catch (_) {
          // Ignore cancel errors
        }
      }

      if (wasActive) {
        emitStateChange(false);
      }
    },

    prepareSpokenText: prepareSpokenText,
    resolveCharacterProfile: resolveCharacterProfile,
    pickPolishVoice: pickPolishVoice,
    splitIntoChunks: splitIntoChunks
  };

  HistGame.Speech = Speech;
})();
