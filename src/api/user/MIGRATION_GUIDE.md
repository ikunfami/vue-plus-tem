# API 调用方式迁移指南

## 📢 重要说明

**从即日起，项目统一使用对象参数方式调用 HTTP 请求方法，不再支持传统的参数方式。**

## 🔄 迁移对比

### ❌ 旧方式（已废弃）

```typescript
// GET - 不再支持
get('/users/list', { apiName: 'user' })

// POST - 不再支持
post('/users/create', userData, { apiName: 'user' })

// PUT - 不再支持
put('/users/update/1', userData, { apiName: 'user' })

// DELETE - 不再支持
del('/users/delete/1', { apiName: 'user' })
```

### ✅ 新方式（唯一支持）

```typescript
// GET - 推荐使用
get({
  url: '/users/list',
  config: { apiName: 'user' },
})

// POST - 推荐使用
post({
  url: '/users/create',
  data: userData,
  config: { apiName: 'user' },
})

// PUT - 推荐使用
put({
  url: '/users/update/1',
  data: userData,
  config: { apiName: 'user' },
})

// DELETE - 推荐使用
del({
  url: '/users/delete/1',
  config: { apiName: 'user' },
})
```

## 🛠️ 迁移步骤

### 1. 识别需要修改的代码

搜索项目中使用传统方式的代码：

```bash
# 查找所有使用 get/post/put/del 的地方
grep -r "get('/" src/
grep -r "post('/" src/
grep -r "put('/" src/
grep -r "del('/" src/
```

### 2. 逐个替换

#### GET 请求迁移

**修改前：**

```typescript
const users = await get('/users/list', {
  apiName: 'user',
  params: { page: 1 },
})
```

**修改后：**

```typescript
const users = await get({
  url: '/users/list',
  config: {
    apiName: 'user',
    params: { page: 1 },
  },
})
```

#### POST 请求迁移

**修改前：**

```typescript
const result = await post('/users/create', userData, {
  apiName: 'user',
})
```

**修改后：**

```typescript
const result = await post({
  url: '/users/create',
  data: userData,
  config: { apiName: 'user' },
})
```

#### PUT 请求迁移

**修改前：**

```typescript
await put('/users/update/1', userData, {
  apiName: 'user',
})
```

**修改后：**

```typescript
await put({
  url: '/users/update/1',
  data: userData,
  config: { apiName: 'user' },
})
```

#### DELETE 请求迁移

**修改前：**

```typescript
await del('/users/delete/1', {
  apiName: 'user',
})
```

**修改后：**

```typescript
await del({
  url: '/users/delete/1',
  config: { apiName: 'user' },
})
```

### 3. 验证修改

运行 TypeScript 检查：

```bash
npm run lint
```

确保没有类型错误。

## 💡 迁移技巧

### 技巧 1: 使用 IDE 批量替换

在 VSCode 中：

1. 按 `Ctrl + Shift + F` 打开全局搜索
2. 搜索模式：`get\('([^']+)'`
3. 替换为：`get({ url: '$1'`
4. 手动调整剩余部分

### 技巧 2: 分模块迁移

建议按以下顺序迁移：

1. **工具函数层** - `src/utils/*.ts`
2. **API 模块层** - `src/api/**/*.ts`
3. **业务逻辑层** - `src/views/**/*.vue`
4. **组件层** - `src/components/**/*.vue`

### 技巧 3: 编写辅助脚本

可以编写一个简单的脚本来自动转换：

```javascript
// migrate.js (示例)
const fs = require('fs')
const path = require('path')

function migrateFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf-8')

  // 替换 GET
  content = content.replace(
    /get\(['"]([^'"]+)['"],\s*(\{[^}]+\})\)/g,
    "get({ url: '$1', config: $2 })"
  )

  // 替换 POST
  content = content.replace(
    /post\(['"]([^'"]+)['"],\s*([^,]+),\s*(\{[^}]+\})\)/g,
    "post({ url: '$1', data: $2, config: $3 })"
  )

  fs.writeFileSync(filePath, content)
}

// 遍历文件...
```

## ⚠️ 注意事项

### 1. API 模块内部已经封装

如果使用的是 `src/api/user/index.ts` 等封装好的 API 方法，**无需修改**：

```typescript
// ✅ 仍然这样使用，无需修改
import { login } from '@/api/user'
await login({ username: 'admin', password: '123456' })
```

因为这些方法内部已经使用了对象参数。

### 2. 直接在组件中调用的需要修改

```typescript
// ❌ 需要修改
import { get } from '@/utils/http'
await get('/users/list', { apiName: 'user' })

// ✅ 改为
await get({
  url: '/users/list',
  config: { apiName: 'user' },
})
```

### 3. 保持 config 可选

如果不需要特殊配置，可以省略 config：

```typescript
// 使用默认的 main API
await get({ url: '/home/info' })
await post({ url: '/submit', data: formData })
```

## 📊 迁移检查清单

- [ ] 所有 `get()` 调用已迁移
- [ ] 所有 `post()` 调用已迁移
- [ ] 所有 `put()` 调用已迁移
- [ ] 所有 `del()` 调用已迁移
- [ ] TypeScript 编译通过
- [ ] ESLint 检查通过
- [ ] 功能测试通过

## 🎯 最佳实践

### 1. 优先使用 API 模块

建议在 `src/api/` 下封装所有接口：

```typescript
// src/api/user/index.ts
export function getUserList(params: unknown) {
  return get({
    url: '/users/list',
    config: { apiName: 'user', params },
  })
}

// 使用时
import { getUserList } from '@/api/user'
await getUserList({ page: 1 })
```

### 2. 统一错误处理

在 API 模块中统一处理错误：

```typescript
export async function createUser(data: unknown) {
  try {
    return await post({
      url: '/users/create',
      data,
      config: { apiName: 'user' },
    })
  } catch (error) {
    console.error('创建用户失败:', error)
    throw error
  }
}
```

### 3. 添加注释说明

对于复杂的请求，添加注释：

```typescript
// 获取用户列表（带分页和筛选）
const users = await get({
  url: '/users/list',
  config: {
    apiName: 'user',
    params: {
      page: currentPage,
      size: pageSize,
      keyword: searchKeyword,
    },
  },
})
```

## 🔗 相关资源

- [对象参数使用指南](./OBJECT_PARAMS_GUIDE.md)
- [Request 源码](../../utils/request.ts)
- [HTTP 工具源码](../../utils/http.ts)
- [完整使用示例](./example.ts)

## ❓ 常见问题

### Q: 为什么不再支持传统方式？

A: 对象参数方式有以下优势：

- 结构更清晰，易于阅读和维护
- 参数命名明确，不易混淆
- TypeScript 智能提示更完善
- 统一的编码规范

### Q: 旧的代码还能用吗？

A: 不能。TypeScript 会报类型错误，必须迁移到新的方式。

### Q: 迁移需要多长时间？

A: 取决于项目规模：

- 小型项目（< 50 个请求）：1-2 小时
- 中型项目（50-200 个请求）：半天
- 大型项目（> 200 个请求）：1-2 天

### Q: 如何快速定位需要修改的代码？

A: 使用 grep 或 IDE 的全局搜索功能，搜索 `get('/`、`post('/` 等模式。

## 🎉 开始迁移

立即开始迁移你的代码，享受更清晰、更易维护的 API 调用方式！🚀
