import { ref } from 'vue';
import { useProjectBuilder } from '@/composables/useProjectBuilder';
import { useMascotStage } from '@/composables/useMascotStage';
import { useMascotAudio } from '@/composables/useMascotAudio';

const AI_ENDPOINT =
  import.meta.env.VITE_ALCITO_AI_URL || 'https://ai.alcestech.dev/chat';

const chatHistory = ref([]);
const isThinking = ref(false);
const showWhatsAppShortcut = ref(false);

const stripMarkdown = (raw) =>
  String(raw || '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`~#]+/g, '')
    .replace(/^\s*[-•·]\s+/gm, '')
    .replace(/\n{2,}/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export function useAlcitoChat() {
  const { selectedModules, setAlcitoSummary } = useProjectBuilder();
  const { speakDialogue } = useMascotStage();
  const { playPokeSound } = useMascotAudio();

  const askAlcito = async (rawText, customTag = 'Alcito · Asesor IA') => {
    const text = (rawText || '').trim();
    if (!text || isThinking.value) return false;

    playPokeSound();
    isThinking.value = true;

    const nextHistory = [
      ...chatHistory.value.slice(-7),
      { role: 'user', content: text.slice(0, 500) },
    ];
    chatHistory.value = nextHistory;

    speakDialogue('Pensando la mejor opción para ti...', customTag, 'agree', false);

    try {
      const response = await fetch(AI_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextHistory,
          selectedModules: selectedModules.value.map((m) => m.fullName),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.reply) {
        throw new Error(data.error || 'No se pudo conectar con Alcito IA.');
      }

      const cleanReply = stripMarkdown(data.reply);
      if (data.waSummary) {
        setAlcitoSummary(data.waSummary);
      }

      chatHistory.value = [
        ...nextHistory.slice(-7),
        { role: 'assistant', content: cleanReply },
      ];
      showWhatsAppShortcut.value = Boolean(data.suggestWhatsApp);

      speakDialogue(
        cleanReply,
        customTag,
        data.suggestWhatsApp ? 'clap' : 'hablando',
        true
      );
      return true;
    } catch {
      showWhatsAppShortcut.value = true;
      speakDialogue(
        'En este momento estoy conectado directo con nuestro equipo en WhatsApp. Toca el botón verde y te atendemos al instante.',
        'Atención directa',
        'hablando',
        true
      );
      return false;
    } finally {
      isThinking.value = false;
    }
  };

  return {
    chatHistory,
    isThinking,
    showWhatsAppShortcut,
    askAlcito,
  };
}
