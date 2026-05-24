# 角色模块 API

路径：`src/api/role/`

## 接口列表

### 获取角色列表

```typescript
function getRoleList(params?: {
  keyword?: string
  status?: string
}): Promise<{ list: RoleItem[]; total: number }>
```

**查询参数**：

| 字段 | 类型 | 说明 |
|---|---|---|
| `keyword` | string | 角色名称/编码关键字搜索 |
| `status` | string | 状态筛选：`active` / `inactive` |

**返回**：分页角色列表。

---

### 新增角色

```typescript
function createRole(data: Omit<RoleItem, 'id' | 'createTime'>): Promise<RoleItem>
```

---

### 更新角色

```typescript
function updateRole(
  id: number,
  data: Partial<Omit<RoleItem, 'id' | 'createTime'>>
): Promise<RoleItem>
```

---

### 删除角色

```typescript
function deleteRole(id: number): Promise<void>
```

---

## 类型定义

```typescript
interface RoleItem {
  id: number
  name: string           // 角色名称
  code: string           // 角色编码（唯一标识）
  description: string    // 角色描述
  permissions: string[]  // 关联的权限编码列表
  status: 'active' | 'inactive'
  createTime: string
}
```

---

## 内置权限选项

`src/api/role/index.ts` 中导出了 `permissionOptions` 常量数组，供角色表单中的权限选择器使用：

| 显示名称 | 权限编码 |
|---|---|
| 用户管理 | `user:manage` |
| 用户查看 | `user:view` |
| 用户新增 | `user:create` |
| 用户编辑 | `user:edit` |
| 用户删除 | `user:delete` |
| 菜单管理 | `menu:manage` |
| 菜单查看 | `menu:view` |
| 菜单新增 | `menu:create` |
| 菜单编辑 | `menu:edit` |
| 菜单删除 | `menu:delete` |
| 组件测试 | `component:manage` |
| 组件查看 | `component:view` |
| 组件操作 | `component:operate` |
| 权限管理 | `permission:manage` |
| 权限查看 | `permission:view` |
| 权限新增 | `permission:create` |
| 权限编辑 | `permission:edit` |
| 权限删除 | `permission:delete` |

---

## 使用示例

```typescript
import { getRoleList, createRole, updateRole, permissionOptions } from '@/api'

// 获取角色列表
const { list, total } = await getRoleList({ keyword: 'admin' })

// 新增角色
const role = await createRole({
  name: '运营管理员',
  code: 'operator',
  description: '负责日常运营管理',
  permissions: ['user:view', 'user:edit'],
  status: 'active',
})

// 更新角色权限
await updateRole(role.id, {
  permissions: ['user:manage', 'menu:view'],
})
```
