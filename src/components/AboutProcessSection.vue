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
        <div class="founders-block pt-3">
          <span class="founders-label d-block mb-2">EQUIPO FUNDADOR</span>
          <div class="d-flex flex-wrap align-items-center gap-3">
            <div
              v-for="founder in aboutMeContent.founders"
              :key="founder.name"
              class="founder-row d-flex align-items-center gap-2"
            >
              <span class="founder-monogram" aria-hidden="true">{{ founder.initials }}</span>
              <span class="founder-name">{{ founder.name }}</span>
            </div>
          </div>
        </div>
        <div class="founders-block pt-3">
          <span class="founders-label d-block mb-2">EQUIPO FUNDADOR</span>
          <div class="d-flex flex-wrap align-items-center gap-3">
            <div
              v-for="founder in aboutMeContent.founders"
              :key="founder.name"
              class="founder-row d-flex align-items-center gap-2"
            >
              <span class="founder-monogram" aria-hidden="true">{{ founder.initials }}</span>
              <span class="founder-name">{{ founder.name }}</span>
            </div>
          </div>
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

.founders-block {
  border-top: 1px solid #e4e4e7;
}

.founders-label {
  font-size: 0.66rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  color: #71717a;
}

.founder-monogram {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: #09090b;
  color: #00b8ff;
  font-family: var(--font-display);
  font-size: 0.74rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.founder-name {
  font-size: 0.88rem;
  font-weight: 700;
  color: #09090b;
  line-height: 1.2;
}

.founders-block {
  border-top: 1px solid #e4e4e7;
}

.founders-label {
  font-size: 0.66rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  color: #71717a;
}

.founder-monogram {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: #09090b;
  color: #00b8ff;
  font-family: var(--font-display);
  font-size: 0.74rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.founder-name {
  font-size: 0.88rem;
  font-weight: 700;
  color: #09090b;
  line-height: 1.2;
}
</style>
