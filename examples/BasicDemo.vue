<script setup lang="ts">
import { UAlert } from '@uilo/kit-alert';
</script>

<template>
  <div class="example-column">
    <section class="demo-item">
      <h3 class="demo-item__title">信息提示</h3>
      <UAlert variant="info" title="提示" description="下载完成后会提示重启。" show-icon>
        新版本将在后台下载。
      </UAlert>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">成功提示</h3>
      <UAlert variant="success" title="已保存" show-icon>配置已同步到全部设备。</UAlert>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">警告提示</h3>
      <UAlert variant="warning" title="注意" show-icon>该操作会短暂中断下载。</UAlert>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">可关闭提示</h3>
      <UAlert
        variant="danger"
        title="失败"
        show-icon
        closable
        close-text="知道了"
        close-label="关闭"
      >
        校验未通过，请重试。
        <template #action>
          <button type="button" class="demo-action">撤销</button>
        </template>
      </UAlert>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">通栏实色</h3>
      <UAlert variant="warning" title="维护通知" banner filled show-icon>
        服务将在 23:00 进行维护。
      </UAlert>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">居中提示</h3>
      <UAlert variant="success" title="部署完成" center show-icon role="status">
        所有实例已恢复。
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
