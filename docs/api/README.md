# API 接口文档

本文档汇总了项目中所有前端调用的后端接口，按模块分类整理。

> 所有接口统一通过 `src/utils/http.ts` 的 `get` / `post` / `put` / `del` 方法调用，底层由 `src/utils/request.ts` 封装 Axios，自动处理 Token 注入、Loading 显示和错误提示。

---

## 模块目录

| 模块 | 文件 | 说明 |
|---|---|---|
| [用户模块](./user.md) | `src/api/user/` | 登录/登出/用户信息/用户管理 CRUD |
| [菜单模块](./menu.md) | `src/api/menu/` | 动态路由菜单/菜单管理 CRUD |
| [权限模块](./permission.md) | `src/api/permission/` | 权限树/权限管理 CRUD |
| [角色模块](./role.md) | `src/api/role/` | 角色管理 CRUD/内置权限选项 |
| [上传Key模块](./uploadKey.md) | `src/api/uploadKey/` | 上传Key管理/上传需求配置获取 |
| [埋点模块](./track.md) | `src/api/track/` | 埋点数据批量上报 |

---

## 通用规范

### 标准响应格式

后端返回的统一响应结构：

```typescript
interface ApiResponse<T> {
  code: number      // 业务状态码，0 表示成功
  message: string   // 提示信息
  data: T           // 业务数据
}
```

### 分页响应格式

```typescript
interface PaginatedResponse<T> {
  list: T[]     // 数据列表
  total: number // 总条数
}
```

### 统一导出

所有模块通过 `src/api/index.ts` 统一导出：

```typescript
import { login, getUserInfo, getMenuList, getRoleList } from '@/api'
```
