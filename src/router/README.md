# 路由系统使用指南

## 📋 概述

本项目采用**本地静态路由 + 动态路由**的混合模式：

- **本地静态路由**：应用启动时加载的基础路由（登录、首页、个人中心、设备信息等）
- **动态路由**：用户登录后从后端 API 获取的权限路由

## 🏗️ 架构设计

### 文件结构

```
src/router/
├── index.ts          # 主路由入口，创建 Vue Router 实例
├── routes.ts         # 本地静态路由配置 + 404 兜底路由
├── utils.ts          # 动态路由转换工具（菜单数据 → RouteRecordRaw）
├── guard.ts          # 路由守卫、动态路由加载、埋点追踪
└── README.md         # 本文档
```

### 工作流程

```
1. 应用启动
   ↓
2. 加载本地静态路由 (routes.ts)
   ↓
3. 用户访问页面
   ↓
4. 路由守卫检查登录状态 (guard.ts)
   ↓
5. 如果已登录且未加载动态路由
   ↓
6. 调用 API 获取菜单数据 (api/menu.ts)
   ↓
7. 转换为路由配置 (utils.ts 的 generateRoutes)
   ↓
8. 动态添加到路由器
   ↓
9. 继续导航到目标页面
```

## 📝 使用方法

### 1. 添加本地静态路由

在 `src/router/routes.ts` 中引入组件并添加到 `constantRoutes` 数组：

```typescript
import DeviceInfo from '@/views/DeviceInfo/index.vue'
;(DeviceInfo as any).name = 'DeviceInfo'

export const constantRoutes: RouteRecordRaw[] = [
  {
    path: '/device-info',
    name: 'DeviceInfo',
    component: DeviceInfo,
    meta: {
      title: '设备信息',
      hidden: true, // 不在菜单中显示
    },
  },
]
```

> **注意**：为组件手动设置 `name` 属性，供 `keep-alive` 的 `include` 匹配使用。

### 2. 配置动态路由 API

#### 后端返回格式

后端需要返回以下格式的菜单数据：

```json
[
  {
    "path": "/system",
    "name": "System",
    "component": "views/System/index",
    "title": "系统管理",
    "icon": "Setting",
    "children": [
      {
        "path": "/system/user",
        "name": "User",
        "component": "views/System/User/index",
        "title": "用户管理",
        "icon": "User"
      }
    ]
  }
]
```

#### 字段说明

| 字段       | 类型    | 必填 | 说明                       |
| ---------- | ------- | ---- | -------------------------- |
| path       | string  | ✅   | 路由路径，唯一标识         |
| name       | string  | ❌   | 路由名称，默认使用 path    |
| component  | string  | ❌   | 组件路径（相对于 `@/` 目录） |
| redirect   | string  | ❌   | 重定向路径                 |
| title      | string  | ✅   | 菜单标题                   |
| icon       | string  |      | Element Plus 图标名称      |
| hidden     | boolean | ❌   | 是否在菜单中隐藏           |
| permission | string  | ❌   | 权限标识                   |
| children   | array   | ❌   | 子菜单数组                 |
| meta       | object  | ❌   | 其他元数据                 |

### 3. 动态路由转换（utils.ts）

`generateRoutes(menuList)` 将后端菜单数据转换为 Vue Router 配置：

- 使用 `import.meta.glob('@/views/**/*.vue')` 预加载所有视图组件
- 叶子节点（无 children）自动通过 `loadComponent()` 懒加载对应 `.vue` 文件
- 父节点若未配置 `redirect`，自动重定向到第一个子路由
- 组件名从路径提取，用于 `keep-alive` 缓存匹配

### 4. 路由守卫（guard.ts）

`setupRouterGuard(router)` 注册以下守卫逻辑：

