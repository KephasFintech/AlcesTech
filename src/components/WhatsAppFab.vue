<script setup>
import { ref } from 'vue';
import { useProjectBuilder } from '@/composables/useProjectBuilder';
import { useNavigation } from '@/composables/useNavigation';

const {
  selectedModules,
  clientName,
  businessType,
  preferredTime,
  selectedWhatsappNumber,
  whatsappContacts,
  isConsultationMode,
  isCartOpen,
  toggleModule,
  whatsappUrl,
} = useProjectBuilder();
const { navigateTo } = useNavigation();

const formError = ref('');

const onSendWhatsApp = () => {
  if (!clientName.value.trim() || !businessType.value.trim()) {
    formError.value = 'Completa tu nombre y tipo de negocio para enviar.';
    return;
  }
  formError.value = '';
  window.open(whatsappUrl.value, '_blank', 'noopener,noreferrer');
};
</script>

<template>
  <div class="cart-fab-wrapper">
    <!-- Expandable Project Cart + Quick Info Popover -->
    <Transition name="cart-pop">
      <div v-if="isCartOpen" class="cart-popover" role="dialog" aria-label="Resumen de tu proyecto">
        <div class="d-flex align-items-center justify-content-between pb-2 mb-2 border-bottom">
          <span class="fw-bold small text-dark">
            <i
              class="bi me-1"
              :class="isConsultationMode ? 'bi-calendar2-check-fill' : 'bi-bag-check-fill'"
              style="color: #009ce0"
            ></i>
            {{ isConsultationMode ? 'Agendar cita de asesoría' : `Tu proyecto (${selectedModules.length})` }}
          </span>
          <button
            type="button"
            class="btn-close-cart"
            aria-label="Cerrar resumen"
            @click="isCartOpen = false"
          >
            <i class="bi bi-x-lg"></i>
          </button>
        </div>

        <!-- Mode Switcher inside Cart -->
        <div class="cart-mode-tabs d-flex gap-1 p-1 rounded-pill mb-3">
          <button
            type="button"
            class="mode-tab"
            :class="{ active: !isConsultationMode }"
            @click="isConsultationMode = false"
          >
            Cotizar módulos
          </button>
          <button
            type="button"
            class="mode-tab"
            :class="{ active: isConsultationMode }"
            @click="isConsultationMode = true"
          >
            No sé aún · Cita
          </button>
        </div>

        <template v-if="!isConsultationMode">
          <div v-if="selectedModules.length" class="cart-list mb-3">
            <div
              v-for="mod in selectedModules"
              :key="mod.id"
              class="cart-item d-flex align-items-center justify-content-between gap-2 py-2"
            >
              <div class="d-flex align-items-center gap-2 min-w-0">
                <i class="bi flex-shrink-0" :class="mod.icon" style="color: #009ce0"></i>
                <span class="small fw-medium text-dark text-truncate">{{ mod.fullName }}</span>
              </div>
              <button
                type="button"
                class="cart-remove-btn"
                title="Quitar"
                @click="toggleModule(mod.id)"
              >
                <i class="bi bi-x"></i>
              </button>
            </div>
          </div>

          <p v-else class="small text-secondary mb-3">
            Aún no has seleccionado opciones. Cambia a <strong>No sé aún · Cita</strong> y te orientamos.
          </p>
        </template>

        <p v-else class="small text-secondary mb-3">
          Cuéntanos quién eres y agendamos una reunión corta para definir exactamente lo que necesita tu negocio.
        </p>

        <!-- Quick Name, Business Type & Optional Preferred Time -->
        <div class="d-flex flex-column gap-2 mb-3">
          <input
            v-model="clientName"
            type="text"
            class="form-control form-control-sm cart-input"
            placeholder="Tu nombre completo"
            aria-label="Tu nombre completo"
            @input="formError = ''"
          />
          <input
            v-model="businessType"
            type="text"
            class="form-control form-control-sm cart-input"
            placeholder="Tipo de negocio (ej. tienda, clínica...)"
            aria-label="Tipo de negocio"
            @input="formError = ''"
          />
          <input
            v-if="isConsultationMode"
            v-model="preferredTime"
            type="text"
            class="form-control form-control-sm cart-input"
            placeholder="Día / hora preferida (opcional)"
            aria-label="Día y horario preferido"
          />
          <div v-if="formError" class="text-danger" style="font-size: 0.72rem">
            {{ formError }}
          </div>
        </div>

        <!-- Developer WhatsApp Selector -->
        <div class="mb-2">
          <div class="text-muted mb-1" style="font-size: 0.68rem; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase">
            Enviar a:
          </div>
          <div class="d-flex gap-1">
            <button
              v-for="contact in whatsappContacts"
              :key="contact.id"
              type="button"
              class="advisor-pill"
              :class="{ active: selectedWhatsappNumber === contact.number }"
              @click="selectedWhatsappNumber = contact.number"
            >
              <i class="bi bi-whatsapp"></i>
              {{ contact.display }}
            </button>
          </div>
        </div>

        <div class="d-grid gap-2">
          <button
            type="button"
            class="btn btn-alces-primary btn-sm py-2 d-inline-flex align-items-center justify-content-center gap-2"
            @click="onSendWhatsApp"
          >
            <i class="bi bi-whatsapp" style="color: #25d366"></i>
            {{ isConsultationMode ? 'Agendar cita por WhatsApp' : 'Enviar a WhatsApp' }}
          </button>
          <a
            href="/contacto"
            class="btn btn-alces-outline btn-sm py-1 text-center"
            @click.prevent="
              isCartOpen = false;
              navigateTo('contacto');
            "
          >
            Ir al formulario de correo
          </a>
        </div>
      </div>
    </Transition>

    <!-- Floating Cart / WhatsApp Trigger -->
    <button
      type="button"
      class="whatsapp-fab"
      :aria-expanded="String(isCartOpen)"
      aria-label="Ver resumen de tu proyecto y cotizar por WhatsApp"
      title="Ver tu proyecto y cotizar"
      @click="isCartOpen = !isCartOpen"
    >
      <i class="bi fs-4" :class="isCartOpen ? 'bi-x-lg' : 'bi-whatsapp'"></i>
      <span v-if="selectedModules.length && !isCartOpen" class="fab-count">
        {{ selectedModules.length }}
      </span>
    </button>
  </div>
