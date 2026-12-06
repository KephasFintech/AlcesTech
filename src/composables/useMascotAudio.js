import { ref } from 'vue';

const isSoundEnabled = ref(true);
const hasUserInteracted = ref(false);
let audioCtx = null;
let lockedVoice = null;
let fallbackLocalVoice = null;
let currentUtterance = null;
let pendingSpeakTimer = null;
let speakToken = 0;

if (typeof window !== 'undefined') {
  const markInteracted = () => {
    hasUserInteracted.value = true;
  };
  window.addEventListener('pointerdown', markInteracted, { once: true, passive: true });
  window.addEventListener('keydown', markInteracted, { once: true, passive: true });
}

const MALE_VOICE_HINTS = [
  'pablo',
  'raul',
  'raúl',
  'jorge',
  'alvaro',
  'álvaro',
  'diego',
  'tomas',
  'tomás',
  'emilio',
  'alonso',
  'dario',
  'darío',
  'enrique',
  'carlos',
  'male',
  'hombre',
];

const isNaturalVoice = (v) =>
  /natural|online|neural|google/i.test(v.name);

const isMaleVoice = (v) =>
  MALE_VOICE_HINTS.some((hint) => v.name.toLowerCase().includes(hint));

const pickBestVoice = (voices) => {
  const spanishVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('es'));
  if (!spanishVoices.length) return null;

  // 1. Friendly male Natural/Online Spanish voice (best quality)
  const naturalMale = spanishVoices.find((v) => isNaturalVoice(v) && isMaleVoice(v));
  if (naturalMale) return naturalMale;

  // 2. Any Natural/Online Spanish voice (sounds far warmer than offline voices)
  const anyNatural = spanishVoices.find((v) => isNaturalVoice(v));
  if (anyNatural) return anyNatural;

  // 3. Offline male Spanish voice
  const offlineMale = spanishVoices.find((v) => isMaleVoice(v));
  if (offlineMale) return offlineMale;

  // 4. Deterministic fallback
  return spanishVoices[0];
};

const resolveLockedVoice = () => {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return lockedVoice;

  const spanishVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('es'));
  const localSpanish = spanishVoices.filter((v) => v.localService);
  if (!fallbackLocalVoice && localSpanish.length) {
    fallbackLocalVoice =
      localSpanish.find((v) => isMaleVoice(v)) || localSpanish[0];
  }

  const best = pickBestVoice(voices);
  if (!lockedVoice) {
    lockedVoice = best;
  } else if (!isNaturalVoice(lockedVoice) && best && isNaturalVoice(best)) {
    // Allow a single one-time upgrade from offline -> Natural voice when voices finish loading
    lockedVoice = best;
  }
  return lockedVoice;
};

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  resolveLockedVoice();
  window.speechSynthesis.addEventListener('voiceschanged', () => {
    resolveLockedVoice();
  });
}

const getAudioContext = () => {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
};

const playTone = (freq, startOffset, duration, type = 'sine', volume = 0.08) => {
  if (!isSoundEnabled.value) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
};

export function useMascotAudio() {
  const playAddSound = () => {
    // Cheerful ascending Duolingo-style chime
    playTone(587.33, 0, 0.14, 'triangle', 0.09); // D5
    playTone(880.0, 0.09, 0.22, 'triangle', 0.09); // A5
  };

  const playPresetSound = () => {
    playTone(523.25, 0, 0.12, 'triangle', 0.08); // C5
    playTone(659.25, 0.08, 0.14, 'triangle', 0.08); // E5
    playTone(783.99, 0.16, 0.22, 'triangle', 0.09); // G5
  };

  const playRemoveSound = () => {
    playTone(440, 0, 0.12, 'sine', 0.07);
    playTone(349.23, 0.08, 0.16, 'sine', 0.06);
  };

  const playEmptySound = () => {
    playTone(392, 0, 0.16, 'sine', 0.07);
    playTone(311.13, 0.14, 0.28, 'sine', 0.07);
  };

  const playPokeSound = () => {
    playTone(659.25, 0, 0.1, 'triangle', 0.07);
    playTone(783.99, 0.07, 0.14, 'triangle', 0.07);
  };

  const cleanTextForSpeech = (text) =>
    String(text || '')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // [texto](url) -> texto
      .replace(/[*_`~#>]+/g, '') // strip markdown asterisks, underscores, headers, backticks
      .replace(/^\s*[-•·]\s+/gm, '') // strip bullet prefixes
      .replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, '')
      .replace(/\s+/g, ' ')
      .trim();

  const stopSpeaking = () => {
    speakToken += 1;
    if (pendingSpeakTimer) {
      clearTimeout(pendingSpeakTimer);
      pendingSpeakTimer = null;
    }
    currentUtterance = null;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const speak = (text, { onStart, onEnd } = {}) => {
    if (!isSoundEnabled.value) {
      onEnd?.();
      return false;
    }
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      onEnd?.();
      return false;
    }

    const clean = cleanTextForSpeech(text);
    if (!clean) {
      onEnd?.();
      return false;
    }

    const myToken = ++speakToken;
    if (pendingSpeakTimer) {
      clearTimeout(pendingSpeakTimer);
      pendingSpeakTimer = null;
    }

    const synth = window.speechSynthesis;
    const wasBusy = synth.speaking || synth.pending;
    synth.cancel();
    if (synth.paused) {
      synth.resume();
    }

    const dispatch = (useFallbackVoice = false) => {
      if (myToken !== speakToken || !isSoundEnabled.value) return;

      const utterance = new SpeechSynthesisUtterance(clean);
      const voice = useFallbackVoice ? fallbackLocalVoice : resolveLockedVoice();

      if (voice) {
        utterance.voice = voice;
        utterance.lang = voice.lang;
      } else {
        utterance.lang = 'es-ES';
      }

      utterance.rate = 1.02;
      utterance.pitch = 1.05;
      utterance.volume = 0.92;

      // Retain strong reference to prevent Chrome GC from killing mid-speech
      currentUtterance = utterance;

      utterance.onstart = () => {
        if (myToken !== speakToken) return;
        onStart?.();
      };

      utterance.onend = () => {
        if (myToken !== speakToken) return;
        currentUtterance = null;
        onEnd?.();
      };

      utterance.onerror = (event) => {
        if (myToken !== speakToken) return;
        currentUtterance = null;
        const err = event?.error || '';
        // If an online/remote voice fails (not a manual cancel), retry once with a local voice
        if (
          !useFallbackVoice &&
          err !== 'canceled' &&
          err !== 'interrupted' &&
          fallbackLocalVoice &&
          fallbackLocalVoice !== voice
        ) {
          dispatch(true);
          return;
        }
        onEnd?.();
      };

      if (synth.paused) {
        synth.resume();
      }
      synth.speak(utterance);
    };

    // Chrome on Windows silently drops speak() if called synchronously right after cancel()
    if (wasBusy) {
      pendingSpeakTimer = setTimeout(() => {
        pendingSpeakTimer = null;
        dispatch(false);
      }, 55);
    } else {
      dispatch(false);
    }

    return true;
  };

  const toggleSound = () => {
    hasUserInteracted.value = true;
    isSoundEnabled.value = !isSoundEnabled.value;
    if (!isSoundEnabled.value) {
      stopSpeaking();
    } else {
      playPokeSound();
    }
  };

  return {
    isSoundEnabled,
    hasUserInteracted,
    toggleSound,
    speak,
    stopSpeaking,
    playAddSound,
    playPresetSound,
    playRemoveSound,
    playEmptySound,
    playPokeSound,
  };
}