| 阶段 | 逻辑 |
|---|---|
| 进度条 | `features.enableProgressBar` 为 true 时，beforeEach 启动进度条，afterEach 结束 |
| 根路径 `/` | 已登录用户重定向到首页，未登录显示门户页 |
| 白名单 | `/login`、`/register`、`/404`、`/` 直接放行；已登录用户访问登录页自动跳首页 |
| 未登录 | 重定向到登录页，并携带 `redirect` 参数 |
| 动态路由 | 已登录但首次访问时，调用 `getMenuList()` 获取菜单 → 生成路由 → `router.addRoute()` → 重新导航 |
| 页面标题 | afterEach 中设置 `document.title` |
| TagView | 自动添加首页标签，记录当前访问路由 |
| 埋点 | 通过 `trackEnter()` 记录页面访问行为 |

### 5. 退出登录时清除动态路由

```typescript
import { useUserStore } from '@/store/user'
import { resetDynamicRoutes } from '@/router/guard'

const userStore = useUserStore()

userStore.logout()      // 清除 token、用户信息、标签页
resetDynamicRoutes()    // 清除动态路由标记和菜单 store
router.push('/login')
```

## 🔧 高级配置

### 权限控制

在路由守卫中可以添加权限检查：

```typescript
// 在 guard.ts 的 beforeEach 中添加
if (to.meta?.permission) {
  if (!userStore.hasPermission(to.meta.permission)) {
    next('/403')
    return
  }
}
```

### 角色控制

```typescript
if (to.meta?.roles) {
  const hasRole = to.meta.roles.some((role: string) => userStore.hasRole(role))
  if (!hasRole) {
    next('/403')
    return
  }
}
```

## 最佳实践

### 1. 本地路由 vs 动态路由

**本地路由应该包含：**

- ✅ 登录页 / 注册页 / 404 页面
- ✅ 门户页、个人中心、个人设置、设备信息
- ✅ 所有用户都能访问的基础页面

**动态路由应该包含：**

- ✅ 需要权限的业务页面
- ✅ 根据用户角色显示的不同菜单
- ✅ 后台管理系统的主要功能模块

### 2. 组件路径规范

建议使用统一的组件路径格式：

```
views/
├── Home/
│   └── index.vue
├── System/
│   ├── index.vue
│   ├── User/
│   │   └── index.vue
│   └── Role/
│       └── index.vue
└── DeviceInfo/
    └── index.vue
```

后端返回的 component 字段：

```json
{
  "component": "views/System/User/index"
}
```

### 3. 错误处理

确保处理好各种异常情况：

- API 请求失败 → 清除 token，跳转登录页
- 组件加载失败 → 控制台输出警告
- 路由配置错误 → 控制台输出警告

## 常见问题

### Q1: 动态路由没有生效？

**A**: 检查以下几点：

1. 确认用户已登录（token 存在）
2. 确认 API 返回了正确的菜单数据
3. 检查浏览器控制台是否有错误信息
4. 确认 `hasAddedDynamicRoutes` 标志是否正确

### Q2: 刷新页面后动态路由丢失？

**A**: 这是正常的。每次刷新页面都会重新执行路由守卫，重新加载动态路由。确保：

1. token 已持久化（Pinia persist 插件）
2. 路由守卫正确执行

### Q3: 如何调试动态路由？

**A**: 在 `guard.ts` 中添加日志：

```typescript
console.log('Menu data:', data)
console.log('Generated routes:', dynamicRoutes)
console.log('All routes:', router.getRoutes())
```

### Q4: 如何在开发阶段测试动态路由？

**A**: 可以模拟 API 返回：

```typescript
// 临时修改 getMenuList
export function getMenuList() {
  return Promise.resolve({
    data: [
      {
        path: '/test',
        title: '测试页面',
        component: 'views/Home/index',
      },
    ],
  })
}
```

## 📚 相关资源

- [Vue Router 官方文档](https://router.vuejs.org/zh/)
- [动态路由最佳实践](https://router.vuejs.org/zh/guide/advanced/dynamic-routing.html)
- [路由守卫文档](https://router.vuejs.org/zh/guide/advanced/navigation-guards.html)
