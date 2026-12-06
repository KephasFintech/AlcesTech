<script setup>
import { ref, watch, nextTick, onMounted, onUnmounted, defineAsyncComponent } from 'vue';
import { builderModules } from '@/data/portfolio';
import { useProjectBuilder } from '@/composables/useProjectBuilder';
import { useMascotAudio } from '@/composables/useMascotAudio';
import { useMascotStage } from '@/composables/useMascotStage';
import { useNavigation } from '@/composables/useNavigation';
import { useAlcitoChat } from '@/composables/useAlcitoChat';

const AlcesMascot3D = defineAsyncComponent(() =>
  import('@/components/AlcesMascot3D.vue')
);

const props = defineProps({
  mini: {
    type: Boolean,
    default: false,
  },
});

const { selectedModules, isCartOpen, isSelected, toggleModule, openWhatsAppOrCart } = useProjectBuilder();
const {
  isSoundEnabled,
  hasUserInteracted,
  toggleSound,
  playAddSound,
  playRemoveSound,
  playEmptySound,
  playPokeSound,
} = useMascotAudio();
const {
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
} = useMascotStage();
const { currentPage } = useNavigation();
const { chatHistory, isThinking, showWhatsAppShortcut, askAlcito } = useAlcitoChat();

const chatInput = ref('');
const explainMode = ref(false);
let lastDialogueAt = Date.now();

const toggleExplainMode = () => {
  explainMode.value = !explainMode.value;
  playPokeSound();
  if (explainMode.value) {
    speakDialogue(
      'Modo explicación activo. Toca cualquier círculo del arco y te explico cómo ayuda a tu negocio.',
      'Modo Explicar',
      'hablando'
    );
  } else {
    speakDialogue(
      'Listo, ahora al tocar los círculos los sumas o quitas de tu proyecto.',
      'Alces Tech',
      'agree'
    );
  }
};

const onChatSubmit = async () => {
  const q = chatInput.value.trim();
  if (!q || isThinking.value) return;
  chatInput.value = '';
  await askAlcito(q);
};

const stageRef = ref(null);
const coreRef = ref(null);
const btnRefs = ref({});
const isMobile = ref(
  typeof window !== 'undefined' ? window.matchMedia('(max-width: 991px)').matches : false
);
const baseOffset = ref({ x: 140, y: 285, rimNodes: [] });
const ambientConduits = ref([]);
const persistentConduits = ref([]);
const energyFlows = ref([]);
const surgeKey = ref(0);
const showMiniBubble = ref(false);
const isMobilePeeking = ref(false);
const waChoreoPhase = ref('home'); // 'home' | 'to-wa' | 'lifting' | 'returning'
const miniFacingY = ref(null);
let flowSeq = 0;
let homePokeIndex = 0;
let autoPitchInterval = null;
let miniHideTimer = null;
let mobilePeekIntroTimer = null;
let waChoreoTimers = [];
let waChoreoInterval = null;
let stageResizeObserver = null;
let mobileMql = null;
let onMobileChange = null;

const clearWaChoreo = (resetToIdle = false) => {
  const wasActive = waChoreoPhase.value !== 'home';
  waChoreoTimers.forEach((t) => clearTimeout(t));
  waChoreoTimers = [];
  isLiftingWhatsApp.value = false;
  handScreenPos.value = null;
  waChoreoPhase.value = 'home';
  miniFacingY.value = null;
  if (resetToIdle && (wasActive || mascotAnimation.value === 'run' || mascotAnimation.value === 'lift')) {
    speakDialogue('¡Excelente! Completa tus datos y te respondemos por WhatsApp.', 'Alces Tech', 'idle', false);
  }
};

const runWhatsAppLiftChoreo = () => {
  if (!props.mini || isMobile.value || isTourActive.value || isCartOpen.value) return;
  if (waChoreoPhase.value !== 'home') return;

  clearWaChoreo();
  showMiniBubble.value = false;

  // Phase 1: Turn right & run across to the WhatsApp button
  waChoreoPhase.value = 'to-wa';
  miniFacingY.value = 1.25;
  speakDialogue('¡Allá voy por WhatsApp!', 'Alcito', 'run', false);

  waChoreoTimers.push(
    setTimeout(() => {
      if (!props.mini || isCartOpen.value) {
        clearWaChoreo();
        return;
      }
      // Phase 2: Face right toward the WhatsApp button so his hands reach right onto it
      waChoreoPhase.value = 'lifting';
      miniFacingY.value = 1.05;
      speakDialogue(
        '¡Aquí tienes WhatsApp! Toca el botón verde y cotizamos tu proyecto.',
        'Atención directa',
        'lift',
        false
      );

      // Lock the green WhatsApp button directly to Alcito's 3D hands as he grabs and lifts
      waChoreoTimers.push(
        setTimeout(() => {
          if (waChoreoPhase.value === 'lifting' && !isCartOpen.value) {
            isLiftingWhatsApp.value = true;
            miniFacingY.value = 0.25;
            flashMiniBubble(3400);
          }
        }, 850)
      );

      // Phase 3: Gently release button back to its spot, then turn left & run back home
      waChoreoTimers.push(
        setTimeout(() => {
          isLiftingWhatsApp.value = false;
          handScreenPos.value = null;
          showMiniBubble.value = false;

          waChoreoTimers.push(
            setTimeout(() => {
              if (!props.mini || isCartOpen.value) {
                clearWaChoreo();
                return;
              }
              waChoreoPhase.value = 'returning';
              miniFacingY.value = -1.25;
              speakDialogue('¡Volviendo a mi puesto!', 'Alcito', 'run', false);

              waChoreoTimers.push(
                setTimeout(() => {
                  waChoreoPhase.value = 'home';
                  miniFacingY.value = null;
                  speakDialogue(
                    '¿Listo para arrancar? Toca cualquier servicio o escríbenos por WhatsApp.',
                    'Alces Tech',
                    'idle',
                    false
                  );
                }, 1900)
              );
            }, 600)
          );
        }, 4700)
      );
    }, 1900)
  );
};

