<script setup>
import { ref, computed } from 'vue';
import { portfolioProjects } from '@/data/portfolio';
import { useMascotStage } from '@/composables/useMascotStage';
import { useMascotAudio } from '@/composables/useMascotAudio';
import { useProjectBuilder } from '@/composables/useProjectBuilder';

const { speakDialogue } = useMascotStage();
const { playPokeSound } = useMascotAudio();
const { openWhatsAppOrCart } = useProjectBuilder();

const activeIndex = ref(0);
const activeViewIndex = ref(0);
const desktopSlide = ref(0);

const activeProject = computed(() => portfolioProjects[activeIndex.value]);
const activeView = computed(
  () => activeProject.value.views[activeViewIndex.value] || activeProject.value.views[0]
);

const selectProject = (idx) => {
  activeIndex.value = idx;
  activeViewIndex.value = 0;
  desktopSlide.value = 0;
  const project = portfolioProjects[idx];
  playPokeSound();
  speakDialogue(
    project.simpleSummary,
    `Caso real · ${project.title}`,
    'hablando',
    true
  );
};

const selectView = (viewIdx) => {
  activeViewIndex.value = viewIdx;
  desktopSlide.value = 0;
  playPokeSound();
};
</script>

<template>
  <section id="proyectos">
    <div class="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
      <div>
        <p class="eyebrow mb-1">PORTAFOLIO EN PRODUCCIÓN</p>
        <h2 class="h2 fw-bold text-dark mb-0" style="letter-spacing: -0.02em">
          Ecosistemas reales: Web, App Móvil e IA.
        </h2>
      </div>
      <p class="small text-secondary mb-0" style="max-width: 400px">
        Explora cada proyecto y alterna entre su panel web, aplicación móvil y automatización en WhatsApp.
      </p>
    </div>

    <div class="row g-4 align-items-stretch">
      <!-- Left: Clean Selectable Project List -->
      <div class="col-lg-4 d-flex flex-column">
        <div class="showcase-list">
          <button
            v-for="(project, idx) in portfolioProjects"
            :key="project.id"
            type="button"
            class="showcase-row text-start w-100"
            :class="{ active: activeIndex === idx }"
            @click="selectProject(idx)"
          >
            <div class="d-flex align-items-center justify-content-between gap-2 mb-1">
              <span class="case-num">{{ project.num }}</span>
              <span class="project-badge">{{ project.sector }}</span>
            </div>
            <div class="showcase-title mb-1">{{ project.title }}</div>
            <p class="small text-secondary mb-2 lh-base">{{ project.description }}</p>
            <div class="d-flex flex-wrap gap-1">
              <span v-for="tag in project.tags" :key="tag" class="stack-pill">
                {{ tag }}
              </span>
            </div>
          </button>
        </div>
      </div>

      <!-- Right: Studio Multi-Device Showcase -->
      <div class="col-lg-8">
        <div class="showcase-stage h-100 d-flex flex-column">
          <!-- View Switcher Bar (Web / App / Bot IA) -->
          <div class="stage-header d-flex flex-wrap align-items-center justify-content-between gap-2 px-3 py-2">
            <div class="d-flex flex-wrap align-items-center gap-1" role="tablist" aria-label="Vistas del proyecto">
              <button
                v-for="(view, vIdx) in activeProject.views"
                :key="view.id"
                type="button"
                role="tab"
                class="view-tab"
                :class="{ active: activeViewIndex === vIdx }"
                :aria-selected="String(activeViewIndex === vIdx)"
                @click="selectView(vIdx)"
              >
                <i
                  class="bi me-1"
                  :class="
                    view.kind === 'desktop'
                      ? 'bi-laptop'
                      : view.id.includes('bot') || view.id.includes('ia')
                        ? 'bi-whatsapp'
                        : 'bi-phone'
                  "
                ></i>
                {{ view.label }}
              </button>
            </div>

            <span class="small text-muted d-none d-sm-inline" style="font-size: 0.72rem">
              {{ activeView.caption }}
            </span>
          </div>

          <!-- Studio Stage Surface -->
          <div class="stage-studio flex-grow-1 d-flex align-items-center justify-content-center p-3 p-md-4">
            <Transition name="case-swap" mode="out-in">
              <!-- Desktop Browser Mockup -->
              <div
                v-if="activeView.kind === 'desktop'"
                :key="`${activeView.id}-${desktopSlide}`"
                class="browser-frame w-100"
              >
                <div class="browser-topbar d-flex align-items-center justify-content-between px-3 py-2">
                  <div class="d-flex align-items-center gap-1" aria-hidden="true">
                    <span class="win-dot"></span>
                    <span class="win-dot"></span>
                    <span class="win-dot"></span>
                  </div>
                  <span class="device-url">
                    {{
                      activeProject.liveUrl
                        ? activeProject.liveUrl.replace('https://', '').replace(/\/$/, '')
                        : activeProject.title
                    }}
                  </span>
                  <div v-if="activeView.images.length > 1" class="d-flex align-items-center gap-1">
                    <button
                      v-for="(img, sIdx) in activeView.images"
                      :key="sIdx"
                      type="button"
                      class="slide-dot-btn"
                      :class="{ active: desktopSlide === sIdx }"
                      :title="`Vista ${sIdx + 1}`"
                      @click="desktopSlide = sIdx"
                    ></button>
                  </div>
                  <span v-else style="width: 34px"></span>
                </div>
                <div class="browser-viewport">
                  <img
                    :src="activeView.images[desktopSlide]?.src || activeView.images[0].src"
                    :alt="activeView.images[desktopSlide]?.alt || activeView.images[0].alt"
                    class="browser-img"
                  />
                </div>
              </div>

              <!-- Dual Realistic Smartphone Frames (Mobile App Screens) -->
              <div
                v-else-if="activeView.kind === 'mobile'"
                :key="activeView.id"
                class="phones-showcase d-flex align-items-center justify-content-center gap-3 gap-md-4"
              >
                <div
                  v-for="(img, pIdx) in activeView.images"
                  :key="pIdx"
                  class="phone-frame"
                >
                  <div class="phone-speaker" aria-hidden="true"></div>
                  <img :src="img.src" :alt="img.alt" class="phone-img" />
                </div>
              </div>

              <!-- Single Smartphone Frame + WhatsApp Bot / AI Highlights -->
              <div
                v-else
                :key="`${activeView.id}-single`"
                class="bot-showcase d-flex flex-column flex-md-row align-items-center justify-content-center gap-4 w-100"
              >
                <div class="phone-frame flex-shrink-0">
                  <div class="phone-speaker" aria-hidden="true"></div>
                  <img :src="activeView.images[0].src" :alt="activeView.images[0].alt" class="phone-img" />
                </div>

                <div v-if="activeView.highlights" class="bot-info text-start">
                  <span class="project-badge d-block mb-2">AUTOMATIZACIÓN REAL EN WHATSAPP</span>
                  <h3 class="h6 fw-bold text-dark mb-3">{{ activeView.caption }}</h3>
                  <ul class="list-unstyled d-flex flex-column gap-2 mb-0">
                    <li
                      v-for="(item, hIdx) in activeView.highlights"
                      :key="hIdx"
                      class="small text-secondary d-flex align-items-start gap-2"
                    >
                      <i class="bi bi-check2-circle flex-shrink-0" style="color: #009ce0; margin-top: 2px"></i>
                      <span>{{ item }}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Transition>
          </div>

          <!-- Footer Outcome + Action -->
          <div class="stage-footer px-3 py-3 d-flex flex-wrap align-items-center justify-content-between gap-3">
            <p class="case-outcome small mb-0">
              <i class="bi bi-check-circle-fill me-1"></i>
              {{ activeProject.outcome }}
            </p>

            <div class="d-flex align-items-center gap-2 flex-shrink-0">
              <a
                v-if="activeProject.liveUrl"
                :href="activeProject.liveUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-alces-outline btn-sm px-3 py-1"
              >
                Visitar sitio <i class="bi bi-arrow-up-right ms-1"></i>
              </a>
              <button
                type="button"
                class="btn btn-alces-primary btn-sm px-3 py-1 d-inline-flex align-items-center gap-1"
                @click="openWhatsAppOrCart"
              >
                <i class="bi bi-whatsapp" style="color: #25d366"></i>
                Cotizar similar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.case-num {
  font-family: var(--font-display);
  font-size: 0.82rem;
  font-weight: 800;
  color: #a1a1aa;
}

