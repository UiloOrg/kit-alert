# UAlert Alert

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Page-level semantic notice with a dismissible lifecycle.

- Category：Feedback
- Since：0.1.0
- Repository：[UiloOrg/kit-alert](https://github.com/UiloOrg/kit-alert)

## Install

```bash
pnpm add @uilo/kit-alert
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

## Examples

- `BasicDemo.en-US.vue`: Basic usage

## API

### Props

| Prop          | Type           | Default                   | Description                           |
| ------------- | -------------- | ------------------------- | ------------------------------------- |
| `variant?`    | `AlertVariant` | `'info'`                  | Semantic type.                        |
| `title?`      | `string`       | `—`                       | Title.                                |
| `closable?`   | `boolean`      | `false`                   | Whether the alert can be dismissed.   |
| `closeLabel?` | `string`       | `内置“关闭”（随 locale）` | Accessible name for the close button. |

### Events

| Event   | Payload | Description                               |
| ------- | ------- | ----------------------------------------- |
| `close` | `[]`    | Emitted when the close button is clicked. |

### Slots

| Slot      | Description   |
| --------- | ------------- |
| `default` | Body content. |
| `title`   | Custom title. |
