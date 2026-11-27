<script lang="ts">
/** 提示类型。
 * @en Alert variant. */
export type AlertVariant = 'info' | 'success' | 'warning' | 'danger';

/** 提示条属性。
 * @en Alert props. */
export interface Props {
  /**
   * 语义类型。
   * @default 'info'
   * @en Visual variant.
   */
  variant?: AlertVariant;
  /** 标题。
   * @en Title. */
  title?: string;
  /**
   * 是否可关闭。
   * @default false
   * @en Whether the alert can be dismissed.
   */
  closable?: boolean;
  /** 关闭按钮的无障碍名称。
   * @default 内置“关闭”（随 locale）
   * @defaultEn Built-in "Close" (locale-aware)
   * @en Accessible name for the close button; defaults to the current locale label. */
  closeLabel?: string;
}

/** 提示条事件。
 * @en Alert events. */
export interface Emits {
  /** 点击关闭按钮。
   * @en Emitted when the close button is clicked. */
  close: [];
}

/** 提示条插槽。
 * @en Alert slots. */
export interface Slots {
  /** 正文内容。
   * @en Body content. */
  default: () => unknown;
  /** 自定义标题。
   * @en Custom title. */
  title: () => unknown;
}
</script>

<script setup lang="ts">
import { useUiloLocale } from '@uilo/kit-config';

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
  box-sizing: border-box;
  width: 100%;
  gap: var(--uilo-space-2);
  padding: var(--uilo-space-3) var(--uilo-space-4);
  border: 1px solid var(--uilo-color-border-subtle);
  border-left: 2px solid var(--uilo-color-state-info);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-13);
  line-height: var(--uilo-line-height-body);
}

.u-alert--success {
  border-left-color: var(--uilo-color-state-success);
}

.u-alert--warning {
  border-left-color: var(--uilo-color-state-warning);
}

.u-alert--danger {
  border-left-color: var(--uilo-color-state-danger);
}

.u-alert__content {
  flex: 1;
  min-width: 0;
}

.u-alert__title {
  margin: 0 0 var(--uilo-space-1);
  font-weight: var(--uilo-font-weight-medium);
}

.u-alert__body {
  color: var(--uilo-color-text-secondary);
}

.u-alert__body:empty {
  display: none;
}

.u-alert__close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--uilo-space-6);
  height: var(--uilo-space-6);
  padding: 0;
  border: 0;
  border-radius: var(--uilo-radius-sm);
  background: transparent;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-16);
  line-height: var(--uilo-line-height-none);
  cursor: pointer;
}

.u-alert__close:hover {
  color: var(--uilo-color-text-primary);
  background: var(--uilo-color-bg-subtle);
}

.u-alert__close:focus-visible {
  outline: 2px solid var(--uilo-color-action-primary);
  outline-offset: 2px;
}
</style>