const setBtnRef = (id, el) => {
  if (el) btnRefs.value[id] = el;
};

const getBaseInStage = () => {
  const stageEl = stageRef.value;
  const coreEl = coreRef.value;
  if (!stageEl || !coreEl) return null;
  const stageRect = stageEl.getBoundingClientRect();
  const coreRect = coreEl.getBoundingClientRect();
  const offsetX = coreRect.left - stageRect.left;
  const offsetY = coreRect.top - stageRect.top;

  return {
    x: offsetX + baseOffset.value.x,
    y: offsetY + baseOffset.value.y,
    w: stageRect.width,
    h: stageRect.height,
    rimNodes: (baseOffset.value.rimNodes || []).map((n) => ({
      angle: n.angle,
      x: offsetX + n.x,
      y: offsetY + n.y,
    })),
  };
};

const computeAmbientConduits = () => {
  // Ambient 3D floor metadata fibers are now rendered natively inside Three.js in true 3D perspective!
  ambientConduits.value = [];
};

const computeConduitPath = (btnEl) => {
  const stageEl = stageRef.value;
  const base = getBaseInStage();
  if (!stageEl || !base || !btnEl) return null;

  const stageRect = stageEl.getBoundingClientRect();
  const btnRect = btnEl.getBoundingClientRect();

  const fromX = btnRect.left - stageRect.left + btnRect.width / 2;
  const fromY = btnRect.top - stageRect.top + btnRect.height / 2;

  // Snap to the exact nearest right-side outer rim node of the 3D wheel!
  let targetX = base.x;
  let targetY = base.y;
  if (base.rimNodes.length) {
    let best = base.rimNodes[0];
    let bestDist = Infinity;
    for (const node of base.rimNodes) {
      if (node.x >= base.x - 10) {
        const d = Math.hypot(node.x - fromX, node.y - fromY);
        if (d < bestDist) {
          bestDist = d;
          best = node;
        }
      }
    }
    targetX = best.x;
    targetY = best.y;
  }

  const elbowX = fromX - 50;
  const elbowY = fromY;
  const elbow2X = targetX + 34;
  const elbow2Y = targetY;

  return {
    d: `M ${fromX.toFixed(1)} ${fromY.toFixed(1)} L ${elbowX.toFixed(1)} ${elbowY.toFixed(1)} L ${elbow2X.toFixed(1)} ${elbow2Y.toFixed(1)} L ${targetX.toFixed(1)} ${targetY.toFixed(1)}`,
    fromX,
    fromY,
    toX: targetX,
    toY: targetY,
  };
};

const updatePersistentConduits = () => {
  computeAmbientConduits();
  if (props.mini || isMobile.value || currentPage.value !== 'inicio') {
    persistentConduits.value = [];
    return;
  }
  const paths = [];
  for (const mod of selectedModules.value) {
    const btnEl = btnRefs.value[mod.id];
    const geom = computeConduitPath(btnEl);
    if (geom) {
      paths.push({ id: mod.id, ...geom });
    }
  }
  persistentConduits.value = paths;
};

const onBasePosition = (pos) => {
  baseOffset.value = pos;
  nextTick(() => updatePersistentConduits());
};

watch(
  () => [selectedModules.value.map((m) => m.id).join(','), props.mini, isMobile.value, currentPage.value],
  async () => {
    await nextTick();
    updatePersistentConduits();
  }
);

const homeGuideLines = [
  'Toca cualquier botón del arco de la derecha para agregar o quitar módulos de tu proyecto.',
  '¿Aún no sabes bien qué necesita tu negocio? Toca "No sé aún · Agendar cita" a la izquierda y lo definimos juntos en una reunión breve.',
  'Si prefieres ir rápido, usa una de las combinaciones listas a la izquierda y yo armo tu proyecto al instante.',
  'Cada opción que marques se guarda automáticamente en el carrito verde de abajo a la derecha.',
  'Pasa el cursor sobre cada círculo del arco y te explico en una frase sencilla para qué sirve.',
  'Si quieres silenciar mi voz o volver a escucharme, usa el botón de altavoz aquí arriba en la burbuja.',
  'Cuando estés listo, toca WhatsApp, coloca tu nombre y tipo de negocio, y te enviamos la ruta técnica.',
];

