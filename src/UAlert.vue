<script setup lang="ts">
import { useUiloLocale } from '@uilo/kit-config';

import type { Emits, Props, Slots } from './alert.types';

withDefaults(defineProps<Props>(), {
  variant: 'info',
  title: '',
  closable: false,
  closeLabel: '',
});

const emit = defineEmits<Emits>();
const { locale } = useUiloLocale();
defineSlots<Slots>();
</script>

<template>
  <div class="u-alert" :class="`u-alert--${variant}`" role="alert">
    <div class="u-alert__content">
      <p v-if="title || $slots.title" class="u-alert__title">
        <slot name="title">{{ title }}</slot>
      </p>
      <div class="u-alert__body"><slot /></div>
    </div>
    <button
      v-if="closable"
      type="button"
      class="u-alert__close"
      :aria-label="closeLabel || locale.common.close"
      @click="emit('close')"
    >
      ×
    </button>
  </div>
</template>

<style scoped>
.u-alert {
  display: flex;
  align-items: flex-start;
  gap: var(--uilo-space-3);
  padding: var(--uilo-space-3) var(--uilo-space-4);
  border: 1px solid transparent;
  border-radius: var(--uilo-radius-md);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-13);
  line-height: var(--uilo-line-height-body);
}

.u-alert--info {
  border-color: var(--uilo-color-state-info);
  background: var(--uilo-color-state-info-bg);
  color: var(--uilo-color-state-info-fg);
}

.u-alert--success {
  border-color: var(--uilo-color-state-success);
  background: var(--uilo-color-state-success-bg);
  color: var(--uilo-color-state-success-fg);
}

.u-alert--warning {
  border-color: var(--uilo-color-state-warning);
  background: var(--uilo-color-state-warning-bg);
  color: var(--uilo-color-state-warning-fg);
}

.u-alert--danger {
  border-color: var(--uilo-color-state-danger);
  background: var(--uilo-color-state-danger-bg);
  color: var(--uilo-color-state-danger-fg);
}

.u-alert__content {
  flex: 1;
  min-width: 0;
}

.u-alert__title {
  margin: 0 0 var(--uilo-space-1);
  font-weight: var(--uilo-font-weight-semibold);
}

.u-alert__body:empty {
  display: none;
}

.u-alert__close {
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font-size: var(--uilo-font-size-16);
  line-height: var(--uilo-line-height-none);
  cursor: pointer;
  opacity: 0.7;
}

.u-alert__close:hover {
  opacity: 1;
}
</style>
