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
