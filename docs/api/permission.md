# 权限模块 API

路径：`src/api/permission/`

## 接口列表

### 获取权限树

```typescript
function getPermissionTree(): Promise<PermissionItem[]>
```

**返回**：树形结构的权限列表。

---

### 获取权限列表（平铺）

```typescript
function getPermissionList(params?: {
  keyword?: string
  type?: string
  status?: string
}): Promise<{ list: PermissionItem[]; total: number }>
```

**查询参数**：

| 字段 | 类型 | 说明 |
|---|---|---|
| `keyword` | string | 权限名称/编码关键字搜索 |
| `type` | string | 权限类型筛选 |
| `status` | string | 状态筛选：`active` / `inactive` |

**返回**：分页平铺权限列表。

---

### 获取权限父级选项

```typescript
function getPermissionParentOptions(): Promise<{ id: number; name: string }[]>
```

返回目录和菜单类型的权限项，用于权限表单中的父级选择器。

---

### 新增权限

```typescript
function createPermission(data: Omit<PermissionItem, 'id' | 'createTime'>): Promise<PermissionItem>
```

---

### 更新权限

```typescript
function updatePermission(
  id: number,
  data: Partial<Omit<PermissionItem, 'id' | 'createTime'>>
): Promise<PermissionItem>
```

---

### 删除权限

```typescript
function deletePermission(id: number): Promise<void>
```

---

## 类型定义

```typescript
type PermissionType = 'catalog' | 'menu' | 'button' | 'api'

interface PermissionItem {
  id: number
  name: string          // 权限名称
  code: string          // 权限编码（唯一标识）
  type: PermissionType  // 权限类型
  parentId: number | null
  sort: number
  description: string
  status: 'active' | 'inactive'
  createTime: string
  children?: PermissionItem[]
}
```

---

## 使用示例

```typescript
import { getPermissionTree, getPermissionList, createPermission } from '@/api'

// 获取权限树
const tree = await getPermissionTree()

// 获取权限列表（分页）
const { list, total } = await getPermissionList({ keyword: 'user', type: 'menu' })

// 新增权限
const permission = await createPermission({
  name: '用户管理',
  code: 'user:manage',
  type: 'menu',
  parentId: null,
  sort: 1,
  description: '管理用户信息',
  status: 'active',
})
```
