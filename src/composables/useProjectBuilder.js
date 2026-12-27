import { ref, computed } from 'vue';
import { builderModules, WHATSAPP_CONTACTS, WHATSAPP_NUMBER } from '@/data/portfolio';

const selectedIds = ref([]);
const clientName = ref('');
const businessType = ref('');
const preferredTime = ref('');
const SUMMARY_STORAGE_KEY = 'alces_alcito_summary_v1';
const SUMMARY_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours

const loadStoredSummary = () => {
  if (typeof window === 'undefined') return '';
  try {
    const raw = JSON.parse(window.localStorage.getItem(SUMMARY_STORAGE_KEY) || 'null');
    if (raw && typeof raw.text === 'string' && Date.now() - Number(raw.ts || 0) < SUMMARY_TTL_MS) {
      return raw.text;
    }
  } catch {}
  return '';
};

const alcitoSummary = ref(loadStoredSummary());
const STORAGE_KEY = 'alces_wa_rr_idx';

const getNextRoundRobinIndex = () => {
  if (typeof window === 'undefined') return 0;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    const nextIdx =
      stored === null
        ? Math.floor(Math.random() * WHATSAPP_CONTACTS.length)
        : (Number(stored) + 1) % WHATSAPP_CONTACTS.length;
    window.localStorage.setItem(STORAGE_KEY, String(nextIdx));
    return nextIdx;
  } catch {
    return Math.floor(Math.random() * WHATSAPP_CONTACTS.length);
  }
};

const currentWaIndex = ref(getNextRoundRobinIndex());
const selectedWhatsappNumber = computed(
  () => WHATSAPP_CONTACTS[currentWaIndex.value]?.number || WHATSAPP_NUMBER
);
const isConsultationMode = ref(false);
const isCartOpen = ref(false);

export function useProjectBuilder() {
  const selectedModules = computed(() =>
    builderModules.filter((m) => selectedIds.value.includes(m.id))
  );

  const isSelected = (id) => selectedIds.value.includes(id);

  const toggleModule = (id) => {
    isConsultationMode.value = false;
    if (selectedIds.value.includes(id)) {
      selectedIds.value = selectedIds.value.filter((item) => item !== id);
      return false;
    }
    selectedIds.value = [...selectedIds.value, id];
    return true;
  };

  const applyPreset = (ids) => {
    isConsultationMode.value = false;
    selectedIds.value = [...ids];
  };

  const startConsultation = () => {
    isConsultationMode.value = true;
    isCartOpen.value = true;
  };

  const setAlcitoSummary = (text) => {
    const clean = String(text || '').trim();
    if (clean) {
      alcitoSummary.value = clean.slice(0, 260);
      if (typeof window !== 'undefined') {
        try {
          window.localStorage.setItem(
            SUMMARY_STORAGE_KEY,
            JSON.stringify({ text: alcitoSummary.value, ts: Date.now() })
          );
        } catch {}
      }
    }
  };

  const getAlcitoSummary = () => alcitoSummary.value;

  const buildWhatsAppMessage = () => {
    const names = selectedModules.value.map((m) => m.fullName);
    const nameLine = clientName.value.trim();
    const bizLine = businessType.value.trim();
    const timeLine = preferredTime.value.trim();
    const chatSummary = getAlcitoSummary();

    if (isConsultationMode.value) {
      const lines = [
        'Hola equipo de *Alces Tech*, quisiera agendar una cita breve de asesoría para definir qué necesita mi negocio:',
        '',
        `*Nombre:* ${nameLine || 'Por definir'}`,
        `*Negocio:* ${bizLine || 'Por definir'}`,
      ];
      if (timeLine) {
        lines.push(`*Horario preferido:* ${timeLine}`);
      }
      if (chatSummary) {
        lines.push(`*Lo que comenté con Alcito:* ${chatSummary}`);
      }
      lines.push('', 'Quedo atento para confirmar.');
      return lines.join('\n');
    }

    const lines = [
      'Hola equipo de *Alces Tech*, quiero solicitar un diagnóstico / cotización:',
      '',
      `*Nombre:* ${nameLine || 'Por definir'}`,
      `*Negocio:* ${bizLine || 'Por definir'}`,
    ];

    if (names.length) {
      lines.push('*Soluciones de interés:*');
      names.forEach((n) => lines.push(`- ${n}`));
    } else if (!chatSummary) {
      lines.push('*Soluciones de interés:* Necesito asesoría para definir los módulos de mi proyecto.');
    }

    if (chatSummary) {
      lines.push(`*Resumen de mi consulta con Alcito:* ${chatSummary}`);
    }

    lines.push('', 'Quedo atento para conversar.');
    return lines.join('\n');
  };

  const buildWhatsAppUrl = (number = selectedWhatsappNumber.value) =>
    `https://wa.me/${number}?text=${encodeURIComponent(buildWhatsAppMessage())}`;

  const whatsappUrl = computed(() => buildWhatsAppUrl(selectedWhatsappNumber.value));

  const rotateWhatsAppContact = () => {
    currentWaIndex.value = getNextRoundRobinIndex();
  };

  const openWhatsApp = () => {
    const url = buildWhatsAppUrl(selectedWhatsappNumber.value);
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq('track', 'Contact', {
        content_name: 'WhatsApp Alces Tech',
        content_category: isConsultationMode.value ? 'Asesoria' : 'Cotizacion',
      });
    }
    window.open(url, '_blank', 'noopener,noreferrer');
    rotateWhatsAppContact();
  };

  const openWhatsAppOrCart = () => {
    isConsultationMode.value = false;
    if (clientName.value.trim() && businessType.value.trim()) {
      openWhatsApp();
    } else {
      isCartOpen.value = true;
    }
  };

  return {
    selectedIds,
    selectedModules,
    clientName,
    businessType,
    preferredTime,
    selectedWhatsappNumber,
    whatsappContacts: WHATSAPP_CONTACTS,
    isConsultationMode,
    isCartOpen,
    isSelected,
    toggleModule,
    applyPreset,
    startConsultation,
    setAlcitoSummary,
    getAlcitoSummary,
    buildWhatsAppUrl,
    whatsappUrl,
    openWhatsApp,
    openWhatsAppOrCart,
  };
}
