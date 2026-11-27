# UAlert Alert

English | [简体中文](https://github.com/UiloOrg/kit-alert/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Page-level semantic notice with a dismissible lifecycle.

- Category：Feedback
- Since：0.1.0
- Repository：[UiloOrg/kit-alert](https://github.com/UiloOrg/kit-alert)
- Documentation：[uilo.dev/components/alert](https://uilo.dev/components/alert)

## Install

```bash
pnpm add @uilo/kit-alert
```

## Usage

```ts
import { UAlert } from '@uilo/kit-alert';
```

## Examples

```vue
<script setup lang="ts">
import { UAlert } from '@uilo/kit-alert';
</script>

<template>
  <div class="example-column">
    <section class="demo-item">
      <h3 class="demo-item__title">Info alert</h3>
      <UAlert variant="info" title="Info">A new version will download in the background.</UAlert>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Success alert</h3>
      <UAlert variant="success" title="Saved">Settings are synced to all devices.</UAlert>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Heads up</h3>
      <UAlert variant="warning" title="Heads up">This briefly interrupts downloads.</UAlert>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Closable alert</h3>
      <UAlert variant="danger" title="Failed" closable close-label="Close"
        >Verification failed. Try again.</UAlert
      >
    </section>
  </div>
</template>

<style scoped>
.example-column {
  display: grid;
  gap: var(--uilo-space-3);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

## API

### Props

| Prop          | Type           | Default                           | Description                           |
| ------------- | -------------- | --------------------------------- | ------------------------------------- |
| `variant?`    | `AlertVariant` | `'info'`                          | Semantic type.                        |
| `title?`      | `string`       | `—`                               | Title.                                |
| `closable?`   | `boolean`      | `false`                           | Whether the alert can be dismissed.   |
| `closeLabel?` | `string`       | `Built-in "Close" (locale-aware)` | Accessible name for the close button. |

### Events

| Event   | Payload | Description                               |
| ------- | ------- | ----------------------------------------- |
| `close` | `[]`    | Emitted when the close button is clicked. |

### Slots

| Slot      | Payload | Description   |
| --------- | ------- | ------------- |
| `default` | —       | Body content. |
| `title`   | —       | Custom title. |

### Type definitions

#### `AlertVariant`

Alert variant.

```ts
'info' | 'success' | 'warning' | 'danger';
```
