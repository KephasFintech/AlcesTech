<script setup>
import { ref, computed } from 'vue';
import { contactHighlights, projectPresets } from '@/data/portfolio';
import { useProjectBuilder } from '@/composables/useProjectBuilder';
import { useMascotAudio } from '@/composables/useMascotAudio';
import { useMascotStage } from '@/composables/useMascotStage';
import { useNavigation } from '@/composables/useNavigation';

const { applyPreset, startConsultation, openWhatsAppOrCart } = useProjectBuilder();
const { playPresetSound } = useMascotAudio();
const { speakDialogue } = useMascotStage();
const { navigateTo } = useNavigation();

const activePresetId = ref(null);
const hoveredPresetId = ref(null);

const displayedPreset = computed(() => {
  const id = hoveredPresetId.value || activePresetId.value;
  return id ? projectPresets.find((p) => p.id === id) || null : null;
});

const onPresetClick = (preset) => {
  playPresetSound();
  activePresetId.value = preset.id;
  if (preset.isConsultation) {
    startConsultation();
    speakDialogue(
      '¡Tranquilo! No necesitas saber qué elegir. Agendemos una cita breve y definimos juntos qué necesita tu negocio.',
      'Cita de asesoría',
      'hablando'
    );
    return;
  }
  applyPreset(preset.moduleIds);
  speakDialogue(`¡Excelente base! ${preset.hint}`, preset.label, 'clap');
};
</script>

<template>
  <section id="inicio">
    <p class="eyebrow mb-3">ALCES TECH · INGENIERÍA DE SOFTWARE</p>

    <h1 class="hero-display mb-3">
      <span class="line-dark">Arquitectura de software, automatización e infraestructura</span>
      <span class="line-accent">diseñada para escalar sin romperse.</span>
    </h1>

    <div class="accent-rule mb-3" aria-hidden="true"></div>

    <p class="hero-copy mb-4">
      Desarrollamos plataformas web a medida, sistemas SaaS, integraciones con IA y despliegues en la nube de alto rendimiento. De la idea al servidor en producción, sin intermediarios ni cuellos de botella.
    </p>

    <!-- Quick Start Presets with Live Description -->
    <div class="mb-4">
      <p class="preset-eyebrow mb-2">
        Elige una base rápida o combina módulos en el arco
      </p>
      <div class="d-flex flex-wrap gap-2">
        <button
          v-for="preset in projectPresets"
          :key="preset.id"
          type="button"
          class="preset-btn"
          :class="{
            active: activePresetId === preset.id,
            'is-consultation': preset.isConsultation,
          }"
          @mouseenter="hoveredPresetId = preset.id"
          @mouseleave="hoveredPresetId = null"
          @focus="hoveredPresetId = preset.id"
          @blur="hoveredPresetId = null"
          @click="onPresetClick(preset)"
        >
          {{ preset.label }}
        </button>
      </div>
      <p class="preset-hint mb-0 mt-2">
        <i class="bi bi-info-circle-fill me-1"></i>
        <span>
          {{ displayedPreset ? displayedPreset.hint : 'Selecciona una base rápida o elige módulos individuales en el arco.' }}
        </span>
      </p>
    </div>

    <!-- Dual Pill CTAs -->
    <div class="d-flex flex-wrap gap-3 mb-4">
      <button
        type="button"
        class="btn btn-alces-primary d-inline-flex align-items-center gap-2"
        @click="openWhatsAppOrCart"
      >
        <i class="bi bi-whatsapp" style="color: #25d366"></i>
        Agendar diagnóstico técnico
        <i class="bi bi-arrow-right"></i>
      </button>

      <a
        href="/servicios"
        class="btn btn-alces-outline d-inline-flex align-items-center gap-2"
        @click.prevent="navigateTo('servicios')"
      >
        Ver servicios
      </a>
    </div>

    <!-- Open 3-Item Feature Strip -->
    <div class="d-flex flex-wrap gap-4 pt-3 border-top">
      <div
        v-for="item in contactHighlights"
        :key="item.label"
        class="d-inline-flex align-items-center gap-2 small fw-medium text-secondary"
      >
        <i class="bi text-dark" :class="item.icon"></i>
        <span>{{ item.label }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-display {
  display: flex;
  flex-direction: column;
  letter-spacing: -0.03em;
}

.line-dark {
  font-size: clamp(1.9rem, 2.75vw, 2.55rem);
  font-weight: 800;
  color: #09090b;
  line-height: 1.08;
}

.line-accent {
  font-size: clamp(1.95rem, 2.85vw, 2.65rem);
  font-weight: 800;
  color: #009ce0;
  line-height: 1.08;
  margin-top: 4px;
}

.accent-rule {
  width: 52px;
  height: 4px;
  border-radius: 999px;
  background: #09090b;
}

.hero-copy {
  font-size: 0.98rem;
  line-height: 1.65;
  color: #52525b;
  max-width: 520px;
}

.preset-eyebrow {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: #71717a;
}

.preset-btn {
  border: 1.5px solid #d4d4d8;
  background: #ffffff;
  color: #27272a;
  font-size: 0.8rem;
  font-weight: 600;
  padding: 5px 13px;
  border-radius: 999px;
  cursor: pointer;
  transition: all 0.18s ease;
}

.preset-btn.is-consultation {
  border-style: dashed;
  border-color: #a1a1aa;
}

.preset-btn:hover {
  border-color: #09090b;
  color: #09090b;
}

.preset-btn.active {
  background: #09090b;
  border-color: #09090b;
  border-style: solid;
  color: #ffffff;
}

.preset-hint {
  font-size: 0.8rem;
  line-height: 1.45;
  color: #52525b;
  background: #f4f4f5;
  border-left: 3px solid #009ce0;
  border-radius: 0 8px 8px 0;
  padding: 6px 11px;
  max-width: 520px;
}

.preset-hint i {
  color: #009ce0;
}

@media (max-height: 820px) and (min-width: 1101px) {
  .line-dark {
    font-size: clamp(1.65rem, 2.35vw, 2.15rem);
  }

  .line-accent {
    font-size: clamp(1.7rem, 2.45vw, 2.25rem);
  }

  .hero-copy {
    font-size: 0.9rem;
    line-height: 1.55;
    margin-bottom: 14px !important;
  }
}
</style>
