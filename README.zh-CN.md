# UAlert 提示条

[English](https://github.com/UiloOrg/kit-alert/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

页面级语义提示，支持生命周期关闭。

- 分类：反馈
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-alert](https://github.com/UiloOrg/kit-alert)
- 文档：[uilo.dev/zh-CN/components/alert](https://uilo.dev/zh-CN/components/alert)

## 安装

```bash
pnpm add @uilo/kit-alert
```

## 使用

```ts
import { UAlert } from '@uilo/kit-alert';
```

## 示例

```vue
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
```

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

| 插槽      | 参数 | 说明         |
| --------- | ---- | ------------ |
| `default` | —    | 正文内容。   |
| `title`   | —    | 自定义标题。 |

### 类型定义

#### `AlertVariant`

提示类型。

```ts
'info' | 'success' | 'warning' | 'danger';
```
