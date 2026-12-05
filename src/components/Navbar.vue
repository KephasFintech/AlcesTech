<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useProjectBuilder } from '@/composables/useProjectBuilder';
import { useNavigation } from '@/composables/useNavigation';
import alcesLogo from '@/assets/alces-tech-logo.jpg';

const { openWhatsAppOrCart } = useProjectBuilder();
const { currentPage, navigateTo } = useNavigation();

const isScrolled = ref(false);
const isMenuOpen = ref(false);

const links = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'contacto', label: 'Contacto' },
];

const goTo = (id) => {
  navigateTo(id);
  isMenuOpen.value = false;
};

const onScroll = () => {
  isScrolled.value = window.scrollY > 16;
};

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
});

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll);
});
</script>

<template>
  <header
    class="navbar navbar-expand-lg fixed-top alces-nav"
    :class="{ 'is-scrolled': isScrolled }"
  >
    <div class="container">
      <a
        href="/"
        class="navbar-brand d-flex align-items-center gap-2 text-decoration-none"
        @click.prevent="goTo('inicio')"
      >
        <img :src="alcesLogo" alt="Alces Tech" class="nav-logo" />
        <span class="font-display fw-bold fs-5 brand-wordmark">
          ALCES <span>TECH</span>
        </span>
      </a>

      <button
        class="navbar-toggler border-0 shadow-none text-white"
        type="button"
        aria-label="Abrir menú"
        :aria-expanded="String(isMenuOpen)"
        @click="isMenuOpen = !isMenuOpen"
      >
        <i class="bi fs-3" :class="isMenuOpen ? 'bi-x-lg' : 'bi-list'"></i>
      </button>

      <nav class="collapse navbar-collapse" :class="{ show: isMenuOpen }">
        <ul class="navbar-nav mx-auto gap-lg-4 pt-3 pt-lg-0">
          <li v-for="link in links" :key="link.id" class="nav-item">
            <a
              :href="link.id === 'inicio' ? '/' : `/${link.id}`"
              class="nav-link editorial-link"
              :class="{ active: currentPage === link.id }"
              @click.prevent="goTo(link.id)"
            >
              {{ link.label }}
            </a>
          </li>
        </ul>

        <div class="pt-3 pt-lg-0">
          <button
            type="button"
            class="btn btn-nav-cta btn-sm px-4 py-2 d-inline-flex align-items-center gap-2"
            @click="
              isMenuOpen = false;
              openWhatsAppOrCart();
            "
          >
            <i class="bi bi-whatsapp"></i>
            Pedir por WhatsApp
          </button>
        </div>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.alces-nav {
  background: rgba(9, 9, 11, 0.96);
  backdrop-filter: blur(14px);
  padding: 14px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  transition: padding 0.22s ease, box-shadow 0.22s ease;
}

.alces-nav.is-scrolled {
  padding: 10px 0;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
}

.nav-logo {
  width: 38px;
  height: 38px;
  object-fit: cover;
  border-radius: 9px;
  border: 1px solid rgba(255, 255, 255, 0.14);
}

.brand-wordmark {
  color: #ffffff;
  letter-spacing: 0.08em;
}

.brand-wordmark span {
  color: #00b8ff;
}

.editorial-link {
  position: relative;
  color: #a1a1aa;
  font-weight: 500;
  font-size: 0.92rem;
  padding: 6px 2px !important;
  transition: color 0.2s ease;
}

.editorial-link:hover,
.editorial-link.active {
  color: #ffffff;
}

.editorial-link.active::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -2px;
  height: 2px;
  border-radius: 999px;
  background: #00b8ff;
}

.btn-nav-cta {
  background: #25d366;
  color: #ffffff;
  border: 1px solid #25d366;
  border-radius: 999px;
  font-weight: 600;
  box-shadow: 0 6px 18px rgba(37, 211, 102, 0.28);
  transition: transform 0.2s ease, background 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.btn-nav-cta:hover {
  background: #1ebe5d;
  border-color: #1ebe5d;
  color: #ffffff;
  box-shadow: 0 8px 22px rgba(37, 211, 102, 0.38);
  transform: translateY(-1px);
}
</style>