const flashMiniBubble = (durationMs = 6000) => {
  showMiniBubble.value = true;
  if (props.mini && isMobile.value) {
    isMobilePeeking.value = true;
  }
  if (miniHideTimer) clearTimeout(miniHideTimer);
  miniHideTimer = setTimeout(() => {
    if (!isTourActive.value) {
      showMiniBubble.value = false;
      isMobilePeeking.value = false;
    }
  }, durationMs);
};

watch(miniBubbleSignal, () => {
  if (props.mini) {
    flashMiniBubble(8500);
  }
});

watch(
  () => [props.mini, isMobile.value, currentPage.value],
  ([isMini, mobile]) => {
    if (mobilePeekIntroTimer) clearTimeout(mobilePeekIntroTimer);
    isMobilePeeking.value = false;
    clearWaChoreo(true);
    if (isMini && mobile) {
      // Peek in briefly 4.5s after opening an inner page on mobile
      mobilePeekIntroTimer = setTimeout(() => {
        if (!isTourActive.value && props.mini && isMobile.value) {
          nextSalesPitch(false);
          flashMiniBubble(5500);
        }
      }, 4500);
    } else if (isMini && !mobile) {
      // Desktop inner page: run over and proudly lift the WhatsApp button shortly after entering
      waChoreoTimers.push(
        setTimeout(() => {
          runWhatsAppLiftChoreo();
        }, 2200)
      );
    }
  }
);

watch(dialogueText, () => {
  lastDialogueAt = Date.now();
});

watch(isCartOpen, (open) => {
  if (open) {
    clearWaChoreo(true);
  }
});

onMounted(() => {
  if (typeof window !== 'undefined') {
    mobileMql = window.matchMedia('(max-width: 991px)');
    isMobile.value = mobileMql.matches;
    onMobileChange = (e) => {
      isMobile.value = e.matches;
    };
    mobileMql.addEventListener('change', onMobileChange);
  }
  nextTick(() => updatePersistentConduits());
  if (stageRef.value && 'ResizeObserver' in window) {
    stageResizeObserver = new ResizeObserver(() => updatePersistentConduits());
    stageResizeObserver.observe(stageRef.value);
  }
  autoPitchInterval = setInterval(() => {
    const browserSpeaking =
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      window.speechSynthesis.speaking;
    if (
      isTourActive.value ||
      isSpeaking.value ||
      browserSpeaking ||
      isThinking.value ||
      chatHistory.value.length > 0 ||
      explainMode.value ||
      Date.now() - lastDialogueAt < 35000
    ) {
      return;
    }

    if (!props.mini) {
      // On Inicio: gently rotate guide tips only after long idle silence (never mid-speech)
      const line = homeGuideLines[homePokeIndex % homeGuideLines.length];
      homePokeIndex += 1;
      speakDialogue(line, 'Guía rápida', 'hablando', false);
      return;
    }

    // On inner pages: rotate sales pitches (skip if currently running the WhatsApp lift)
    if (waChoreoPhase.value !== 'home') return;
    nextSalesPitch(false);
    flashMiniBubble(isMobile.value ? 5500 : 6000);
  }, 15000);

  waChoreoInterval = setInterval(() => {
    if (props.mini && !isMobile.value && waChoreoPhase.value === 'home' && !isCartOpen.value) {
      runWhatsAppLiftChoreo();
    }
  }, 28000);

  if (props.mini && !isMobile.value) {
    waChoreoTimers.push(
      setTimeout(() => {
        runWhatsAppLiftChoreo();
      }, 2200)
    );
  }
});

onUnmounted(() => {
  if (mobileMql && onMobileChange) {
    mobileMql.removeEventListener('change', onMobileChange);
  }
  stageResizeObserver?.disconnect();
  clearWaChoreo();
  if (autoPitchInterval) clearInterval(autoPitchInterval);
  if (waChoreoInterval) clearInterval(waChoreoInterval);
  if (miniHideTimer) clearTimeout(miniHideTimer);
  if (mobilePeekIntroTimer) clearTimeout(mobilePeekIntroTimer);
});

const getArcButtonStyle = (angleDeg) => {
  const rad = (angleDeg * Math.PI) / 180;
  const radiusX = 202;
  const radiusY = 196;
  const x = Math.cos(rad) * radiusX;
  const y = Math.sin(rad) * radiusY;
  return {
    '--arc-x': `${x.toFixed(1)}px`,
    '--arc-y': `${y.toFixed(1)}px`,
  };
};

const launchCurrentFlow = (mod, event) => {
  // On mobile stacked layout, trigger 3D base surge directly without 2D overlay line
  if (isMobile.value) {
    surgeKey.value += 1;
    return;
  }

  const geom = computeConduitPath(event?.currentTarget || btnRefs.value[mod.id]);
  if (!geom) return;

  const id = ++flowSeq;
  energyFlows.value.push({
    id,
    ...geom,
  });

  // Trigger 3D base charge surge right as the current hits the base
  setTimeout(() => {
    surgeKey.value += 1;
  }, 360);

  setTimeout(() => {
    energyFlows.value = energyFlows.value.filter((f) => f.id !== id);
  }, 1150);
};