</template>

<style scoped>
.cart-fab-wrapper {
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 1050;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 12px;
}

.cart-popover {
  width: 310px;
  background: #ffffff;
  border: 1px solid #e4e4e7;
  border-radius: 18px;
  padding: 16px;
  box-shadow: 0 20px 44px rgba(0, 0, 0, 0.25);
}

.btn-close-cart {
  border: 0;
  background: transparent;
  color: #71717a;
  font-size: 0.78rem;
  cursor: pointer;
}

.btn-close-cart:hover {
  color: #09090b;
}

.cart-mode-tabs {
  background: #f4f4f5;
}

.mode-tab {
  flex: 1;
  border: 0;
  background: transparent;
  color: #52525b;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 5px 8px;
  border-radius: 999px;
  cursor: pointer;
  transition: background 0.18s ease, color 0.18s ease;
}

.mode-tab.active {
  background: #09090b;
  color: #ffffff;
}

.cart-list {
  max-height: 165px;
  overflow-y: auto;
}

.cart-item {
  border-bottom: 1px solid #f4f4f5;
}

.cart-item:last-child {
  border-bottom: 0;
}

.cart-remove-btn {
  border: 0;
  background: #f4f4f5;
  color: #52525b;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  cursor: pointer;
}

.cart-remove-btn:hover {
  background: #09090b;
  color: #ffffff;
}

.cart-input {
  border-radius: 10px;
  border: 1px solid #d4d4d8;
  padding: 8px 11px;
  font-size: 0.82rem;
  color: #09090b;
  box-shadow: none !important;
}

.cart-input:focus {
  border-color: #009ce0;
}

.advisor-pill {
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 5px 8px;
  border-radius: 999px;
  border: 1px solid #d4d4d8;
  background: #f4f4f5;
  color: #3f3f46;
  font-size: 0.7rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.16s ease, color 0.16s ease, border-color 0.16s ease;
}

.advisor-pill.active {
  background: #09090b;
  border-color: #09090b;
  color: #ffffff;
}

.advisor-pill.active i {
  color: #25d366;
}

.whatsapp-fab {
  position: relative;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  border: 0;
  background: #25d366;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 12px 26px rgba(37, 211, 102, 0.35);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.whatsapp-fab:hover {
  transform: translateY(-3px) scale(1.05);
  box-shadow: 0 16px 32px rgba(37, 211, 102, 0.48);
}

.fab-count {
  position: absolute;
  top: -4px;
  right: -4px;
  min-width: 22px;
  height: 22px;
  padding: 0 5px;
  border-radius: 999px;
  background: #09090b;
  border: 2px solid #ffffff;
  color: #ffffff;
  font-size: 0.7rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cart-pop-enter-active,
.cart-pop-leave-active {
  transition: opacity 0.22s ease, transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}

.cart-pop-enter-from,
.cart-pop-leave-to {
  opacity: 0;
  transform: translateY(12px) scale(0.96);
}
</style>
