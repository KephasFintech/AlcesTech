<script setup>
import { computed } from 'vue';
import { marqueeItems } from '@/data/portfolio';
import { useNavigation } from '@/composables/useNavigation';
import Navbar from '@/components/Navbar.vue';
import HeroSection from '@/components/HeroSection.vue';
import AboutSection from '@/components/AboutSection.vue';
import ProjectsSection from '@/components/ProjectsSection.vue';
import AboutProcessSection from '@/components/AboutProcessSection.vue';
import ContactSection from '@/components/ContactSection.vue';
import AlcesStage from '@/components/AlcesStage.vue';
import WhatsAppFab from '@/components/WhatsAppFab.vue';

const { currentPage } = useNavigation();

const pageComponents = {
  inicio: HeroSection,
  servicios: AboutSection,
  proyectos: ProjectsSection,
  nosotros: AboutProcessSection,
  contacto: ContactSection,
};

const activeComponent = computed(() => pageComponents[currentPage.value] || HeroSection);
const isHome = computed(() => currentPage.value === 'inicio');
</script>

<template>
  <div class="app-shell">
    <Navbar />

    <div class="split-workspace" :class="{ 'is-fullpage': !isHome }">
      <!-- Main Content Column (Split 52% on Inicio, Full 100% Width on Inner Pages) -->
      <main :class="isHome ? 'split-left' : 'full-page-main'">
        <div :class="isHome ? 'split-left-inner' : 'container'">
          <Transition name="page-fade" mode="out-in">
            <component :is="activeComponent" :key="currentPage" />
          </Transition>
        </div>
      </main>

      <!-- Organic Curved Edge Divider (Only on Inicio Split-Screen) -->
      <div v-if="isHome" class="split-wave-divider" aria-hidden="true">
        <svg viewBox="0 0 90 800" preserveAspectRatio="none">
          <path
            d="M0,0 L42,0 C82,130 14,250 56,390 C92,520 20,660 54,800 L0,800 Z"
            fill="#ffffff"
          />
        </svg>
      </div>

      <!-- Persistent 3D Alces Stage (Full Studio on Inicio, Miniature Roaming Companion on Inner Pages) -->
      <AlcesStage :mini="!isHome" />
    </div>

    <!-- Bottom Full-Bleed Marquee -->
    <div class="app-marquee" aria-hidden="true">
      <div class="marquee-track">
        <div class="marquee-group">
          <span v-for="(item, idx) in marqueeItems" :key="`m1-${idx}`" class="marquee-item">
            <span class="marquee-dot">✦</span>
            {{ item }}
          </span>
        </div>
        <div class="marquee-group">
          <span v-for="(item, idx) in marqueeItems" :key="`m2-${idx}`" class="marquee-item">
            <span class="marquee-dot">✦</span>
            {{ item }}
          </span>
        </div>
      </div>
    </div>

    <WhatsAppFab />
  </div>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #ffffff;
}

.split-workspace {
  position: relative;
  flex: 1;
  padding-top: 66px;
  display: grid;
  grid-template-columns: 52% 48%;
  min-height: calc(100vh - 44px);
}

.split-workspace.is-fullpage {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.split-left {
  background: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px 52px 20px 32px;
  position: relative;
  z-index: 3;
}

@media (max-height: 820px) and (min-width: 1101px) {
  .split-left {
    padding: 14px 44px 14px 28px;
  }
}

.split-left-inner {
  width: 100%;
  max-width: 590px;
}

.full-page-main {
  width: 100%;
  background: #ffffff;
  padding: 36px 0 44px;
  position: relative;
  z-index: 3;
}

.split-wave-divider {
  position: absolute;
  top: 66px;
  bottom: 0;
  left: calc(52% - 2px);
  width: 74px;
  z-index: 4;
  pointer-events: none;
}

.split-wave-divider svg {
  width: 100%;
  height: 100%;
  display: block;
}

.app-marquee {
  background: #09090b;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding: 13px 0;
  overflow: hidden;
}

.marquee-track {
  display: flex;
  width: max-content;
  animation: marqueeLoop 30s linear infinite;
}

.marquee-group {
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

.marquee-item {
  display: inline-flex;
  align-items: center;
  gap: 16px;
  padding-right: 28px;
  font-family: var(--font-display);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #ffffff;
  white-space: nowrap;
}

.marquee-dot {
  color: #00b8ff;
}

@keyframes marqueeLoop {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

.page-fade-enter-active,
.page-fade-leave-active {
  transition: opacity 0.22s ease, transform 0.22s ease;
}

.page-fade-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.page-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@media (max-width: 991px) {
  .split-workspace {
    grid-template-columns: 1fr;
    min-height: auto;
  }

  .split-wave-divider {
    display: none;
  }

  .split-left {
    justify-content: center;
    padding: 28px 20px 32px;
  }

  .full-page-main {
    padding: 24px 0 36px;
  }
}
</style>