const onModuleClick = (mod, event) => {
  if (explainMode.value) {
    askAlcito(
      `Explícame en lenguaje sencillo y práctico cómo me ayuda el servicio "${mod.fullName}" a vender más o ahorrar trabajo en mi negocio, y con qué se puede combinar.`,
      mod.fullName
    );
    return;
  }

  const wasAdded = toggleModule(mod.id);
  if (wasAdded) {
    playAddSound();
    launchCurrentFlow(mod, event);
    if (selectedModules.value.length >= 4) {
      speakDialogue(
        `¡Excelente combinación! Ya tienes ${selectedModules.value.length} módulos listos para una arquitectura sólida. ¿Agendamos tu diagnóstico?`,
        mod.fullName,
        'clap'
      );
    } else {
      speakDialogue(`¡Sumamos ${mod.shortName}! ${mod.plainDesc}`, mod.fullName, 'clap');
    }
  } else if (selectedModules.value.length === 0) {
    playEmptySound();
    speakDialogue(
      '¡No me dejes sin proyecto! 😅 Toca al menos una opción para empezar.',
      '¡Ups!',
      'depressed'
    );
  } else {
    playRemoveSound();
    speakDialogue(
      `Quitaste ${mod.shortName}... ¡pero tú mandas! Puedes volver a sumarlo cuando quieras.`,
      'Actualizado',
      'frustrated_01'
    );
  }
};

const onMascotPoke = () => {
  playPokeSound();
  if (props.mini) {
    nextSalesPitch(true);
    flashMiniBubble(8000);
  } else {
    const line = homeGuideLines[homePokeIndex % homeGuideLines.length];
    homePokeIndex += 1;
    speakDialogue(line, 'Guía rápida', 'hablando');
  }
};

const onBubbleClick = () => {
  playPokeSound();
  speakDialogue(dialogueText.value, dialogueTag.value, 'hablando');
};
</script>

