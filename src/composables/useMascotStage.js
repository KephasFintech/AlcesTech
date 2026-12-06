import { ref, watch } from 'vue';
import { useMascotAudio } from '@/composables/useMascotAudio';
import { useNavigation } from '@/composables/useNavigation';

const mascotAnimation = ref('wave_goodbye_02');
const autoReturnIdle = ref(true);
const reactionKey = ref(0);
const isSpeaking = ref(false);
const dialogueTag = ref('Alces Tech');
const dialogueText = ref(
  '¡Hola! Soy Alcito, tu asistente en Alces Tech. Estoy aquí para acompañarte paso a paso y ayudarte a dar forma a la solución ideal para tu negocio.'
);
const isTourActive = ref(false);
const miniBubbleSignal = ref(0);
const isLiftingWhatsApp = ref(false);
const handScreenPos = ref(null);

const salesPitches = [
  {
    anim: 'hablando',
    tag: 'Cotiza en 24h',
    text: '¿Listo para automatizar tu negocio? Escríbenos hoy y recibe tu diagnóstico técnico.',
  },
  {
    anim: 'clap',
    tag: 'Sin intermediarios',
    text: 'De la idea al servidor en producción con avances semanales. ¿Arrancamos tu proyecto?',
  },
  {
    anim: 'hablando',
    tag: 'Agentes con IA',
    text: '¿Quieres un asistente de ventas 24/7 en tu WhatsApp? Lo conectamos directo a tu inventario.',
  },
  {
    anim: 'clap',
    tag: 'Rendimiento real',
    text: '¿Tu sistema actual va lento o se cae? Lo optimizamos sin facturas infladas en la nube.',
  },
  {
    anim: 'hablando',
    tag: 'Hablemos hoy',
    text: 'Entrega total de código y servidores listos para escalar. Dale a WhatsApp y cotizamos.',
  },
];

let pitchIndex = 0;
let speechSeq = 0;
let followUpTimer = null;
let tourTimer = null;
let initialized = false;

export function useMascotStage() {
  const { isSoundEnabled, speak, stopSpeaking, playPokeSound } = useMascotAudio();
  const { currentPage, navigateTo } = useNavigation();

  const nextSalesPitch = (shouldSpeak = false) => {
    const pitch = salesPitches[pitchIndex % salesPitches.length];
    pitchIndex += 1;
    speakDialogue(pitch.text, pitch.tag, pitch.anim, shouldSpeak);
    return pitch;
  };

  const setMascotAnim = (anim, keepLooping = false) => {
    autoReturnIdle.value = !keepLooping;
    mascotAnimation.value = anim;
    reactionKey.value += 1;
  };

  const speakDialogue = (text, tag = 'Alces Tech', introAnim = 'hablando', shouldSpeak = true) => {
    const mySeq = ++speechSeq;

    if (followUpTimer) {
      clearTimeout(followUpTimer);
      followUpTimer = null;
    }

    dialogueText.value = text;
    dialogueTag.value = tag;
    if (shouldSpeak) {
      miniBubbleSignal.value += 1;
    }

    if (introAnim === 'hablando') {
      if (shouldSpeak && isSoundEnabled.value) {
        isSpeaking.value = true;
        setMascotAnim('hablando', true);
        speak(text, {
          onEnd: () => {
            if (mySeq !== speechSeq) return;
            isSpeaking.value = false;
            setMascotAnim('idle', false);
          },
        });
      } else {
        setMascotAnim('hablando', false);
      }
      return;
    }

    setMascotAnim(introAnim, introAnim === 'depressed');

    if (shouldSpeak && isSoundEnabled.value) {
      isSpeaking.value = true;
      speak(text, {
        onStart: () => {
          if (mySeq !== speechSeq) return;
          if (introAnim === 'clap' || introAnim === 'agree') {
            followUpTimer = setTimeout(() => {
              if (mySeq === speechSeq && isSpeaking.value) {
                setMascotAnim('hablando', true);
              }
            }, 1100);
          }
        },
        onEnd: () => {
          if (mySeq !== speechSeq) return;
          isSpeaking.value = false;
          if (introAnim !== 'depressed') {
            setMascotAnim('idle', false);
          }
        },
      });
    }
  };

  const previewDialogue = (text, tag) => {
    // Never interrupt Alcito while he is actively speaking
    if (
      isSpeaking.value ||
      (typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis.speaking)
    ) {
      return;
    }
    dialogueTag.value = tag;
    dialogueText.value = text;
    if (mascotAnimation.value === 'idle') {
      setMascotAnim('hablando', false);
    }
  };

  const stopTour = () => {
    isTourActive.value = false;
    if (tourTimer) {
      clearTimeout(tourTimer);
      tourTimer = null;
    }
    stopSpeaking();
  };

  const runTourStep = (pages, idx) => {
    if (!isTourActive.value || idx >= pages.length) {
      isTourActive.value = false;
      return;
    }

    const pageId = pages[idx];
    const pitch = salesPitches[idx % salesPitches.length];
    navigateTo(pageId);

    dialogueTag.value = pitch.tag;
    dialogueText.value = pitch.text;
    setMascotAnim(pitch.anim, true);

    const advance = () => {
      if (!isTourActive.value) return;
      tourTimer = setTimeout(() => {
        runTourStep(pages, idx + 1);
      }, 900);
    };

    if (isSoundEnabled.value) {
      isSpeaking.value = true;
      const started = speak(pitch.text, {
        onEnd: () => {
          isSpeaking.value = false;
          setMascotAnim('idle', false);
          advance();
        },
      });
      if (!started) {
        tourTimer = setTimeout(() => runTourStep(pages, idx + 1), 4600);
      }
    } else {
      tourTimer = setTimeout(() => runTourStep(pages, idx + 1), 4600);
    }
  };

  const startTour = () => {
    stopTour();
    playPokeSound();
    isTourActive.value = true;
    runTourStep(['servicios', 'nosotros', 'contacto'], 0);
  };

  if (!initialized) {
    initialized = true;
    watch(currentPage, (page) => {
      if (isTourActive.value) return;
      if (page === 'inicio') {
        dialogueTag.value = 'Alces Tech';
        dialogueText.value =
          '¡Qué gusto tenerte de vuelta! Soy Alcito; dime qué necesita tu negocio en el arco o en las bases rápidas y lo estructuramos juntos.';
        setMascotAnim('wave_goodbye_02', false);
      } else {
        nextSalesPitch(false);
      }
    });
  }

  return {
    mascotAnimation,
    autoReturnIdle,
    reactionKey,
    isSpeaking,
    dialogueTag,
    dialogueText,
    isTourActive,
    miniBubbleSignal,
    isLiftingWhatsApp,
    handScreenPos,
    speakDialogue,
    previewDialogue,
    nextSalesPitch,
    startTour,
    stopTour,
  };
}
