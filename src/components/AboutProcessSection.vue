<script setup>
import { aboutMeContent, workProcess } from '@/data/portfolio';
import { useMascotStage } from '@/composables/useMascotStage';
import { useMascotAudio } from '@/composables/useMascotAudio';

const { speakDialogue } = useMascotStage();
const { playPokeSound } = useMascotAudio();

const onStepClick = (step) => {
  playPokeSound();
  speakDialogue(
    step.simpleSummary,
    `Paso ${step.num} · En simple`,
    'hablando',
    true
  );
};
</script>

<template>
  <section id="nosotros">
    <!-- 4. Sobre Nosotros (Full-Width 2-Column Editorial) -->
    <div class="row g-4 pb-4 mb-5 border-bottom">
      <div class="col-lg-5">
        <p class="eyebrow mb-1">{{ aboutMeContent.eyebrow }}</p>
        <h2 class="h2 fw-bold text-dark mb-2" style="letter-spacing: -0.02em">
          {{ aboutMeContent.headline }}
        </h2>
        <p class="fw-semibold text-dark small mb-3">
          {{ aboutMeContent.role }}
        </p>
        <div class="d-flex flex-wrap align-items-center gap-2">
          <span
            v-for="founder in aboutMeContent.founders"
            :key="founder"
            class="founder-chip"
          >
            <i class="bi bi-person-check-fill"></i>
            {{ founder }}
          </span>
        </div>
      </div>

      <div class="col-lg-7 d-flex flex-column justify-content-center gap-2">
        <p
          v-for="(paragraph, idx) in aboutMeContent.paragraphs"
          :key="idx"
          class="small text-secondary mb-0 lh-lg"
        >
          {{ paragraph }}
        </p>
      </div>
    </div>

    <!-- 5. Proceso de Trabajo (4 Horizontal Columns — Zero Scroll) -->
    <div>
      <p class="eyebrow mb-1">PROCESO DE TRABAJO</p>
      <h2 class="h3 fw-bold text-dark mb-4" style="letter-spacing: -0.02em">
        Claridad total desde el diagnóstico hasta producción.
      </h2>

      <div class="row g-4">
        <div
          v-for="step in workProcess"
          :key="step.num"
          class="col-md-6 col-lg-3"
          @click="onStepClick(step)"
        >
          <div class="process-col pt-3 h-100">
            <span class="process-num d-block mb-1">{{ step.num }}</span>
            <h3 class="h6 fw-bold text-dark mb-2">{{ step.title }}</h3>
            <p class="small text-secondary mb-0 lh-base">{{ step.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.process-col {
  border-top: 2px solid #09090b;
  cursor: pointer;
  transition: border-color 0.2s ease;
}

.process-col:hover {
  border-top-color: #009ce0;
}

.process-num {
  font-family: var(--font-display);
  font-size: 0.8rem;
  font-weight: 800;
  color: #009ce0;
  letter-spacing: 0.08em;
}

.founder-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 999px;
  background: #f4f4f5;
  border: 1px solid #e4e4e7;
  color: #09090b;
  font-size: 0.78rem;
  font-weight: 600;
}

.founder-chip i {
  color: #009ce0;
  font-size: 0.82rem;
}
</style>
