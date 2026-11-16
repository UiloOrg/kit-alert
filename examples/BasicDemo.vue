<script setup lang="ts">
import { UAlert } from '@uilo/kit-alert';
</script>

<template>
  <div class="example-column">
    <UAlert variant="info" title="提示">新版本将在后台下载。</UAlert>
    <UAlert variant="success" title="已保存">配置已同步到全部设备。</UAlert>
    <UAlert variant="warning" title="注意">该操作会短暂中断下载。</UAlert>
    <UAlert variant="danger" title="失败" closable close-label="关闭">校验未通过，请重试。</UAlert>
  </div>
</template>

<style scoped>
.example-column {
  display: grid;
  gap: var(--uilo-space-3);
}
</style>
