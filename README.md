# UAlert 提示条

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

页面级语义提示，支持生命周期关闭。

- 分类：反馈
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-alert](https://github.com/UiloOrg/kit-alert)

## 安装

```bash
pnpm add @uilo/kit-alert
```

## 使用

```vue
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
```

## 示例

- `BasicDemo.vue`：基础用法

## API

### 属性

| 属性          | 类型           | 默认值                    | 说明                   |
| ------------- | -------------- | ------------------------- | ---------------------- |
| `variant?`    | `AlertVariant` | `'info'`                  | 语义类型。             |
| `title?`      | `string`       | `—`                       | 标题。                 |
| `closable?`   | `boolean`      | `false`                   | 是否可关闭。           |
| `closeLabel?` | `string`       | `内置“关闭”（随 locale）` | 关闭按钮的无障碍名称。 |

### 事件

| 事件    | 参数 | 说明           |
| ------- | ---- | -------------- |
| `close` | `[]` | 点击关闭按钮。 |

### 插槽

| 插槽      | 说明         |
| --------- | ------------ |
| `default` | 正文内容。   |
| `title`   | 自定义标题。 |
