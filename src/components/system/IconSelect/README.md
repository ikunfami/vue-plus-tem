# IconSelect 图标选择器

基于 `el-select` 封装的 Element Plus 图标选择组件，自动加载 `@element-plus/icons-vue` 中的所有图标。

## 功能特性

- 下拉展示所有 Element Plus 图标，带图标预览
- 支持输入搜索（filterable）
- 支持清除已选（clearable）
- 选中后在输入框前缀显示图标

## 使用方式

由于组件放在 `src/components/system/` 下，会被 `unplugin-vue-components` 自动注册，**无需手动 import**。

```vue
<template>
  <IconSelect v-model="currentIcon" />
</template>

<script setup lang="ts">
const currentIcon = ref('Plus')
</script>
```

## Props / 绑定

| 属性    | 类型     | 默认值 | 说明                                       |
| ------- | -------- | ------ | ------------------------------------------ |
| v-model | `string` | `''`   | 选中的图标名称（如 `'Plus'`、`'Setting'`） |

## 示例

```vue
<template>
  <el-form-item label="图标">
    <IconSelect v-model="form.icon" />
  </el-form-item>

  <p>当前选中：{{ form.icon }}</p>
  <el-icon><component :is="form.icon" /></el-icon>
</template>

<script setup lang="ts">
const form = reactive({
  icon: 'Search',
})
</script>
```

## 注意事项

- 图标名称必须与 `@element-plus/icons-vue` 导出的名称完全一致（区分大小写）
- 若需要在 `<script>` 中动态引用图标，请使用 `import { Plus } from '@element-plus/icons-vue'`
