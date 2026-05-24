# ContextMenu 右键菜单组件

右键菜单封装组件，通过插槽包裹任意内容，在包裹区域内右击即可触发菜单。

---

## 组件路径

```
src/components/System/ContextMenu/index.vue
```

---

## 功能特性

- **插槽驱动**：通过默认插槽包裹任意内容，右击该内容区域触发菜单
- **菜单配置化**：通过 `items` 属性传入菜单项数组，支持图标、禁用、分割线
- **Teleport 渲染**：菜单挂载到 `body`，避免被父级 `overflow: hidden` 截断
- **智能边界检测**：自动检测视口边界，菜单超出屏幕时自动调整位置
- **点击外部关闭**：点击页面其他区域自动关闭菜单
- **主题适配**：自动跟随系统明暗色与主题色变量
- **过渡动画**：显示/隐藏带有缩放淡入淡出效果

---

## Props

| 属性名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| `items` | `ContextMenuItem[]` | 是 | 右键菜单项列表 |

### ContextMenuItem

```ts
export interface ContextMenuItem {
  /** 菜单项文本 */
  label: string
  /** 图标组件（Element Plus 图标名或组件对象） */
  icon?: string | unknown
  /** 是否禁用 */
  disabled?: boolean
  /** 是否在上方显示分割线 */
  divided?: boolean
  /** 点击回调函数 */
  handler?: () => void
}
```

---

## 插槽

| 插槽名 | 说明 |
|--------|------|
| `default` | 触发右键菜单的内容区域，右击该区域弹出菜单 |

---

## 使用示例

### 基础用法

```vue
<template>
  <ContextMenu :items="menuItems">
    <div class="box">在此区域右击</div>
  </ContextMenu>
</template>

<script setup lang="ts">
import ContextMenu from '@/components/System/ContextMenu/index.vue'
import type { ContextMenuItem } from '@/components/System/ContextMenu/index.vue'
import { Refresh, Close, Delete } from '@element-plus/icons-vue'

const menuItems: ContextMenuItem[] = [
  {
    label: '刷新页面',
    icon: Refresh,
    handler: () => location.reload(),
  },
  {
    label: '关闭',
    icon: Close,
    handler: () => console.log('关闭'),
  },
  {
    label: '删除',
    divided: true,
    icon: Delete,
    handler: () => console.log('删除'),
  },
  {
    label: '禁用项',
    disabled: true,
    handler: () => console.log('不会触发'),
  },
]
</script>
```

### 在列表项中使用

```vue
<template>
  <ul>
    <li v-for="item in list" :key="item.id">
      <ContextMenu :items="getItems(item)">
        <div class="list-item">{{ item.name }}</div>
      </ContextMenu>
    </li>
  </ul>
</template>

<script setup lang="ts">
import ContextMenu from '@/components/System/ContextMenu/index.vue'
import type { ContextMenuItem } from '@/components/System/ContextMenu/index.vue'

interface ListItem {
  id: number
  name: string
}

const list = ref<ListItem[]>([
  { id: 1, name: '选项一' },
  { id: 2, name: '选项二' },
])

function getItems(item: ListItem): ContextMenuItem[] {
  return [
    { label: '编辑', handler: () => handleEdit(item) },
    { label: '删除', divided: true, handler: () => handleDelete(item) },
  ]
}

function handleEdit(item: ListItem) {
  console.log('编辑', item.id)
}

function handleDelete(item: ListItem) {
  console.log('删除', item.id)
}
</script>
```

### 在 TagView 中的实际应用

组件已应用于 `src/components/System/TagView/index.vue`，为每个标签页提供右键菜单：

```vue
<ContextMenu
  v-for="tag in tagViewStore.visitedViews"
  :key="tag.path"
  :items="getMenuItems(tag)"
>
  <div class="tag-item" @click="handleClick(tag)">
    <span>{{ tag.title }}</span>
  </div>
</ContextMenu>
```

---

## 样式变量

组件使用以下 CSS 变量，跟随系统主题自动切换：

| 变量名 | 说明 |
|--------|------|
| `--panel-bg` | 菜单背景色 |
| `--border` | 菜单边框与分割线颜色 |
| `--shadow` | 菜单阴影颜色 |
| `--text` | 菜单文字颜色 |
| `--accent` | 主题强调色（悬停时文字色） |
| `--accent-bg` | 主题强调背景色（悬停时背景） |

---

## 注意事项

1. **图标使用**：`icon` 属性支持传入 Element Plus 图标组件对象（如 `Refresh`）或字符串（如 `'Refresh'`），推荐使用组件对象以获得更好的类型提示。
2. **禁用项**：`disabled: true` 的菜单项会显示为置灰状态，点击不会触发 `handler`。
3. **分割线**：`divided: true` 会在该菜单项上方显示一条分割线，常用于区分不同功能组。
4. **作用域**：菜单通过 `Teleport` 挂载到 `body`，不受父级组件的 `z-index` 或 `overflow` 限制。
