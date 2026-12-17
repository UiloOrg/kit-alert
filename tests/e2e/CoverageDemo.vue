<script setup lang="ts">
import { ref } from 'vue';

import { UAlert } from '@uilo/kit-alert';

const visible = ref(true);
const closeCount = ref(0);

const handleClose = (): void => {
  closeCount.value += 1;
  visible.value = false;
};
</script>

<template>
  <section id="coverage-alert">
    <UAlert
      v-if="visible"
      id="coverage-alert-item"
      variant="warning"
      title="可关闭提示"
      closable
      @close="handleClose"
    >
      关闭后隐藏
    </UAlert>
    <p id="coverage-alert-count">关闭次数：{{ closeCount }}</p>
  </section>
</template>
