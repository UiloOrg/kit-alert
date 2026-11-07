# UAlert Alert

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Page-level semantic notice with a dismissible lifecycle.

- Category：Feedback
- Since：0.1.0
- Docs：[alert](../../../docs/en/components/alert.md)

## Install

```bash
pnpm add @uilo/kit-alert
```

Import styles：

```ts
import '@uilo/kit-alert/style.css';
```

## Usage

```vue
<script setup lang="ts">
import { UAlert } from '@uilo/kit-alert';
</script>

<template>
  <div class="example-column">
    <UAlert variant="info" title="Info">A new version will download in the background.</UAlert>
    <UAlert variant="success" title="Saved">Settings are synced to all devices.</UAlert>
    <UAlert variant="warning" title="Heads up">This briefly interrupts downloads.</UAlert>
    <UAlert variant="danger" title="Failed" closable close-label="Close"
      >Verification failed. Try again.</UAlert
    >
  </div>
</template>

<style scoped>
.example-column {
  display: grid;
  gap: var(--uilo-space-3);
}
</style>
```

## API

### Props

| Prop          | Type           | Default  | Description                           |
| ------------- | -------------- | -------- | ------------------------------------- |
| `variant?`    | `AlertVariant` | `'info'` | Semantic type.                        |
| `title?`      | `string`       | `—`      | Title.                                |
| `closable?`   | `boolean`      | `false`  | Whether the alert can be dismissed.   |
| `closeLabel?` | `string`       | `—`      | Accessible name for the close button. |

### Events

| Event   | Payload | Description                               |
| ------- | ------- | ----------------------------------------- |
| `close` | `[]`    | Emitted when the close button is clicked. |

### Slots

| Slot      | Description   |
| --------- | ------------- |
| `default` | Body content. |
| `title`   | Custom title. |

## Examples

- `BasicDemo.en-US.vue`: Basic usage
