import { ref } from 'vue';

const VALID_PAGES = ['inicio', 'servicios', 'nosotros', 'contacto'];

const getInitialPage = () => {
  if (typeof window === 'undefined') return 'inicio';
  const hash = window.location.hash.replace('#', '');
  if (hash === 'sobre-mi' || hash === 'proceso') return 'nosotros';
  return VALID_PAGES.includes(hash) ? hash : 'inicio';
};

const currentPage = ref(getInitialPage());

if (typeof window !== 'undefined') {
  window.addEventListener('hashchange', () => {
    const hash = window.location.hash.replace('#', '');
    if (hash === 'sobre-mi' || hash === 'proceso') {
      currentPage.value = 'nosotros';
    } else if (VALID_PAGES.includes(hash)) {
      currentPage.value = hash;
    }
  });
}

export function useNavigation() {
  const navigateTo = (pageId) => {
    const target = VALID_PAGES.includes(pageId) ? pageId : 'inicio';
    currentPage.value = target;
    if (typeof window !== 'undefined') {
      if (window.location.hash !== `#${target}`) {
        window.history.pushState(null, '', `#${target}`);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return {
    currentPage,
    navigateTo,
  };
}