<template>
  <aside
    class="persistent-stage"
    :class="{
      'is-mini': mini,
      'is-mobile-full': !mini && isMobile,
      'is-mobile-peek': mini && isMobile,
      'peek-visible': mini && isMobile && (isMobilePeeking || isTourActive),
      'wa-at-right': mini && !isMobile && (waChoreoPhase === 'to-wa' || waChoreoPhase === 'lifting'),
      'wa-moving': mini && !isMobile && (waChoreoPhase === 'to-wa' || waChoreoPhase === 'returning'),
    }"
    ref="stageRef"
    aria-label="Escenario 3D de Alces Tech"
  >
    <div :class="mini ? 'mini-shell' : 'stage-frame'">
      <!-- Desktop Full-Bleed 3D Canvas -->
      <div v-if="!mini && !isMobile" class="mascot-fullbleed" ref="coreRef">
        <AlcesMascot3D
          key="full-desktop"
          :animation="mascotAnimation"
          :reaction-key="reactionKey"
          :surge-key="surgeKey"
          :auto-return-idle="autoReturnIdle"
          :mini="false"
          :offset-left="currentPage === 'inicio'"
          @poke="onMascotPoke"
          @base-position="onBasePosition"
        />
      </div>

      <!-- Interactive Speech Bubble -->
      <div
        v-if="!mini || showMiniBubble || isTourActive"
        class="speech-bubble"
        :class="{ 'mini-bubble': mini }"
        role="button"
        tabindex="0"
        aria-live="polite"
        title="Toca para escuchar a Alcito"
        @click="onBubbleClick"
        @keydown.enter.prevent="onBubbleClick"
      >
        <div class="d-flex align-items-center justify-content-between gap-2 mb-1">
          <span class="speech-tag mb-0">{{ dialogueTag }}</span>
          <div class="d-flex align-items-center gap-1">
            <button
              v-if="!mini && currentPage === 'inicio'"
              type="button"
              class="explain-toggle-btn"
              :class="{ active: explainMode }"
              :aria-pressed="String(explainMode)"
              title="Activa para que Alcito explique cada módulo al tocarlo"
              @click.stop="toggleExplainMode"
            >
              <i class="bi" :class="explainMode ? 'bi-question-circle-fill' : 'bi-question-circle'"></i>
              <span>{{ explainMode ? 'Explicar: ON' : 'Explicar' }}</span>
            </button>
            <button
              type="button"
              class="sound-toggle-btn"
              :aria-label="isSoundEnabled ? 'Silenciar voz y sonidos' : 'Activar voz y sonidos'"
              :title="isSoundEnabled ? 'Silenciar sonido' : 'Activar sonido'"
              @click.stop="toggleSound"
            >
              <i class="bi" :class="isSoundEnabled ? 'bi-volume-up-fill' : 'bi-volume-mute-fill'"></i>
            </button>
            <button
              v-if="mini"
              type="button"
              class="sound-toggle-btn"
              title="Ocultar burbuja"
              @click.stop="
                showMiniBubble = false;
                isMobilePeeking = false;
                stopTour();
              "
            >
              <i class="bi bi-x-lg"></i>
            </button>
          </div>
        </div>
        <p class="speech-text mb-0">{{ dialogueText }}</p>

        <button
          v-if="mini"
          type="button"
          class="mini-cta-link d-inline-flex align-items-center gap-1 mt-2 border-0 bg-transparent p-0"
          @click.stop="openWhatsAppOrCart"
        >
          <i class="bi bi-whatsapp text-success"></i>
          Cotizar por WhatsApp <i class="bi bi-arrow-right"></i>
        </button>
      </div>

      <!-- Center Arena: Mobile Centered 3D Alces OR Mini Alces + Arc Buttons -->
      <div class="stage-arena" :class="{ centered: currentPage !== 'inicio', 'mini-roam': mini }">
        <div v-if="!mini && isMobile" class="mascot-mobile-box" ref="coreRef">
          <AlcesMascot3D
            key="full-mobile"
            :animation="mascotAnimation"
            :reaction-key="reactionKey"
            :surge-key="surgeKey"
            :auto-return-idle="autoReturnIdle"
            :mini="false"
            :offset-left="false"
            @poke="onMascotPoke"
            @base-position="onBasePosition"
          />
        </div>

        <div v-if="mini" class="mascot-container" ref="coreRef">
          <AlcesMascot3D
            key="mini"
            :animation="mascotAnimation"
            :reaction-key="reactionKey"
            :surge-key="surgeKey"
            :auto-return-idle="autoReturnIdle"
            :mini="true"
            :offset-left="false"
            :facing-y="miniFacingY"
            :track-hands="waChoreoPhase === 'lifting'"
            :paused="isMobile && !isMobilePeeking && !isTourActive"
            @poke="onMascotPoke"
            @base-position="onBasePosition"
          />
        </div>

        <Transition name="arc-fade">
          <div
            v-if="currentPage === 'inicio' && !mini"
            class="arc-selector"
            role="group"
            aria-label="Selector de opciones para tu proyecto"
          >
            <button
              v-for="mod in builderModules"
              :key="mod.id"
              :ref="(el) => setBtnRef(mod.id, el)"
              type="button"
              class="arc-btn"
              :class="{ active: isSelected(mod.id), 'is-explain-mode': explainMode }"
              :style="getArcButtonStyle(mod.angle)"
              :aria-pressed="String(isSelected(mod.id))"
              @click="onModuleClick(mod, $event)"
            >
              <i class="bi arc-icon" :class="mod.icon"></i>
              <span class="arc-label">{{ mod.shortName }}</span>
              <span class="arc-badge" aria-hidden="true">
                <i
                  class="bi"
                  :class="explainMode ? 'bi-question-lg' : isSelected(mod.id) ? 'bi-check-lg' : 'bi-plus-lg'"
                ></i>
              </span>
            </button>
          </div>
        </Transition>
      </div>

      <!-- Bottom Single-Row Live AI Bar + Compact Tour Button (Full Studio Only) -->
      <div v-if="!mini" class="stage-footer d-flex align-items-center gap-2">
        <div class="alcito-dock-bar">
          <form class="d-flex align-items-center gap-1" @submit.prevent="onChatSubmit">
            <i class="bi bi-stars alcito-dock-icon" aria-hidden="true"></i>
            <input
              v-model="chatInput"
              type="text"
              class="alcito-dock-input"
              :placeholder="isThinking ? 'Alcito está pensando...' : 'Pregúntale a Alcito...'"
              :disabled="isThinking"
              maxlength="300"
              aria-label="Haz una pregunta a Alcito IA"
            />
            <button
              type="submit"
              class="alcito-dock-send"
              :disabled="isThinking || !chatInput.trim()"
              aria-label="Enviar pregunta a Alcito"
            >
              <i class="bi" :class="isThinking ? 'bi-hourglass-split' : 'bi-arrow-up'"></i>
            </button>
          </form>
        </div>

        <button
          v-if="!isTourActive"
          type="button"
          class="tour-trigger-btn"
          title="Iniciar recorrido guiado con Alcito"
          @click="startTour"
        >
          <i class="bi bi-compass-fill"></i>
          <span>Recorrido</span>
        </button>
        <button
          v-else
          type="button"
          class="tour-trigger-btn is-stop"
          title="Detener recorrido guiado"
          @click="stopTour"
        >
          <i class="bi bi-stop-circle-fill"></i>
          <span>Detener</span>
        </button>
      </div>
    </div>

    <!-- Persistent Metadata Connections + Electric Surge Overlay (Desktop only) -->
    <svg
      v-if="!mini && !isMobile && (ambientConduits.length || persistentConduits.length || energyFlows.length)"
      class="energy-conduits"
      aria-hidden="true"
    >
      <defs>
        <filter id="neonGlow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="currentGrad" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#10d98b" />
          <stop offset="55%" stop-color="#00d8ff" />
          <stop offset="100%" stop-color="#ffffff" />
        </linearGradient>
      </defs>

      <!-- Ambient background metadata traces flowing from all 360° edges into each 3D wheel rim node -->
      <g v-for="amb in ambientConduits" :key="`amb-${amb.id}`">
        <path :d="amb.d" class="ambient-track" />
        <path
          :d="amb.d"
          class="ambient-pulse"
          :class="{ 'is-emerald': amb.emerald }"
          pathLength="100"
          :style="{ animationDuration: amb.dur, animationDelay: amb.delay }"
        />
      </g>

      <!-- Persistent active metadata lines for all selected options -->
      <g v-for="conn in persistentConduits" :key="`p-${conn.id}`">
        <path :d="conn.d" class="persistent-track" />
        <path
          :d="conn.d"
          class="persistent-flow"
          stroke="url(#currentGrad)"
          pathLength="100"
        />
        <circle :cx="conn.toX" :cy="conn.toY" r="3.5" class="persistent-node" />
      </g>

      <!-- High-energy surge bolt on newly selected option -->
      <g v-for="flow in energyFlows" :key="`s-${flow.id}`">
        <path
          :d="flow.d"
          class="conduit-bolt"
          stroke="url(#currentGrad)"
          filter="url(#neonGlow)"
          pathLength="100"
        />
        <circle :cx="flow.toX" :cy="flow.toY" r="6" class="conduit-impact" />
      </g>
    </svg>
  </aside>
