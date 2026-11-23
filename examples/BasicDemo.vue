<script setup lang="ts">
import { UAlert } from '@uilo/kit-alert';
</script>

<template>
  <div class="example-column">
    <section class="demo-item">
      <h3 class="demo-item__title">信息提示</h3>
      <UAlert variant="info" title="提示">新版本将在后台下载。</UAlert>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">成功提示</h3>
      <UAlert variant="success" title="已保存">配置已同步到全部设备。</UAlert>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">警告提示</h3>
      <UAlert variant="warning" title="注意">该操作会短暂中断下载。</UAlert>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">可关闭提示</h3>
      <UAlert variant="danger" title="失败" closable close-label="关闭"
        >校验未通过，请重试。</UAlert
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
