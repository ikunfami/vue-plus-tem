# 菜单模块 API

路径：`src/api/menu/`

## 接口列表

### 获取动态路由菜单

```typescript
function getMenuList(): Promise<{ data: MenuItem[] }>
```

用于路由守卫在用户登录后获取权限菜单数据，进而生成动态路由。

**返回**：菜单树数据

```typescript
interface MenuItem {
  path: string
  component?: string
  name?: string
  redirect?: string
  title: string
  icon?: string
  hidden?: boolean
  permission?: string
  children?: MenuItem[]
  meta?: Record<string, any>
}
```

---

### 获取菜单树（菜单管理页面）

```typescript
function getMenuTree(params?: { title?: string; status?: string }): Promise<SysMenu[]>
```

**查询参数**：

| 字段 | 类型 | 说明 |
|---|---|---|
| `title` | string | 菜单标题关键字搜索 |
| `status` | string | 状态筛选：`active` / `inactive` |

**返回**：`SysMenu[]`

---

### 新增菜单

```typescript
function createMenu(data: Omit<SysMenu, 'id' | 'createTime' | 'children'>): Promise<SysMenu>
```

---

### 更新菜单

```typescript
function updateMenu(
  id: number,
  data: Partial<Omit<SysMenu, 'id' | 'createTime' | 'children'>>
): Promise<SysMenu>
```

---

### 删除菜单

```typescript
function deleteMenu(id: number): Promise<void>
```

> ⚠️ 级联删除子菜单。

---

## 类型定义

### MenuItem — 路由菜单项

```typescript
interface MenuItem {
  path: string           // 路由路径
  component?: string     // 组件路径（用于动态导入）
  name?: string          // 路由名称
  redirect?: string      // 重定向路径
  title: string          // 菜单标题
  icon?: string          // Element Plus 图标名称
  hidden?: boolean       // 是否在菜单中隐藏
  permission?: string    // 权限标识
  children?: MenuItem[]  // 子菜单
  meta?: Record<string, any> // 其他元数据
}
```

### SysMenu — 系统菜单管理项

```typescript
interface SysMenu {
  id: number
  parentId: number | null
  title: string
  name: string
  path: string
  component?: string
  icon?: string
  sort: number
  status: 'active' | 'inactive'
  hidden: boolean
  keepAlive?: boolean
  permission?: string
  redirect?: string
  menuType: 'directory' | 'menu' | 'button'
  createTime: string
  children?: SysMenu[]
}
```

---

## 使用示例

```typescript
import { getMenuList, getMenuTree, createMenu, deleteMenu } from '@/api'

// 获取动态路由菜单（路由守卫中使用）
const { data } = await getMenuList()

// 获取菜单树（菜单管理页面）
const menuTree = await getMenuTree({ title: '系统', status: 'active' })

// 新增菜单
const newMenu = await createMenu({
  parentId: 1,
  title: '新菜单',
  name: 'NewMenu',
  path: '/new-menu',
  sort: 1,
  status: 'active',
  hidden: false,
  menuType: 'menu',
})

// 删除菜单
await deleteMenu(5)
```
