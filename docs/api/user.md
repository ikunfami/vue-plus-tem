# 用户模块 API

路径：`src/api/user/`

## 接口列表

### 登录

```typescript
function login(params: LoginParams): Promise<LoginResponse>
```

**请求参数**：`LoginParams`

| 字段 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `username` | string | ✅ | 用户名 |
| `password` | string | ✅ | 密码 |

**返回**：`LoginResponse`

| 字段 | 类型 | 说明 |
|---|---|---|
| `token` | string | 登录令牌 |
| `userInfo` | object | 用户信息（可选） |

```typescript
interface LoginResponse {
  token: string
  userInfo?: {
    id: string | number
    username: string
    nickname?: string
    avatar?: string
    email?: string
    phone?: string
  }
}
```

---

### 退出登录

```typescript
function logout(): Promise<void>
```

---

### 获取当前用户信息

```typescript
function getUserInfo(): Promise<UserInfo>
```

**返回**：`UserInfo`

```typescript
interface UserInfo {
  id: string | number
  username: string
  nickname?: string
  avatar?: string
  email?: string
  phone?: string
  roles?: string[]
  permissions?: string[]
}
```

---

### 刷新 Token

```typescript
function refreshToken(): Promise<{ token: string }>
```

---

### 修改密码

```typescript
function changePassword(data: { oldPassword: string; newPassword: string }): Promise<void>
```

**请求参数**：

| 字段 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `oldPassword` | string | ✅ | 当前密码 |
| `newPassword` | string | ✅ | 新密码 |

---

### 获取用户列表

```typescript
function getUserList(params?: {
  keyword?: string
  role?: string
  status?: string
  page?: number
  pageSize?: number
}): Promise<{ list: SystemUser[]; total: number }>
```

**查询参数**：

| 字段 | 类型 | 说明 |
|---|---|---|
| `keyword` | string | 用户名/昵称/邮箱关键字搜索 |
| `role` | string | 角色筛选 |
| `status` | string | 状态筛选：`active` / `inactive` |
| `page` | number | 当前页码 |
| `pageSize` | number | 每页条数 |

**返回**：分页数据

---

### 新增用户

```typescript
function createUser(data: Omit<SystemUser, 'id' | 'createTime'>): Promise<SystemUser>
```

---

### 更新用户

```typescript
function updateUser(
  id: number,
  data: Partial<Omit<SystemUser, 'id' | 'createTime'>>
): Promise<SystemUser>
```

---

### 删除用户

```typescript
function deleteUser(id: number): Promise<void>
```

---

## 类型定义

```typescript
interface LoginParams {
  username: string
  password: string
}

interface SystemUser {
  id: number
  username: string
  nickname: string
  email: string
  phone: string
  role: string
  status: 'active' | 'inactive'
  createTime: string
  avatar?: string
}
```

## 使用示例

```typescript
import { login, getUserInfo, getUserList } from '@/api'

// 登录
const { token, userInfo } = await login({ username: 'admin', password: '123456' })

// 获取用户信息
const info = await getUserInfo()

// 获取用户列表
const { list, total } = await getUserList({ keyword: 'admin', page: 1, pageSize: 10 })
```
