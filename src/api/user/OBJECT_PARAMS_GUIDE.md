# 对象参数 API 调用指南

## 🎯 核心特性

**所有请求方法统一使用对象参数，包含 url、data、config 三个属性**

## ✨ 标准用法

```typescript
import { get, post, put, del } from '@/utils/http'

// GET 请求
get({
  url: '/users/list',
  config: { apiName: 'user' },
})

// POST 请求
post({
  url: '/users/create',
  data: userData,
  config: { apiName: 'user' },
})

// PUT 请求
put({
  url: '/users/update/1',
  data: userData,
  config: { apiName: 'user' },
})

// DELETE 请求
del({
  url: '/users/delete/1',
  config: { apiName: 'user' },
})
```

## 📖 详细用法

### GET 请求

```typescript
import { get } from '@/utils/http'

// 基本用法
const users = await get({
  url: '/users/list',
})

// 带查询参数
const users = await get({
  url: '/users/list',
  config: {
    params: { page: 1, size: 10 },
    apiName: 'user',
  },
})

// 跨服务调用
const orders = await get({
  url: '/orders/list',
  config: { apiName: 'order' },
})
```

### POST 请求

```typescript
import { post } from '@/utils/http'

// 基本用法
const result = await post({
  url: '/users/create',
  data: { name: 'John', email: 'john@example.com' },
})

// 指定 API 服务
const result = await post({
  url: '/auth/login',
  data: { username: 'admin', password: '123456' },
  config: { apiName: 'user' },
})

// 文件上传
const formData = new FormData()
formData.append('file', file)

const result = await post({
  url: '/upload',
  data: formData,
  config: {
    apiName: 'file',
    headers: { 'Content-Type': 'multipart/form-data' },
  },
})
```

### PUT 请求

```typescript
import { put } from '@/utils/http'

// 更新用户
await put({
  url: '/users/update/1',
  data: { name: 'New Name' },
  config: { apiName: 'user' },
})

// 批量更新
await put({
  url: '/users/batch-update',
  data: {
    userIds: ['1', '2', '3'],
    status: 'active',
  },
  config: { apiName: 'user' },
})
```

### DELETE 请求

```typescript
import { del } from '@/utils/http'

// 删除单个
await del({
  url: '/users/delete/1',
  config: { apiName: 'user' },
})

// 带参数的删除
await del({
  url: '/users/delete/1',
  config: {
    apiName: 'user',
    params: { reason: 'inactive' },
  },
})
```

## 🔧 在 API 模块中使用

```typescript
// src/api/user/index.ts
import { post, get } from '@/utils/http'

export function login(params: LoginParams) {
  return post<LoginResponse>({
    url: '/auth/login',
    data: params,
    config: { apiName: 'user' },
  })
}

export function getUserInfo() {
  return get<UserInfo>({
    url: '/auth/info',
    config: { apiName: 'user' },
  })
}

export function logout() {
  return post<void>({
    url: '/auth/logout',
    config: { apiName: 'user' },
  })
}
```

使用时无需关心 apiName：

```typescript
import { login } from '@/api/user'

// 直接调用，apiName 已在 API 模块内部设置
const result = await login({ username: 'admin', password: '123456' })
```

## 💡 优势

- ✅ **结构清晰** - 参数命名明确，一目了然
- ✅ **易于维护** - 不需要记住参数顺序
- ✅ **TypeScript 友好** - 完整的智能提示
- ✅ **统一规范** - 所有项目成员使用相同的方式

## 📊 参数说明

### RequestOptions 对象结构

```typescript
interface RequestOptions {
  /** 请求 URL（必填） */
  url: string

  /** 请求数据（POST/PUT 时使用） */
  data?: unknown

  /** Axios 配置（可选） */
  config?: {
    apiName?: string // API 服务名称
    params?: object // GET 请求参数
    headers?: object // 请求头
    timeout?: number // 超时时间
    // ... 其他 Axios 配置
  }
}
```

## 🎯 实际场景示例

### 1. 登录流程

```typescript
import { login, getUserInfo } from '@/api/user'

async function handleLogin() {
  try {
    // 登录
    const result = await login({
      username: 'admin',
      password: '123456',
    })

    localStorage.setItem('token', result.token)

    // 获取用户信息
    const userInfo = await getUserInfo()
    console.log('用户信息:', userInfo)
  } catch (error) {
    console.error('登录失败:', error)
  }
}
```

### 2. 列表查询

```typescript
import { get } from '@/utils/http'

async function loadUserList(page: number, size: number) {
  const result = await get({
    url: '/users/list',
    config: {
      apiName: 'user',
      params: { page, size },
    },
  })

  return result
}
```

### 3. 表单提交

```typescript
import { post } from '@/utils/http'

async function submitForm(formData: unknown) {
  const result = await post({
    url: '/users/create',
    data: formData,
    config: { apiName: 'user' },
  })

  return result
}
```

### 4. 文件上传

```typescript
import { post } from '@/utils/http'

async function uploadAvatar(file: File) {
  const formData = new FormData()
  formData.append('avatar', file)

  const result = await post({
    url: '/upload/avatar',
    data: formData,
    config: {
      apiName: 'file',
      headers: { 'Content-Type': 'multipart/form-data' },
    },
  })

  return result.avatar
}
```

### 5. 批量操作

```typescript
import { put, del } from '@/utils/http'

// 批量更新
async function batchUpdate(userIds: string[], status: string) {
  await put({
    url: '/users/batch-update',
    data: { userIds, status },
    config: { apiName: 'user' },
  })
}

// 批量删除
async function batchDelete(userIds: string[]) {
  await del({
    url: '/users/batch-delete',
    config: {
      apiName: 'user',
      params: { ids: userIds.join(',') },
    },
  })
}
```

## 🔗 相关文档

- [Request 源码](../../utils/request.ts)
- [HTTP 工具源码](../../utils/http.ts)
- [User API 示例](./index.ts)
- [完整使用示例](./example.ts)

## 🎉 总结

- ✅ **统一使用对象参数** - 所有请求都使用相同的格式
- ✅ **TypeScript 支持** - 完整的类型提示
- ✅ **灵活配置** - 支持所有 Axios 配置项
- ✅ **代码规范** - 统一的编码风格

立即开始使用吧！🚀