.stack-pill {
  font-size: 0.68rem;
  font-weight: 600;
  color: #3f3f46;
  padding: 2px 8px;
  border-radius: 999px;
  background: #f4f4f5;
}

.showcase-list {
  border-top: 1px solid #e4e4e7;
}

.showcase-row {
  display: block;
  background: transparent;
  border: 0;
  border-bottom: 1px solid #e4e4e7;
  border-left: 3px solid transparent;
  padding: 14px 12px;
  cursor: pointer;
  transition: background 0.2s ease, border-left-color 0.2s ease, padding-left 0.2s ease;
}

.showcase-row:hover {
  background: #fafafa;
}

.showcase-row.active {
  background: #f8fafc;
  border-left-color: #009ce0;
  padding-left: 16px;
}

.showcase-row.active .case-num {
  color: #009ce0;
}

.showcase-title {
  font-family: var(--font-display);
  font-size: 0.94rem;
  font-weight: 700;
  color: #09090b;
}

.project-badge {
  font-size: 0.62rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #009ce0;
}

.showcase-stage {
  border: 1px solid #e4e4e7;
  border-radius: 16px;
  overflow: hidden;
  background: #ffffff;
  box-shadow: 0 14px 36px rgba(9, 9, 11, 0.05);
}

.stage-header {
  background: #ffffff;
  border-bottom: 1px solid #e4e4e7;
}