</template>

<style scoped>
.persistent-stage {
  position: relative;
  min-height: calc(100vh - 110px);
  height: 100%;
  overflow: hidden;
  background: #09090b;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px 24px 16px 56px;
}

.stage-frame {
  position: relative;
  width: 100%;
  max-width: 640px;
  height: 100%;
  max-height: 620px;
  min-height: 540px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
}

.mini-shell {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.mascot-fullbleed {
  position: absolute;
  top: 46px;
  left: 0;
  right: 0;
  height: calc(100% - 86px);
  width: 100%;
  z-index: 2;
  mask-image: radial-gradient(ellipse 56% 52% at 44% 50%, #000 66%, transparent 99%);
  -webkit-mask-image: radial-gradient(ellipse 56% 52% at 44% 50%, #000 66%, transparent 99%);
}

.stage-arena {
  position: relative;
  width: 100%;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  pointer-events: none;
  z-index: 6;
}

.arc-selector {
  position: absolute;
  left: 56%;
  top: 52%;
  width: 0;
  height: 0;
  z-index: 6;
  pointer-events: auto;
}

.persistent-stage.is-mini {
  position: fixed;
  top: auto;
  left: 16px;
  bottom: 48px;
  min-height: 0;
  height: auto;
  width: auto;
  padding: 0;
  background: transparent;
  overflow: visible;
  z-index: 1040;
  pointer-events: none;
  align-items: flex-end;
  justify-content: flex-start;
  transform: translateX(0);
  transition: transform 1.85s linear;
}

.persistent-stage.is-mini.wa-at-right {
  transform: translateX(calc(100vw - 178px));
}

.persistent-stage.is-mini.wa-at-right .speech-bubble.mini-bubble {
  transform: translate(-155px, -24px);
}

.persistent-stage.is-mini.wa-at-right .speech-bubble.mini-bubble::after {
  left: 78%;
}

.persistent-stage.is-mini .speech-bubble.mini-bubble {
  pointer-events: auto;
  max-width: 255px;
  font-size: 0.78rem;
  padding: 10px 13px;
  border: 1px solid #e4e4e7;
  margin-bottom: 4px;
}

.mini-cta-link {
  font-size: 0.74rem;
  font-weight: 700;
  color: #09090b;
  text-decoration: none;
}

.mini-cta-link:hover {
  color: #009ce0;
}

.persistent-stage.is-mini .stage-arena.mini-roam {
  width: auto;
  height: auto;
  max-width: none;
}

.persistent-stage.is-mini .mascot-container {
  position: relative;
  inset: auto;
  pointer-events: auto;
  width: 108px;
  height: 132px;
  left: 0;
  filter: drop-shadow(0 10px 18px rgba(0, 0, 0, 0.25));
}

.stage-spotlight {
  position: absolute;
  width: 420px;
  height: 420px;
  left: 18%;
  top: 50%;
  transform: translateY(-50%);
  border-radius: 50%;
  background: radial-gradient(circle, rgba(0, 184, 255, 0.16) 0%, transparent 68%);
  pointer-events: none;
}

.speech-bubble {
  position: relative;
  z-index: 6;
  max-width: 300px;
  width: 100%;
  background: #ffffff;
  color: #09090b;
  padding: 9px 14px;
  border-radius: 16px;
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.42);
  font-size: 0.79rem;
  line-height: 1.35;
  font-weight: 500;
  align-self: flex-start;
  margin-left: 8px;
  margin-top: -6px;
  margin-bottom: 4px;
  cursor: pointer;
  transition: transform 0.18s ease;
}

.speech-bubble:not(.mini-bubble) .speech-text {
  max-height: 76px;
  overflow-y: auto;
  padding-right: 4px;
  scrollbar-width: thin;
  scrollbar-color: rgba(0, 156, 224, 0.35) transparent;
}

.speech-bubble:hover {
  transform: translateY(-2px);
}

.speech-bubble::after {
  content: '';
  position: absolute;
  bottom: -8px;
  left: 50%;
  transform: translateX(-50%) rotate(45deg);
  width: 16px;
  height: 16px;
  background: #ffffff;
  border-radius: 3px;
}

.speech-tag {
  display: inline-block;
  font-size: 0.68rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #009ce0;
}

.explain-toggle-btn {
  border: 1px solid #e4e4e7;
  background: #f4f4f5;
  color: #3f3f46;
  height: 26px;
  padding: 0 9px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.67rem;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.16s ease, color 0.16s ease, border-color 0.16s ease;
}

.explain-toggle-btn:hover {
  border-color: #009ce0;
  color: #009ce0;
}

.explain-toggle-btn.active {
  background: #009ce0;
  border-color: #009ce0;
  color: #ffffff;
}

.arc-btn.is-explain-mode {
  border-color: #00b8ff;
}

.arc-btn.is-explain-mode .arc-badge {
  background: #009ce0;
}

.sound-toggle-btn {
  border: 0;
  background: #f4f4f5;
  color: #09090b;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
  cursor: pointer;
  transition: background 0.18s ease, color 0.18s ease;
}

.sound-toggle-btn:hover {
  background: #009ce0;
  color: #ffffff;
}

.alcito-dock-bar {
  flex: 1;
  min-width: 0;
  background: rgba(24, 24, 27, 0.88);
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 999px;
  padding: 3px 4px 3px 11px;
  backdrop-filter: blur(10px);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.45);
  transition: border-color 0.18s ease, box-shadow 0.18s ease;
}

.alcito-dock-bar:focus-within {
  border-color: #00b8ff;
  box-shadow: 0 0 0 3px rgba(0, 184, 255, 0.2), 0 12px 28px rgba(0, 0, 0, 0.5);
}

.alcito-dock-icon {
  color: #00b8ff;
  font-size: 0.82rem;
  flex-shrink: 0;
}

.alcito-dock-input {
  flex: 1;
  min-width: 0;
  border: 0;
  background: transparent;
  color: #ffffff;
  font-size: 0.78rem;
  padding: 5px 6px;
  outline: none;
}

.alcito-dock-input::placeholder {
  color: #a1a1aa;
}

.alcito-dock-send {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 0;
  background: #00b8ff;
  color: #09090b;
  font-size: 0.82rem;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  cursor: pointer;
  transition: transform 0.16s ease, opacity 0.16s ease;
}

.alcito-dock-send:hover:not(:disabled) {
  transform: scale(1.06);
}

.alcito-dock-send:disabled {
  opacity: 0.38;
  cursor: default;
}

.alcito-quick-chip {
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.06);
  color: #e4e4e7;
  font-size: 0.68rem;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 999px;
  cursor: pointer;
  transition: border-color 0.16s ease, color 0.16s ease, background 0.16s ease;
}

