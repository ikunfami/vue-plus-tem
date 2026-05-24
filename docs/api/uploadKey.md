# 上传Key模块 API

路径：`src/api/uploadKey/`

## 接口列表

### 获取上传Key列表

```typescript
function getUploadKeyList(params?: {
  keyword?: string
  status?: string
}): Promise<{ list: UploadKeyItem[]; total: number }>
```

**查询参数**：

| 字段 | 类型 | 说明 |
|---|---|---|
| `keyword` | string | Key名称/Key标识关键字搜索 |
| `status` | string | 状态筛选：`active` / `inactive` |

**返回**：分页数据

---

### 新增上传Key

```typescript
function createUploadKey(
  data: Omit<UploadKeyItem, 'id' | 'createTime'>
): Promise<UploadKeyItem>
```

---

### 更新上传Key

```typescript
function updateUploadKey(
  id: number,
  data: Partial<Omit<UploadKeyItem, 'id' | 'createTime'>>
): Promise<UploadKeyItem>
```

---

### 删除上传Key

```typescript
function deleteUploadKey(id: number): Promise<void>
```

---

### 根据Key获取上传需求配置

```typescript
function getUploadKeyConfig(
  key: string,
  excludeId?: number
): Promise<{
  valid: boolean
  config?: { allowedTypes: string[]; maxSize: number; maxCount: number; uploadUrl: string }
  message?: string
}>
```

**查询参数**：

| 字段 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `key` | string | ✅ | 上传Key标识 |
| `excludeId` | number | | 排除的ID（编辑时排除自身） |

**返回说明**：

- `valid = true`：Key 存在且处于 `active` 状态，返回 `config`（包含 `allowedTypes`、`maxSize`、`maxCount`、`uploadUrl`）
- `valid = false`：Key 不存在、已禁用，或是被排除的自身记录

> 该接口可用于：
> 1. 上传前校验 Key 并获取上传限制配置
> 2. 表单中校验 Key 标识是否重复

---

## 类型定义

```typescript
interface UploadKeyItem {
  id: number
  name: string           // Key名称
  key: string            // Key标识（英文+数字+下划线）
  allowedTypes: string[] // 允许的文件类型
  maxSize: number        // 最大文件大小（MB）
  maxCount: number       // 最大上传数量
  uploadUrl: string      // 上传接口地址
  status: 'active' | 'inactive'
  createTime: string
  remark?: string
}
```

---

## 使用示例

```typescript
import {
  getUploadKeyList,
  createUploadKey,
  updateUploadKey,
  deleteUploadKey,
  getUploadKeyConfig,
} from '@/api'

// 获取列表
const { list, total } = await getUploadKeyList({ keyword: '图片', status: 'active' })

// 新增
const item = await createUploadKey({
  name: '通用图片上传',
  key: 'common_image',
  allowedTypes: ['image/jpeg', 'image/png'],
  maxSize: 5,
  maxCount: 9,
  status: 'active',
  remark: '用于文章图片上传',
})

// 获取上传配置
const { valid, config } = await getUploadKeyConfig('common_image')
if (valid) {
  console.log('允许类型：', config.allowedTypes)
  console.log('最大大小：', config.maxSize, 'MB')
  console.log('最大数量：', config.maxCount)
}
```