.view-tab {
  border: 1px solid transparent;
  background: #f4f4f5;
  color: #52525b;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 5px 12px;
  border-radius: 999px;
  cursor: pointer;
  transition: background 0.18s ease, color 0.18s ease;
}

.view-tab:hover {
  color: #09090b;
}

.view-tab.active {
  background: #09090b;
  color: #ffffff;
}

.view-tab.active i.bi-whatsapp {
  color: #25d366;
}

.stage-studio {
  background-color: #f8fafc;
  background-image: radial-gradient(#d4d4d8 1px, transparent 1px);
  background-size: 16px 16px;
  min-height: 365px;
}

.browser-frame {
  max-width: 660px;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #d4d4d8;
  background: #ffffff;
  box-shadow: 0 18px 42px rgba(9, 9, 11, 0.12);
}

.browser-topbar {
  background: #f4f4f5;
  border-bottom: 1px solid #e4e4e7;
}

.win-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #d4d4d8;
  display: inline-block;
}

.device-url {
  font-size: 0.7rem;
  font-weight: 600;
  color: #71717a;
}

.slide-dot-btn {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  border: 0;
  padding: 0;
  background: #d4d4d8;
  cursor: pointer;
  transition: background 0.18s ease, transform 0.18s ease;
}

.slide-dot-btn.active {
  background: #009ce0;
  transform: scale(1.2);
}

.browser-viewport {
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #ffffff;
  overflow: hidden;
}

.browser-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.phone-frame {
  position: relative;
  width: 168px;
  padding: 16px 7px 12px;
  border-radius: 26px;
  background: #09090b;
  border: 2px solid #27272a;
  box-shadow: 0 18px 40px rgba(9, 9, 11, 0.22);
}

.phone-speaker {
  position: absolute;
  top: 7px;
  left: 50%;
  transform: translateX(-50%);
  width: 34px;
  height: 3.5px;
  border-radius: 999px;
  background: #3f3f46;
}

.phone-img {
  width: 100%;
  height: auto;
  border-radius: 16px;
  display: block;
}

.bot-info {
  max-width: 300px;
}

.stage-footer {
  border-top: 1px solid #e4e4e7;
  background: #ffffff;
}

.case-outcome {
  color: #09090b;
  font-weight: 600;
  line-height: 1.4;
}

.case-outcome i {
  color: #009ce0;
}

.case-swap-enter-active,
.case-swap-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.case-swap-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.case-swap-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@media (max-width: 575.98px) {
  .phone-frame {
    width: 138px;
    padding: 13px 5px 10px;
    border-radius: 22px;
  }
}
</style>