.alcito-quick-chip:hover:not(:disabled) {
  border-color: #00b8ff;
  color: #ffffff;
  background: rgba(0, 184, 255, 0.16);
}

.alcito-wa-close-btn {
  border: 0;
  border-radius: 999px;
  background: #25d366;
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 5px 12px;
  cursor: pointer;
  transition: background 0.18s ease;
}

.alcito-wa-close-btn:hover {
  background: #1ebe5d;
}

.arc-btn {
  position: absolute;
  left: 0;
  top: 0;
  transform: translate(calc(var(--arc-x) - 50%), calc(var(--arc-y) - 50%));
  width: 70px;
  height: 70px;
  border-radius: 50%;
  border: 2.5px solid #ffffff;
  background: rgba(255, 255, 255, 0.96);
  color: #09090b;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  cursor: pointer;
  box-shadow: 0 12px 26px rgba(0, 0, 0, 0.45);
  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.arc-btn:hover {
  transform: translate(calc(var(--arc-x) - 50%), calc(var(--arc-y) - 50%)) scale(1.1);
  border-color: #00b8ff;
}

.arc-btn.active {
  border-color: #00b8ff;
  box-shadow: 0 0 0 4px rgba(0, 184, 255, 0.35), 0 14px 28px rgba(0, 0, 0, 0.45);
}

.arc-icon {
  font-size: 1.18rem;
  color: #09090b;
}

.arc-btn.active .arc-icon {
  color: #009ce0;
}

.arc-label {
  font-size: 0.6rem;
  font-weight: 700;
  color: #09090b;
  line-height: 1.08;
  text-align: center;
  max-width: 60px;
}

.arc-badge {
  position: absolute;
  top: -3px;
  right: -3px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #09090b;
  border: 2px solid #ffffff;
  color: #ffffff;
  font-size: 0.64rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.arc-btn.active .arc-badge {
  background: #009ce0;
}

.stage-footer {
  position: relative;
  z-index: 6;
  width: 100%;
  max-width: 342px;
  margin-top: 4px;
}

.tour-trigger-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 7px 13px;
  border-radius: 999px;
  border: 1px solid rgba(0, 184, 255, 0.45);
  background: rgba(0, 184, 255, 0.12);
  color: #ffffff;
  font-size: 0.74rem;
  font-weight: 600;
  flex-shrink: 0;
  white-space: nowrap;
  cursor: pointer;
  transition: background 0.2s ease, transform 0.2s ease;
}

.tour-trigger-btn:hover {
  background: #009ce0;
  border-color: #009ce0;
  transform: translateY(-1px);
}

.tour-trigger-btn.is-stop {
  border-color: rgba(239, 68, 68, 0.55);
  background: rgba(239, 68, 68, 0.15);
}

.energy-conduits {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 3;
  pointer-events: none;
  overflow: visible;
}

.ambient-track {
  fill: none;
  stroke: rgba(0, 184, 255, 0.14);
  stroke-width: 1.3;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.ambient-pulse {
  fill: none;
  stroke: rgba(0, 216, 255, 0.58);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 10 90;
  animation: steadyDataFlow 3.6s linear infinite;
}

.ambient-pulse.is-emerald {
  stroke: rgba(16, 217, 139, 0.55);
}

.persistent-track {
  fill: none;
  stroke: rgba(0, 184, 255, 0.24);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.persistent-flow {
  fill: none;
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 12 88;
  animation: steadyDataFlow 2.4s linear infinite;
}

.persistent-node {
  fill: #00d8ff;
  opacity: 0.75;
}

@keyframes steadyDataFlow {
  0% { stroke-dashoffset: 100; }
  100% { stroke-dashoffset: 0; }
}

.conduit-bolt {
  fill: none;
  stroke-width: 3.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 28 100;
  stroke-dashoffset: 28;
  animation: currentSurge 0.62s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.conduit-impact {
  fill: none;
  stroke: #00d8ff;
  stroke-width: 2.5;
  opacity: 0;
  transform-box: fill-box;
  transform-origin: center;
  animation: impactRipple 0.55s ease-out 0.32s forwards;
}

@keyframes currentSurge {
  0% {
    stroke-dashoffset: 28;
    opacity: 1;
  }
  80% {
    opacity: 1;
  }
  100% {
    stroke-dashoffset: -100;
    opacity: 0;
  }
}

@keyframes trackFade {
  0% { opacity: 0; }
  20% { opacity: 1; }
  75% { opacity: 0.9; }
  100% { opacity: 0; }
}

@keyframes impactRipple {
  0% {
    transform: scale(0.5);
    opacity: 0.95;
  }
  100% {
    transform: scale(5.5);
    opacity: 0;
  }
}

.arc-fade-enter-active,
.arc-fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.arc-fade-enter-from,
.arc-fade-leave-to {
  opacity: 0;
  transform: scale(0.92);
}

@media (max-width: 991px) {
  .persistent-stage.is-mobile-full {
    position: relative;
    top: 0;
    min-height: auto;
    height: auto;
    padding: 28px 18px 34px;
    justify-content: center;
  }

  .persistent-stage.is-mobile-full .stage-frame {
    max-width: 420px;
    max-height: none;
    min-height: 0;
    height: auto;
    align-items: center;
    gap: 14px;
  }

  .persistent-stage.is-mobile-full .speech-bubble {
    align-self: center;
    margin-left: 0;
    margin-bottom: 0;
    max-width: 100%;
    font-size: 0.82rem;
  }

  .persistent-stage.is-mobile-full .stage-arena {
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 14px;
    pointer-events: auto;
  }

  .mascot-mobile-box {
    width: 100%;
    height: 290px;
    position: relative;
    mask-image: radial-gradient(ellipse 56% 52% at 50% 52%, #000 66%, transparent 99%);
    -webkit-mask-image: radial-gradient(ellipse 56% 52% at 50% 52%, #000 66%, transparent 99%);
  }

  .persistent-stage.is-mobile-full .arc-selector {
    position: static;
    width: 100%;
    height: auto;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
  }

  .persistent-stage.is-mobile-full .arc-btn {
    position: relative;
    transform: none;
    width: 62px;
    height: 62px;
  }

  .persistent-stage.is-mobile-full .arc-icon {
    font-size: 1.05rem;
  }

  .persistent-stage.is-mobile-full .arc-label {
    font-size: 0.56rem;
  }

  .persistent-stage.is-mobile-full .arc-btn:hover {
    transform: translateY(-2px) scale(1.04);
  }

  .persistent-stage.is-mobile-full .stage-footer {
    margin-top: 4px;
  }

  /* Mobile Mini Peek-In Companion on Inner Views */
  .persistent-stage.is-mobile-peek {
    left: 10px;
    bottom: 44px;
    transform: translateX(-130%);
    opacity: 0;
    transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease;
  }

  .persistent-stage.is-mobile-peek.peek-visible {
    transform: translateX(0);
    opacity: 1;
  }

  .persistent-stage.is-mobile-peek .mascot-container {
    width: 84px;
    height: 104px;
  }

  .persistent-stage.is-mobile-peek .speech-bubble.mini-bubble {
    max-width: 215px;
    font-size: 0.74rem;
    padding: 8px 11px;
  }
}
</style>
