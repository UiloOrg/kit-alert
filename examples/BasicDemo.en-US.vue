<script setup lang="ts">
import { UAlert } from '@uilo/kit-alert';
</script>

<template>
  <div class="example-column">
    <section class="demo-item">
      <h3 class="demo-item__title">Info alert</h3>
      <UAlert
        variant="info"
        title="Info"
        description="You will be prompted to restart after the download completes."
        show-icon
      >
        A new version will download in the background.
      </UAlert>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Success alert</h3>
      <UAlert variant="success" title="Saved" show-icon>Settings are synced to all devices.</UAlert>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Heads up</h3>
      <UAlert variant="warning" title="Heads up" show-icon
        >This briefly interrupts downloads.</UAlert
      >
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Closable alert</h3>
      <UAlert
        variant="danger"
        title="Failed"
        show-icon
        closable
        close-text="Got it"
        close-label="Close"
      >
        Verification failed. Try again.
        <template #action>
          <button type="button" class="demo-action">Undo</button>
        </template>
      </UAlert>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Filled banner</h3>
      <UAlert variant="warning" title="Maintenance" banner filled show-icon>
        The service will be maintained at 23:00.
      </UAlert>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Centered status</h3>
      <UAlert variant="success" title="Deployment complete" center show-icon role="status">
        All instances are back online.
      </UAlert>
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

.demo-action {
  padding: var(--uilo-space-1) var(--uilo-space-2);
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-12);
  background: transparent;
  border: 1px solid currentcolor;
  border-radius: var(--uilo-radius-sm);
  cursor: pointer;
}
</style>
