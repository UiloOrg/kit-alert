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
