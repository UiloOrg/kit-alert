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
  /** 补充描述，显示在标题下方。
   * @en Supplementary description below the title. */
  description?: string;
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
  /** 是否展示类型图标。
   * @default false
   * @en Whether to show the type icon. */
  showIcon?: boolean;
  /** 是否居中内容。
   * @default false
   * @en Whether to center the content. */
  center?: boolean;
  /** 是否为通栏横幅。
   * @default false
   * @en Whether to render as a full-width banner. */
  banner?: boolean;
  /** 是否使用实色背景。
   * @default false
   * @en Whether to use a filled background. */
  filled?: boolean;
  /** 关闭按钮文本；设置后替代默认 ×。
   * @en Close button text; replaces the default ×. */
  closeText?: string;
  /** 语义角色；紧急提示用 alert，普通提示用 status。
   * @default 'alert'
   * @en Semantic role; use alert for urgent messages and status for routine ones. */
  role?: 'alert' | 'status';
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
  /** 自定义描述。
   * @en Custom description. */
  description: () => unknown;
  /** 自定义类型图标。
   * @en Custom type icon. */
  icon: () => unknown;
  /** 自定义关闭图标。
   * @en Custom close icon. */
  'close-icon': () => unknown;
  /** 右侧操作区。
   * @en Action area on the right. */
  action: () => unknown;
}
</script>

<script setup lang="ts">
import { useComponentEvents, useComponentProps, useUiloLocale } from '@uilo/kit-config';
import { computed } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  variant: 'info',
  title: '',
  description: '',
  closable: false,
  closeLabel: '',
  showIcon: false,
  center: false,
  banner: false,
  filled: false,
  closeText: '',
  role: 'alert',
});
const emit = defineEmits<Emits>();

const props = useComponentProps('UAlert', rawProps);

const eventDefaults = useComponentEvents('UAlert');
const { locale } = useUiloLocale();
defineSlots<Slots>();

const handleClose = (): void => {
  eventDefaults.value?.close?.();
  emit('close');
};

const glyph = computed(
  () =>
    ({
      info: 'i',
      success: '✓',
      warning: '!',
      danger: '×',
    })[props.variant],
);
</script>

<template>
  <div
    class="u-alert"
    :class="[
      `u-alert--${variant}`,
      {
        'u-alert--center': center,
        'u-alert--banner': banner,
        'u-alert--filled': filled,
      },
    ]"
    :role="role"
  >
    <span v-if="showIcon || $slots.icon" class="u-alert__icon" aria-hidden="true">
      <slot name="icon">{{ glyph }}</slot>
    </span>
    <div class="u-alert__content">
      <p v-if="title || $slots.title" class="u-alert__title">
        <slot name="title">{{ title }}</slot>
      </p>
      <p v-if="description || $slots.description" class="u-alert__description">
        <slot name="description">{{ description }}</slot>
      </p>
      <div class="u-alert__body"><slot /></div>
    </div>
    <div v-if="$slots.action" class="u-alert__action"><slot name="action" /></div>
    <button
      v-if="closable"
      type="button"
      class="u-alert__close"
      :class="{ 'u-alert__close--text': closeText }"
      :aria-label="closeLabel || locale.common.close"
      @click="handleClose"
    >
      <slot name="close-icon">{{ closeText || '×' }}</slot>
    </button>
  </div>
</template>

<style scoped>
.u-alert {
  --u-alert-accent: var(--uilo-color-state-info);

  display: flex;
  align-items: flex-start;
  box-sizing: border-box;
  width: 100%;
  gap: var(--uilo-space-2);
  padding: var(--uilo-space-3) var(--uilo-space-4);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-subtle);
  border-left: var(--uilo-border-width-strong) solid var(--u-alert-accent);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-13);
  line-height: var(--uilo-line-height-body);
}

.u-alert--success {
  --u-alert-accent: var(--uilo-color-state-success);
}

.u-alert--warning {
  --u-alert-accent: var(--uilo-color-state-warning);
}

.u-alert--danger {
  --u-alert-accent: var(--uilo-color-state-danger);
}

.u-alert--center {
  align-items: center;
  text-align: center;
}

.u-alert--center .u-alert__content {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.u-alert--banner {
  padding-inline: calc(var(--uilo-space-4) + var(--uilo-space-1));
  border-inline: 0;
  border-radius: 0;
}

.u-alert--filled {
  border-color: transparent;
  background: var(--u-alert-accent);
  color: var(--uilo-color-action-primary-fg);
}

.u-alert--filled .u-alert__description,
.u-alert--filled .u-alert__body,
.u-alert--filled .u-alert__close {
  color: inherit;
}

.u-alert__icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: var(--uilo-size-18);
  height: var(--uilo-size-18);
  border-radius: var(--uilo-radius-full);
  color: var(--u-alert-accent);
  font-size: var(--uilo-font-size-12);
  font-weight: var(--uilo-font-weight-semibold);
  line-height: var(--uilo-line-height-none);
}

.u-alert--filled .u-alert__icon {
  color: inherit;
}

.u-alert__content {
  flex: 1;
  min-width: 0;
}

.u-alert__title {
  margin: 0 0 var(--uilo-space-1);
  font-weight: var(--uilo-font-weight-medium);
}

.u-alert__description {
  margin: 0 0 var(--uilo-space-1);
  color: var(--uilo-color-text-secondary);
}

.u-alert__body {
  color: var(--uilo-color-text-secondary);
}

.u-alert__body:empty {
  display: none;
}

.u-alert__action {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: var(--uilo-space-2);
}

.u-alert__close {
  display: inline-flex;
  flex: none;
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

.u-alert__close--text {
  width: auto;
  height: auto;
  padding: var(--uilo-space-1) var(--uilo-space-2);
  font-size: var(--uilo-font-size-12);
}

@media (hover: hover) and (pointer: fine) {
  .u-alert__close:hover {
    color: var(--uilo-color-text-primary);
    background: var(--uilo-color-bg-subtle);
  }
}

@media (pointer: coarse), (width <= 640px) {
  .u-alert__close:not(.u-alert__close--text) {
    width: var(--uilo-control-height-touch-min);
    height: var(--uilo-control-height-touch-min);
  }
}
</style>
