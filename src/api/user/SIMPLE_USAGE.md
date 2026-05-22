# 多 API 配置简化方案

## 🎯 核心思想

**使用一个统一的 request 实例，通过 `apiName` 参数动态切换 baseURL**

## ✨ 优势

- ✅ **简单**: 只需一个 request 实例
- ✅ **灵活**: 每次请求都可以指定不同的 API 服务
- ✅ **统一**: 所有请求共享拦截器逻辑
- ✅ **易维护**: 配置集中管理，代码简洁

## 📖 使用方法

### 1. 基本用法

```typescript
import { get, post } from '@/utils/http'

// 使用默认的 main API
const data = await get('/users/list')

// 使用 user API
const userInfo = await get('/auth/info', { apiName: 'user' })

// 使用 order API
const orders = await get('/orders/list', { apiName: 'order' })

// 使用 file API
const formData = new FormData()
formData.append('file', file)
await post('/upload', formData, {
  apiName: 'file',
  headers: { 'Content-Type': 'multipart/form-data' },
})
```

### 2. 在 API 模块中使用

```typescript
// src/api/user/index.ts
import { post, get } from '@/utils/http'

export function login(params: LoginParams) {
  // 通过 apiName 指定使用 user 服务
  return post<LoginResponse>('/auth/login', params, { apiName: 'user' })
}

export function getUserInfo() {
  return get<UserInfo>('/auth/info', { apiName: 'user' })
}

export function logout() {
  return post<void>('/auth/logout', undefined, { apiName: 'user' })
}
```

### 3. 在 Vue 组件中使用

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { login } from '@/api/user'
import { get } from '@/utils/http'
import { ElMessage } from 'element-plus'

const loading = ref(false)

// 登录（自动使用 user 服务）
async function handleLogin() {
  loading.value = true
  try {
    await login({ username: 'admin', password: '123456' })
    ElMessage.success('登录成功')
  } catch (error) {
    ElMessage.error('登录失败')
  } finally {
    loading.value = false
  }
}

// 获取订单（使用 order 服务）
async function loadOrders() {
  const orders = await get('/orders/list', { apiName: 'order' })
  console.log('订单列表:', orders)
}
</script>
```

## 🔧 工作原理

### 1. 配置文件

```typescript
// src/config/index.ts
export const config = {
  api: {
    main: {
      baseURL: import.meta.env.VITE_API_BASE_URL || '',
      timeout: 10000,
      enableLoading: true,
    },
    user: {
      baseURL: import.meta.env.VITE_API_USER_URL || '',
      timeout: 10000,
      enableLoading: true,
    },
    order: {
      baseURL: import.meta.env.VITE_API_ORDER_URL || '',
      timeout: 15000,
      enableLoading: true,
    },
    file: {
      baseURL: import.meta.env.VITE_API_FILE_URL || '',
      timeout: 30000,
      enableLoading: false,
    },
  },
}
```

### 2. 请求拦截器

```typescript
// src/utils/request.ts
request.interceptors.request.use((config) => {
  // 从请求配置中获取 apiName
  const apiName = config.apiName || 'main'

  // 根据 apiName 获取对应的配置
  const apiConfig = getApiConfig(apiName)

  // 动态设置 baseURL 和 timeout
  config.baseURL = apiConfig.baseURL
  config.timeout = apiConfig.timeout

  return config
})
```

### 3. TypeScript 类型扩展

```typescript
// 扩展 AxiosRequestConfig，支持 apiName 参数
declare module 'axios' {
  interface AxiosRequestConfig {
    apiName?: string
  }
}
```

## 📊 API 服务列表

| 服务名称 | 用途           | 环境变量           | 超时时间 |
| -------- | -------------- | ------------------ | -------- |
| `main`   | 主服务（默认） | VITE_API_BASE_URL  | 10秒     |
| `user`   | 用户服务       | VITE_API_USER_URL  | 10秒     |
| `order`  | 订单服务       | VITE_API_ORDER_URL | 15秒     |
| `file`   | 文件服务       | VITE_API_FILE_URL  | 30秒     |

## 💡 最佳实践

### 1. 在 API 模块中封装

```typescript
// src/api/user/index.ts
import { post, get } from '@/utils/http'

// 推荐：在 API 方法内部设置 apiName
export function login(params: LoginParams) {
  return post('/auth/login', params, { apiName: 'user' })
}

// 使用时不需要再传 apiName
await login({ username: 'admin', password: '123456' })
```

### 2. 跨服务调用

```typescript
// 在不同服务间切换非常简单
const userInfo = await get('/auth/info', { apiName: 'user' })
const orders = await get('/orders/list', { apiName: 'order' })
const files = await get('/files/list', { apiName: 'file' })
```

### 3. 添加新的 API 服务

只需 2 步：

**步骤 1**: 在环境文件中添加变量

```properties
VITE_API_PAYMENT_URL=http://localhost:8084/api/payment
```

**步骤 2**: 在配置文件中注册

```typescript
// src/config/index.ts
export const config = {
  api: {
    // ... 其他配置
    payment: {
      baseURL: import.meta.env.VITE_API_PAYMENT_URL || '',
      timeout: 10000,
      enableLoading: true,
    },
  },
}
```

**使用**:

```typescript
await post('/payment/create', data, { apiName: 'payment' })
```

## 🎉 对比旧方案

### 旧方案（复杂）

```typescript
// 需要创建多个请求实例
import { getWithApi, postWithApi } from '@/utils/http'

const userInfo = await getWithApi('user', '/auth/info')
const orders = await getWithApi('order', '/orders/list')
```

### 新方案（简单）✨

```typescript
// 只需要一个请求方法，传入 apiName
import { get, post } from '@/utils/http'

const userInfo = await get('/auth/info', { apiName: 'user' })
const orders = await get('/orders/list', { apiName: 'order' })
```

## 📝 注意事项

1. **apiName 是可选的**: 不传则使用默认的 `main` 服务
2. **类型安全**: TypeScript 会自动提示 apiName 参数
3. **拦截器统一处理**: 所有请求共享相同的拦截器逻辑
4. **配置集中管理**: 所有 API 配置在 `src/config/index.ts` 中统一管理

## 🔗 相关文档

- [配置文件说明](../../config/index.ts)
- [请求封装源码](../../utils/request.ts)
- [HTTP 工具源码](../../utils/http.ts)
- [User API 示例](./index.ts)
