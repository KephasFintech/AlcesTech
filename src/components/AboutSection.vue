<script setup>
import { valueProps, serviceCatalog } from '@/data/portfolio';
import { useMascotStage } from '@/composables/useMascotStage';
import { useMascotAudio } from '@/composables/useMascotAudio';

const { speakDialogue } = useMascotStage();
const { playPokeSound } = useMascotAudio();

const onServiceClick = (service) => {
  playPokeSound();
  speakDialogue(
    service.simpleSummary,
    `En simple · ${service.title}`,
    'hablando',
    true
  );
};
</script>

<template>
  <section id="servicios">
    <!-- 2. Propuesta de Valor (3 Horizontal Columns) -->
    <div class="mb-4 pb-4 border-bottom">
      <div class="d-flex flex-wrap align-items-baseline justify-content-between gap-2 mb-3">
        <div>
          <p class="eyebrow mb-1">PROPUESTA DE VALOR</p>
          <h2 class="h3 fw-bold text-dark mb-0" style="letter-spacing: -0.02em">
            Código que escala y servidores que no se caen.
          </h2>
        </div>
      </div>

      <div class="row g-4">
        <div
          v-for="prop in valueProps"
          :key="prop.title"
          class="col-lg-4"
        >
          <div class="d-flex align-items-start gap-2">
            <i class="bi fs-5 flex-shrink-0" :class="prop.icon" style="color: #009ce0"></i>
            <div>
              <h3 class="h6 fw-bold text-dark mb-1">{{ prop.title }}</h3>
              <p class="small text-secondary mb-0 lh-base">{{ prop.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 3. Catálogo de Servicios (3 Horizontal Columns — Zero Scroll) -->
    <div>
      <p class="eyebrow mb-1">CATÁLOGO DE SERVICIOS</p>
      <h2 class="h3 fw-bold text-dark mb-4" style="letter-spacing: -0.02em">
        Soluciones orientadas a producción real.
      </h2>

      <div class="row g-4">
        <div
          v-for="service in serviceCatalog"
          :key="service.num"
          class="col-lg-4"
          @click="onServiceClick(service)"
        >
          <article class="service-col pt-3 h-100 d-flex flex-column">
            <div class="d-flex align-items-center justify-content-between mb-1">
              <span class="service-num">{{ service.num }}</span>
              <span class="small fw-bold text-uppercase" style="color: #009ce0; font-size: 0.66rem; letter-spacing: 0.08em">
                {{ service.category.split('(')[0].trim() }}
              </span>
            </div>

            <h3 class="h5 fw-bold text-dark mb-2">{{ service.title }}</h3>
            <p class="small text-secondary mb-2 lh-base">{{ service.description }}</p>
            <p class="small text-dark mb-3 lh-base">
              <strong>Qué recibes:</strong> {{ service.deliverables }}
            </p>

            <div class="d-flex flex-wrap gap-1 mt-auto">
              <span v-for="tech in service.stack" :key="tech" class="stack-pill">
                {{ tech }}
              </span>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.service-col {
  border-top: 2px solid #09090b;
  cursor: pointer;
  transition: border-color 0.2s ease;
}

.service-col:hover {
  border-top-color: #009ce0;
}

.service-num {
  font-family: var(--font-display);
  font-size: 0.85rem;
  font-weight: 800;
  color: #a1a1aa;
}

.stack-pill {
  font-size: 0.7rem;
  font-weight: 600;
  color: #27272a;
  padding: 2px 9px;
  border-radius: 999px;
  background: #f4f4f5;
}
</style>
