(function () {
  'use strict';

  const HistGame = window.HistGame;

  let voiceEnabled = true;
  let speaking = false;
  let speakToken = 0;
  let startTimer = null;
  let voicesWaitCleanup = null;
  let activeUtterance = null;
  let cachedVoices = [];
  let listenersBound = false;
  const stateListeners = [];
  const voicesListeners = [];

  const SPRITE_PROFILES = {
    dobrawa: { gender: 'female', pitch: 1.10, rate: 0.98 },
    hero_girl: { gender: 'female', pitch: 1.08, rate: 0.99 },
    mieszko: { gender: 'male', pitch: 0.92, fallbackMalePitch: 0.60, rate: 0.96 },
    jordan: { gender: 'male', pitch: 0.94, fallbackMalePitch: 0.62, rate: 0.93 },
    kronikarz: { gender: 'male', pitch: 1.00, fallbackMalePitch: 0.66, rate: 0.98 },
    otton: { gender: 'male', pitch: 0.90, fallbackMalePitch: 0.58, rate: 0.95 },
    chrobry: { gender: 'male', pitch: 0.89, fallbackMalePitch: 0.56, rate: 0.98 },
    rycerz: { gender: 'male', pitch: 0.88, fallbackMalePitch: 0.55, rate: 1.00 },
    wedrowiec: { gender: 'male', pitch: 1.04, fallbackMalePitch: 0.70, rate: 1.02 },
    hero_boy: { gender: 'male', pitch: 1.04, fallbackMalePitch: 0.68, rate: 0.99 }
  };

  const FEMALE_TAG_RE = /(?:^|[^a-z])female(?:[^a-z]|$)|kobiet|żeńsk|zensk|pl\+f\d|google\s*polski/i;
  const MALE_TAG_RE = /(?:^|[^a-z])male(?:[^a-z]|$)|mężczyzn|męsk|mesk|pl\+m\d/i;

  const FEMALE_CODE_RE = /pl[-_]pl[-_]x[-_](zpd|oda|afb)(?:[^a-z0-9]|$)|pl[-_]pl[-_](?:wavenet|standard|neural2)[-_](?:a|d|e|f)(?:[^a-z0-9]|$)/i;
  const MALE_CODE_RE = /pl[-_]pl[-_]x[-_](bmg|jmk)(?:[^a-z0-9]|$)|pl[-_]pl[-_](?:wavenet|standard|neural2)[-_](?:b|c|g)(?:[^a-z0-9]|$)/i;

  const FEMALE_NAME_RE = /(?:^|[^a-ząćęłńóśźż])(zofia|zosia|paulina|ewa|agnieszka|maja|katarzyna|anna|magda|magdalena|ola|alicja|monika|karolina|natalia|barbara|maria|joanna|ania|shelley|sandy|flo|grandma)(?=[^a-ząćęłńóśźż]|$)/i;
  const MALE_NAME_RE = /(?:^|[^a-ząćęłńóśźż])(marek|krzysztof|adam|jacek|jan|piotr|paweł|pawel|tomasz|michał|michal|jakub|marcin|wojciech|robert|kamil|bartosz|maciej|łukasz|lukasz|andrzej|cezary|natan|reed|eddy|rocko|grandpa)(?=[^a-ząćęłńóśźż]|$)/i;

  const ELOQUENCE_NOVELTY_RE = /(?:^|[^a-z])(reed|eddy|rocko|grandpa|shelley|sandy|flo|grandma)(?=[^a-z]|$)/i;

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

  function emitVoicesChange() {
    for (let i = 0; i < voicesListeners.length; i += 1) {
      try {
        voicesListeners[i]();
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

  function classifyVoiceGender(voice) {
    if (!voice) return 'unknown';
    const name = String(voice.name || voice.voiceURI || '');
    if (!name) return 'unknown';

    if (FEMALE_TAG_RE.test(name)) return 'female';
    if (MALE_TAG_RE.test(name)) return 'male';

    if (FEMALE_CODE_RE.test(name)) return 'female';
    if (MALE_CODE_RE.test(name)) return 'male';

    if (FEMALE_NAME_RE.test(name)) return 'female';
    if (MALE_NAME_RE.test(name)) return 'male';

    return 'unknown';
  }

  function resolveCharacterProfile(npc) {
    const info = npc || {};
    const voiceCfg = info.voice && typeof info.voice === 'object' ? info.voice : {};
    const sprite = String(info.sprite || '').toLowerCase();
    const base = SPRITE_PROFILES[sprite] || {
      gender: 'male',
      pitch: 0.98,
      fallbackMalePitch: 0.64,
      rate: 0.98
    };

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
    const defaultFallbackMalePitch = gender === 'male' ? base.fallbackMalePitch || 0.62 : defaultPitch;
    return {
      gender: gender,
      pitch: clampNumber(voiceCfg.pitch, 0.50, 1.35, defaultPitch),
      fallbackMalePitch: clampNumber(voiceCfg.fallbackMalePitch, 0.45, 0.95, defaultFallbackMalePitch),
      rate: clampNumber(voiceCfg.rate, 0.85, 1.15, base.rate),
      voiceName: typeof voiceCfg.voiceName === 'string' ? voiceCfg.voiceName : null
    };
  }

  function getPolishVoiceObjects() {
    const voices = refreshVoices();
    if (!voices || voices.length === 0) return [];
    return voices.filter((v) => /^pl([-_]|$)/i.test(String(v.lang || '')));
  }

  function hasNativePolishVoice(gender) {
    const polishVoices = getPolishVoiceObjects();
    return polishVoices.some((v) => classifyVoiceGender(v) === gender);
  }

  function pickPolishVoice(gender, preferredName) {
    const voices = refreshVoices();
    if (!voices || voices.length === 0) return null;

    const storedPref = HistGame.Storage && typeof HistGame.Storage.getPreferredVoice === 'function'
      ? HistGame.Storage.getPreferredVoice(gender)
      : '';
    const effectivePref = preferredName || storedPref || null;

    if (effectivePref) {
      const target = String(effectivePref).toLowerCase();
      const exact = voices.find((v) => String(v.name || '').toLowerCase() === target);
      if (exact) return exact;
    }

    const polishVoices = voices.filter((v) => /^pl([-_]|$)/i.test(String(v.lang || '')));
    if (polishVoices.length === 0) return null;

    const hasNativeMale = polishVoices.some((v) => classifyVoiceGender(v) === 'male');

    let bestVoice = polishVoices[0];
    let bestScore = -9999;

    for (let i = 0; i < polishVoices.length; i += 1) {
      const v = polishVoices[i];
      const name = String(v.name || '');
      const vGender = classifyVoiceGender(v);
      let score = 0;

      if (vGender === gender) {
        score += 50;
      } else if (vGender !== 'unknown') {
        score -= 25;
      }

      if (/^pl[-_]PL$/i.test(String(v.lang || ''))) score += 5;
      if (/(natural|online|neural|wavenet|enhanced|premium)/i.test(name)) score += 12;
      if (ELOQUENCE_NOVELTY_RE.test(name)) score -= 4;

      if (gender === 'male' && !hasNativeMale) {
        if (v.localService === true) score += 20;
        if (/google/i.test(name) || v.localService === false) score -= 18;
      } else if (gender === 'female') {
        if (/google\s*polski/i.test(name)) score += 6;
      }

      if (v.default) score += 1;

      if (score > bestScore) {
        bestScore = score;
        bestVoice = v;
      }
    }

    return bestVoice;
  }

  function getPolishVoices() {
    return getPolishVoiceObjects().map((v) => ({
      name: String(v.name || ''),
      lang: String(v.lang || ''),
      localService: Boolean(v.localService),
      gender: classifyVoiceGender(v),
      default: Boolean(v.default)
    }));
  }

  function getSelectedVoiceInfo(gender) {
    const voice = pickPolishVoice(gender);
    return {
      voice: voice,
      isNativeGenderMatch: Boolean(voice && classifyVoiceGender(voice) === gender)
    };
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

  function clearPendingTimers() {
    if (startTimer) {
      clearTimeout(startTimer);
      startTimer = null;
    }
    if (voicesWaitCleanup) {
      voicesWaitCleanup();
      voicesWaitCleanup = null;
    }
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
    const handleVoicesChanged = () => {
      refreshVoices();
      emitVoicesChange();
    };
    if (synth && typeof synth.addEventListener === 'function') {
      synth.addEventListener('voiceschanged', handleVoicesChanged);
    } else if (synth) {
      synth.onvoiceschanged = handleVoicesChanged;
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

    onVoicesChange: function (listener) {
      if (typeof listener === 'function') {
        voicesListeners.push(listener);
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
      clearPendingTimers();

      const profile = resolveCharacterProfile(npc);

      const startChunks = () => {
        if (myToken !== speakToken) return;
        const chosenVoice = pickPolishVoice(profile.gender, profile.voiceName);
        const isMaleFallback = profile.gender === 'male' && classifyVoiceGender(chosenVoice) !== 'male';
        const effectivePitch = isMaleFallback ? profile.fallbackMalePitch : profile.pitch;
        const effectiveRate = isMaleFallback ? Math.max(0.88, profile.rate * 0.96) : profile.rate;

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
          utt.pitch = effectivePitch;
          utt.rate = effectiveRate;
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
      }

      const launchAfterVoices = () => {
        if (myToken !== speakToken) return;
        const currentVoices = refreshVoices();
        if (currentVoices.length > 0) {
          startChunks();
          return;
        }
        let settled = false;
        const finishWait = () => {
          if (settled) return;
          settled = true;
          if (voicesWaitCleanup) {
            voicesWaitCleanup();
            voicesWaitCleanup = null;
          }
          startChunks();
        };
        const timer = setTimeout(finishWait, 180);
        const onVoicesReady = () => {
          if (refreshVoices().length > 0) {
            finishWait();
          }
        };
        if (typeof synth.addEventListener === 'function') {
          synth.addEventListener('voiceschanged', onVoicesReady);
        }
        voicesWaitCleanup = () => {
          clearTimeout(timer);
          if (typeof synth.removeEventListener === 'function') {
            synth.removeEventListener('voiceschanged', onVoicesReady);
          }
        };
      };

      if (needsCancel) {
        startTimer = setTimeout(() => {
          startTimer = null;
          launchAfterVoices();
        }, 40);
      } else {
        launchAfterVoices();
      }

      return true;
    },

    stop: function () {
      speakToken += 1;
      clearPendingTimers();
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
    classifyVoiceGender: classifyVoiceGender,
    pickPolishVoice: pickPolishVoice,
    getPolishVoices: getPolishVoices,
    hasNativePolishVoice: hasNativePolishVoice,
    getSelectedVoiceInfo: getSelectedVoiceInfo,
    splitIntoChunks: splitIntoChunks
  };

  HistGame.Speech = Speech;
})();
