<script setup>
import { reactive, ref } from 'vue';
import { CONTACT_EMAIL, contactMethods } from '@/data/portfolio';
import { useProjectBuilder } from '@/composables/useProjectBuilder';
import { useNavigation } from '@/composables/useNavigation';
import { useMascotStage } from '@/composables/useMascotStage';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_KEY || '886f707b-b142-4532-b58d-9c57e5fccaec';

const {
  selectedModules,
  clientName,
  businessType,
  toggleModule,
  whatsappUrl,
  openWhatsAppOrCart,
} = useProjectBuilder();
const { navigateTo } = useNavigation();
const { speakDialogue } = useMascotStage();

const form = reactive({
  email: '',
  message: '',
});

const isSubmitting = ref(false);
const statusMessage = ref('');
const statusType = ref('');

const handleSubmit = async () => {
  const name = clientName.value.trim();
  const business = businessType.value.trim();
  const email = form.email.trim();
  const message = form.message.trim();
  const modules = selectedModules.value.map((m) => m.fullName);

  if (!name || !business || !email || !message) {
    statusMessage.value = 'Por favor completa tu nombre, tipo de negocio, correo y mensaje.';
    statusType.value = 'danger';
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    statusMessage.value = 'Ingresa un correo electrónico válido.';
    statusType.value = 'danger';
    return;
  }

  isSubmitting.value = true;
  statusMessage.value = '';
  statusType.value = '';

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `Nueva solicitud web — ${name} (${business})`,
        from_name: 'Alces Tech · Formulario Web',
        replyto: email,
        botcheck: '',
        Nombre: name,
        Negocio: business,
        Correo: email,
        Modulos: modules.length ? modules.join(', ') : 'Por definir en asesoría',
        Mensaje: message,
      }),
    });

    const data = await response.json();
    if (!response.ok || !data.success) {
      throw new Error(data.message || 'Error al enviar');
    }

    statusMessage.value = '¡Mensaje enviado con éxito! Te responderemos muy pronto a tu correo.';
    statusType.value = 'success';
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq('track', 'Lead', {
        content_name: 'Formulario Contacto Web',
        content_category: business || 'Proyecto Web',
      });
    }
    speakDialogue(
      `¡Gracias ${name}! Recibimos tu solicitud en nuestro correo y te responderemos muy pronto.`,
      'Enviado',
      'clap'
    );
    clientName.value = '';
    businessType.value = '';
    form.email = '';
    form.message = '';
  } catch {
    statusMessage.value =
      `No se pudo enviar en este momento. Puedes escribirnos directamente por WhatsApp o a ${CONTACT_EMAIL}.`;
    statusType.value = 'danger';
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<template>
  <section id="contacto">
    <div class="row g-5 align-items-start">
      <div class="col-lg-5">
        <p class="eyebrow mb-2">DIAGNÓSTICO Y COTIZACIÓN</p>
        <h2 class="h2 fw-bold text-dark mb-2" style="letter-spacing: -0.02em">
          ¿Tienes un sistema que construir, optimizar o llevar a producción?
        </h2>
        <p class="small text-secondary lh-lg mb-4">
          Cuéntanos qué necesitas resolver y te diremos exactamente cómo podemos estructurarlo, cuánto tiempo tomará y cuál es la mejor ruta técnica.
        </p>

        <!-- Selected Modules Summary -->
        <div class="mb-4">
          <div class="small fw-semibold text-uppercase text-muted mb-2" style="letter-spacing: 0.08em; font-size: 0.7rem">
            Resumen de tu selección ({{ selectedModules.length }})
          </div>
          <div class="d-flex flex-wrap gap-2">
            <button
              v-for="mod in selectedModules"
              :key="mod.id"
              type="button"
              class="summary-pill"
              @click="toggleModule(mod.id)"
            >
              <i class="bi" :class="mod.icon"></i>
              {{ mod.fullName }}
              <i class="bi bi-x"></i>
            </button>
            <a
              v-if="!selectedModules.length"
              href="/"
              class="small text-decoration-none"
              style="color: #009ce0"
              @click.prevent="navigateTo('inicio')"
            >
              ← Elegir módulos en Inicio
            </a>
          </div>
        </div>

        <!-- Direct Links (Team + Email + WhatsApp, no public phone numbers) -->
        <div class="contact-links-list">
          <template v-for="method in contactMethods" :key="method.label">
            <div
              v-if="method.isStatic"
              class="contact-link-row d-flex align-items-center justify-content-between py-2"
            >
              <span class="d-flex align-items-center gap-2 small text-dark fw-medium">
                <i class="bi text-secondary" :class="method.icon"></i>
                {{ method.label }}
              </span>
              <span class="small text-secondary">{{ method.value }}</span>
            </div>
            <a
              v-else
              :href="method.isWhatsApp ? whatsappUrl : method.href"
              :target="method.external ? '_blank' : undefined"
              :rel="method.external ? 'noopener noreferrer' : undefined"
              class="contact-link-row d-flex align-items-center justify-content-between py-2 text-decoration-none"
              @click="method.isWhatsApp ? ($event.preventDefault(), openWhatsAppOrCart()) : undefined"
            >
              <span class="d-flex align-items-center gap-2 small text-dark fw-medium">
                <i class="bi text-secondary" :class="method.icon"></i>
                {{ method.label }}
              </span>
              <span class="small text-secondary">{{ method.value }}</span>
            </a>
          </template>
        </div>
      </div>

      <div class="col-lg-6 offset-lg-1">
        <!-- Open Underlined Form -->
        <form id="contact-form" novalidate @submit.prevent="handleSubmit">
          <div class="row g-3 mb-3">
            <div class="col-sm-6">
              <label for="name" class="form-label small fw-semibold text-uppercase text-muted" style="letter-spacing: 0.08em; font-size: 0.7rem">
                Nombre completo
              </label>
              <input
                id="name"
                v-model="clientName"
                type="text"
                name="name"
                class="form-control editorial-input"
                placeholder="Carlos Méndez"
                required
              />
            </div>

            <div class="col-sm-6">
              <label for="business" class="form-label small fw-semibold text-uppercase text-muted" style="letter-spacing: 0.08em; font-size: 0.7rem">
                Tipo de negocio
              </label>
              <input
                id="business"
                v-model="businessType"
                type="text"
                name="business"
                class="form-control editorial-input"
                placeholder="Ej. Tienda, clínica, academia..."
                required
              />
            </div>
          </div>

          <div class="mb-3">
            <label for="email" class="form-label small fw-semibold text-uppercase text-muted" style="letter-spacing: 0.08em; font-size: 0.7rem">
              Correo electrónico
            </label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              name="email"
              class="form-control editorial-input"
              placeholder="carlos@empresa.com"
              required
            />
          </div>

          <div class="mb-4">
            <label for="message" class="form-label small fw-semibold text-uppercase text-muted" style="letter-spacing: 0.08em; font-size: 0.7rem">
              Cuéntanos sobre tu proyecto
            </label>
            <textarea
              id="message"
              v-model="form.message"
              name="message"
              rows="4"
              class="form-control editorial-input"
              placeholder="Objetivos, plazos estimados o retos técnicos..."
              required
            ></textarea>
          </div>

          <div class="d-flex flex-wrap align-items-center gap-3">
            <button
              type="submit"
              class="btn btn-alces-primary d-inline-flex align-items-center gap-2"
              id="submit-btn"
              :disabled="isSubmitting"
            >
              {{ isSubmitting ? 'Enviando...' : 'Enviar detalles del proyecto' }}
              <i class="bi bi-arrow-right"></i>
            </button>

            <a
              :href="whatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-alces-outline d-inline-flex align-items-center gap-2"
              @click.prevent="openWhatsAppOrCart"
            >
              <i class="bi bi-whatsapp text-success"></i>
              Hablemos por WhatsApp
            </a>
          </div>

          <div
            v-if="statusMessage"
            class="small fw-medium mt-3"
            :class="statusType === 'success' ? 'text-success' : 'text-danger'"
            role="status"
            aria-live="polite"
          >
            {{ statusMessage }}
          </div>
        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>
.summary-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 999px;
  border: 1px solid #d4d4d8;
  background: #f4f4f5;
  color: #09090b;
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
}

.summary-pill:hover {
  border-color: #009ce0;
}

.contact-links-list {
  border-top: 1px solid #e4e4e7;
}

.contact-link-row {
  border-bottom: 1px solid #e4e4e7;
  transition: padding-left 0.2s ease;
}

.contact-link-row:hover {
  padding-left: 6px;
}

.editorial-input {
  background: transparent;
  border: 0;
  border-bottom: 1.5px solid #d4d4d8;
  border-radius: 0;
  padding: 8px 0;
  color: #09090b;
  font-size: 0.92rem;
  box-shadow: none !important;
  transition: border-color 0.2s ease;
}

.editorial-input:focus {
  background: transparent;
  border-bottom-color: #009ce0;
}
</style>
