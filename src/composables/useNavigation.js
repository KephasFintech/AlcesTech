import { ref } from 'vue';

const VALID_PAGES = ['inicio', 'servicios', 'proyectos', 'nosotros', 'contacto'];

const PAGE_TITLES = {
  inicio: 'Alces Tech | Desarrollo de Software, SaaS, IA e Infraestructura Cloud',
  servicios: 'Servicios | Alces Tech',
  proyectos: 'Proyectos | Alces Tech',
  nosotros: 'Nosotros | Alces Tech',
  contacto: 'Contacto | Alces Tech',
};

const pageToPath = (pageId) => (pageId === 'inicio' ? '/' : `/${pageId}`);

const resolvePageFromLocation = () => {
  if (typeof window === 'undefined') return 'inicio';

  const cleanPath = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (cleanPath === 'sobre-mi' || cleanPath === 'proceso') return 'nosotros';
  if (VALID_PAGES.includes(cleanPath)) return cleanPath;

  // Backwards-compatible fallback for old #hash links
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'sobre-mi' || hash === 'proceso') return 'nosotros';
  if (VALID_PAGES.includes(hash)) return hash;

  return 'inicio';
};

const syncTitle = (pageId) => {
  if (typeof document !== 'undefined') {
    document.title = PAGE_TITLES[pageId] || PAGE_TITLES.inicio;
  }
};

const currentPage = ref(resolvePageFromLocation());

if (typeof window !== 'undefined') {
  // Normalize legacy hash URLs (e.g. /#servicios -> /servicios) without reload
  const desiredPath = pageToPath(currentPage.value);
  if (window.location.hash || window.location.pathname !== desiredPath) {
    window.history.replaceState(null, '', desiredPath);
  }
  syncTitle(currentPage.value);

  window.addEventListener('popstate', () => {
    const next = resolvePageFromLocation();
    currentPage.value = next;
    syncTitle(next);
  });
}

export function useNavigation() {
  const navigateTo = (pageId) => {
    const target = VALID_PAGES.includes(pageId) ? pageId : 'inicio';
    currentPage.value = target;
    syncTitle(target);
    if (typeof window !== 'undefined') {
      const nextPath = pageToPath(target);
      if (window.location.pathname !== nextPath || window.location.hash) {
        window.history.pushState(null, '', nextPath);
      }
      if (typeof window.fbq === 'function') {
        window.fbq('track', 'PageView');
        if (target === 'proyectos' || target === 'servicios') {
          window.fbq('track', 'ViewContent', { content_name: target });
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return {
    currentPage,
    navigateTo,
    pageToPath,
  };
}
