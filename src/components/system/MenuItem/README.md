# MenuItem 递归菜单项

用于 `el-menu` 的递归菜单项组件，自动根据数据判断渲染为 `el-menu-item`（叶子节点）或 `el-sub-menu`（父级节点），支持无限层级嵌套。

## 功能特性

- 自动识别有无子菜单，渲染对应 Element Plus 菜单组件
- 支持递归渲染，理论上可扩展任意多级菜单
- 自动将 `icon` 字段映射为 Element Plus 图标
- 与 `el-menu` 的 `:default-active`、`@select` 等机制完全兼容

## 数据结构

```ts
interface MenuItemData {
  path: string // 菜单路由路径（作为 el-menu 的 index）
  title: string // 菜单显示标题
  icon?: string // 图标名称，对应 @element-plus/icons-vue 中的导出名称
  children?: MenuItemData[] // 子菜单数组
}
```

## 使用方式

由于组件放在 `src/components/system/` 下，会被 `unplugin-vue-components` 自动注册，**无需手动 import**。

```vue
<template>
  <el-menu mode="vertical" @select="handleSelect">
    <MenuItem v-for="item in menuList" :key="item.path" :item="item" />
  </el-menu>
</template>

<script setup lang="ts">
const menuList = [
  {
    path: '/dashboard',
    title: '仪表盘',
    icon: 'Odometer',
    children: [
      { path: '/dashboard/analysis', title: '分析页', icon: 'TrendCharts' },
      { path: '/dashboard/workplace', title: '工作台', icon: 'Monitor' },
    ],
  },
  {
    path: '/system',
    title: '系统管理',
    icon: 'Setting',
    children: [
      { path: '/system/user', title: '用户管理', icon: 'User' },
      { path: '/system/role', title: '角色管理', icon: 'UserFilled' },
    ],
  },
]

const handleSelect = (path: string) => {
  console.log('选中菜单:', path)
}
</script>
```

## Props

| 属性 | 类型           | 必填 | 说明                 |
| ---- | -------------- | ---- | -------------------- |
| item | `MenuItemData` | 是   | 单个菜单项的数据对象 |

## 三级 / 四级菜单示例

```ts
const menuList = [
  {
    path: '/system',
    title: '系统管理',
    icon: 'Setting',
    children: [
      {
        path: '/system/log',
        title: '日志管理',
        icon: 'DocumentCopy',
        children: [
          { path: '/system/log/operation', title: '操作日志', icon: 'DocumentChecked' },
          { path: '/system/log/login', title: '登录日志', icon: 'Document' },
        ],
      },
    ],
  },
]
```

## 注意事项

- `path` 会作为 `el-menu-item` / `el-sub-menu` 的 `index` 属性，需保证唯一性
- `icon` 必须与 `@element-plus/icons-vue` 导出的名称完全一致（区分大小写）
- 父级菜单（有 `children`）会自动渲染为 `el-sub-menu`，本身不可点击跳转
