# 路由系统使用指南

## 📋 概述

本项目采用**本地静态路由 + 动态路由**的混合模式：

- **本地静态路由**：应用启动时加载的基础路由（登录、首页等）
- **动态路由**：用户登录后从后端 API 获取的权限路由

## 🏗️ 架构设计

### 文件结构

```
src/router/
├── index.ts          # 主路由入口，创建路由器实例
├── routes.ts         # 本地静态路由配置
├── utils.ts          # 路由转换工具函数
├── guard.ts          # 路由守卫和动态路由加载逻辑
└── README.md         # 本文档

src/api/
└── menu.ts           # 菜单/路由 API 接口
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
7. 转换为路由配置 (utils.ts)
   ↓
8. 动态添加到路由器
   ↓
9. 继续导航到目标页面
```

## 📝 使用方法

### 1. 添加本地静态路由

在 `src/router/routes.ts` 中添加：

```typescript
export const constantRoutes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: {
      title: '登录',
      hidden: true, // 不在菜单中显示
    },
  },
  // ... 其他路由
]
```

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
| component  | string  | ❌   | 组件路径（相对于 @/ 目录） |
| redirect   | string  | ❌   | 重定向路径                 |
| title      | string  | ✅   | 菜单标题                   |
| icon       | string  |      | Element Plus 图标名称      |
| hidden     | boolean | ❌   | 是否在菜单中隐藏           |
| permission | string  | ❌   | 权限标识                   |
| children   | array   | ❌   | 子菜单数组                 |
| meta       | object  | ❌   | 其他元数据                 |

### 3. 修改 API 接口

编辑 `src/api/menu.ts`，修改为实际的 API 地址：

```typescript
export function getMenuList() {
  return get({
    url: '/your-api-endpoint', // 修改为实际的 API 地址
    config: {
      apiName: 'mainApi',
    },
  })
}
```

### 4. 配置组件映射（可选）

如果需要精确控制组件加载，可以在 `src/router/utils.ts` 中配置组件映射：

```typescript
const componentMap: Record<string, any> = {
  Home: () => import('@/views/Home/index.vue'),
  User: () => import('@/views/System/User/index.vue'),
  // ... 其他组件
}
```

## 🔧 高级配置

### 退出登录时清除动态路由

在用户退出登录时，需要重置动态路由状态：

```typescript
import { useUserStore } from '@/store/user'
import { resetDynamicRoutes } from '@/router/guard'

const userStore = useUserStore()

// 退出登录
userStore.logout()
resetDynamicRoutes() // 清除动态路由标记
router.push('/login')
```

### 权限控制

在路由守卫中可以添加权限检查：

```typescript
// 在 guard.ts 的 beforeEach 中添加
if (to.meta?.permission) {
  if (!userStore.hasPermission(to.meta.permission)) {
    next('/403') // 无权限跳转 403 页面
    return
  }
}
```

### 角色控制

类似地，可以添加角色检查：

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

- ✅ 登录页
- ✅ 404 页面
- ✅ 公共页面（如关于我们、帮助中心）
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
└── Product/
    ├── index.vue
    └── Category/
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
- 组件加载失败 → 显示友好提示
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

## 总结

本路由系统提供了灵活的路由管理方案：

- ✅ **分离关注点** - 本地路由和动态路由独立管理
- ✅ **权限控制** - 支持基于菜单数据的权限路由
- ✅ **易于扩展** - 可以轻松添加新的路由和中间件
- ✅ **类型安全** - 完整的 TypeScript 类型支持
- ✅ **错误处理** - 完善的异常处理机制

立即开始使用吧！🚀
