<template>
  <div class="permission-api-docs">
    <h1 class="page-title">权限模块 API</h1>
    <p class="page-desc">
      权限模块提供权限树、列表、增删改查等接口，支持目录、菜单、按钮、API 四种权限类型。
    </p>

    <el-card v-for="api in apiList" :key="api.name" class="api-card" shadow="never">
      <template #header>
        <div class="card-header">
          <span class="api-name">{{ api.title }}</span>
          <el-tag v-if="api.method" :type="api.methodType" size="small" effect="dark">
            {{ api.method }}
          </el-tag>
        </div>
      </template>

      <div class="api-section">
        <div class="section-label">接口签名</div>
        <pre class="code-block"><code>{{ api.signature }}</code></pre>
      </div>

      <div v-if="api.params && api.params.length" class="api-section">
        <div class="section-label">请求参数</div>
        <el-table :data="api.params" border size="small" class="param-table">
          <el-table-column prop="name" label="参数名" width="140" />
          <el-table-column prop="type" label="类型" width="120">
            <template #default="{ row }">
              <code class="inline-type">{{ row.type }}</code>
            </template>
          </el-table-column>
          <el-table-column prop="required" label="必填" width="80">
            <template #default="{ row }">
              <el-tag :type="row.required ? 'danger' : 'info'" size="small" effect="plain">
                {{ row.required ? '是' : '否' }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="desc" label="说明" />
        </el-table>
      </div>

      <div class="api-section">
        <div class="section-label">返回说明</div>
        <p class="return-desc">{{ api.returnDesc }}</p>
        <pre v-if="api.returnType" class="code-block"><code>{{ api.returnType }}</code></pre>
      </div>
    </el-card>

    <el-card class="api-card" shadow="never">
      <template #header>
        <div class="card-header">
          <span class="api-name">类型定义</span>
        </div>
      </template>
      <pre class="code-block"><code>{{ typeDefinitions }}</code></pre>
    </el-card>

    <el-card class="api-card" shadow="never">
      <template #header>
        <div class="card-header">
          <span class="api-name">使用示例</span>
        </div>
      </template>
      <pre class="code-block"><code>{{ usageExample }}</code></pre>
    </el-card>
  </div>
</template>

<script setup lang="ts">
interface ApiParam {
  name: string
  type: string
  required: boolean
  desc: string
}

interface ApiItem {
  title: string
  name: string
  method?: string
  methodType?: 'success' | 'warning' | 'primary' | 'danger' | ''
  signature: string
  params?: ApiParam[]
  returnDesc: string
  returnType?: string
}

const apiList: ApiItem[] = [
  {
    title: '获取权限树',
    name: 'getPermissionTree',
    method: 'GET',
    methodType: 'success',
    signature: 'function getPermissionTree(): Promise<PermissionItem[]>',
    returnDesc: '返回完整的权限树形结构数据，每个节点包含 children 子节点数组。',
    returnType: 'Promise<PermissionItem[]>',
  },
  {
    title: '获取权限列表（平铺）',
    name: 'getPermissionList',
    method: 'GET',
    methodType: 'success',
    signature:
      'function getPermissionList(params?: { keyword?: string; type?: string; status?: string }): Promise<{ list: PermissionItem[]; total: number }>',
    params: [
      { name: 'keyword', type: 'string', required: false, desc: '关键字搜索（名称/编码）' },
      {
        name: 'type',
        type: 'string',
        required: false,
        desc: '权限类型筛选：catalog | menu | button | api',
      },
      { name: 'status', type: 'string', required: false, desc: '状态筛选：active | inactive' },
    ],
    returnDesc: '返回平铺结构的权限列表及总数，适用于分页表格展示。',
    returnType: 'Promise<{ list: PermissionItem[]; total: number }>',
  },
  {
    title: '获取权限父级选项',
    name: 'getPermissionParentOptions',
    method: 'GET',
    methodType: 'success',
    signature: 'function getPermissionParentOptions(): Promise<{ id: number; name: string }[]>',
    returnDesc: '返回目录和菜单类型的权限项，用于表单中的父级选择器。',
    returnType: 'Promise<{ id: number; name: string }[]>',
  },
  {
    title: '新增权限',
    name: 'createPermission',
    method: 'POST',
    methodType: 'primary',
    signature:
      "function createPermission(data: Omit<PermissionItem, 'id' | 'createTime'>): Promise<PermissionItem>",
    params: [
      { name: 'name', type: 'string', required: true, desc: '权限名称' },
      { name: 'code', type: 'string', required: true, desc: '权限编码' },
      {
        name: 'type',
        type: 'PermissionType',
        required: true,
        desc: '权限类型：catalog | menu | button | api',
      },
      {
        name: 'parentId',
        type: 'number | null',
        required: false,
        desc: '父级权限 ID，顶级为 null',
      },
      { name: 'sort', type: 'number', required: true, desc: '排序值' },
      { name: 'description', type: 'string', required: false, desc: '描述' },
      { name: 'status', type: 'string', required: true, desc: '状态：active | inactive' },
    ],
    returnDesc: '创建成功后返回完整的权限对象（含生成的 id 和 createTime）。',
    returnType: 'Promise<PermissionItem>',
  },
  {
    title: '更新权限',
    name: 'updatePermission',
    method: 'PUT',
    methodType: 'warning',
    signature:
      "function updatePermission(id: number, data: Partial<Omit<PermissionItem, 'id' | 'createTime'>>): Promise<PermissionItem>",
    params: [
      { name: 'id', type: 'number', required: true, desc: '权限 ID（路径参数）' },
      { name: 'name', type: 'string', required: false, desc: '权限名称' },
      { name: 'code', type: 'string', required: false, desc: '权限编码' },
      { name: 'type', type: 'PermissionType', required: false, desc: '权限类型' },
      { name: 'parentId', type: 'number | null', required: false, desc: '父级权限 ID' },
      { name: 'sort', type: 'number', required: false, desc: '排序值' },
      { name: 'description', type: 'string', required: false, desc: '描述' },
      { name: 'status', type: 'string', required: false, desc: '状态：active | inactive' },
    ],
    returnDesc: '更新成功后返回更新后的权限对象。',
    returnType: 'Promise<PermissionItem>',
  },
  {
    title: '删除权限',
    name: 'deletePermission',
    method: 'DELETE',
    methodType: 'danger',
    signature: 'function deletePermission(id: number): Promise<void>',
    params: [{ name: 'id', type: 'number', required: true, desc: '要删除的权限 ID（路径参数）' }],
    returnDesc: '删除成功无返回值，失败会抛出异常。',
    returnType: 'Promise<void>',
  },
]

const typeDefinitions = `type PermissionType = 'catalog' | 'menu' | 'button' | 'api'

interface PermissionItem {
  id: number
  name: string
  code: string
  type: PermissionType
  parentId: number | null
  sort: number
  description: string
  status: 'active' | 'inactive'
  createTime: string
  children?: PermissionItem[]
}`

const usageExample = `import {
  getPermissionTree,
  getPermissionList,
  getPermissionParentOptions,
  createPermission,
  updatePermission,
  deletePermission
} from '@/api/permission'

// 获取权限树
const tree = await getPermissionTree()

// 获取平铺列表
const { list, total } = await getPermissionList({ keyword: 'user', type: 'menu' })

// 新增权限
const newItem = await createPermission({
  name: '用户管理',
  code: 'user:manage',
  type: 'menu',
  parentId: 1,
  sort: 1,
  description: '用户管理菜单',
  status: 'active'
})

// 更新权限
const updated = await updatePermission(newItem.id, { name: '用户管理（改）', sort: 2 })

// 删除权限
await deletePermission(newItem.id)`
</script>

<style scoped lang="scss">
.permission-api-docs {
  @include page-container;
  padding-bottom: 60px;
}

.page-title {
  font-size: 2rem;
  font-weight: 700;
  color: var(--text-h);
  margin: 0 0 8px;
  letter-spacing: -0.5px;
}

.page-desc {
  color: var(--text);
  margin: 0 0 32px;
  font-size: 0.95rem;
  line-height: 1.6;
}

.api-card {
  margin-bottom: 24px;
  border-radius: $radius-lg;
  background: var(--panel-bg);
  border: 1px solid var(--border);

  :deep(.el-card__header) {
    padding: 16px 20px;
    border-bottom: 1px solid var(--border);
    background: var(--bg);
  }

  :deep(.el-card__body) {
    padding: 20px;
  }
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.api-name {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--text-h);
}

.api-section {
  margin-bottom: 20px;

  &:last-child {
    margin-bottom: 0;
  }
}

.section-label {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-h);
  margin-bottom: 10px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.code-block {
  margin: 0;
  padding: 14px 18px;
  background: var(--code-bg);
  border: 1px solid var(--border);
  border-radius: $radius-md;
  font-family: var(--mono);
  font-size: 0.85rem;
  line-height: 1.6;
  color: var(--text-h);
  overflow-x: auto;
  white-space: pre;
  word-wrap: normal;
}

.inline-type {
  font-family: var(--mono);
  font-size: 0.8rem;
  color: var(--accent);
  background: var(--accent-bg);
  padding: 2px 6px;
  border-radius: $radius-sm;
}

.return-desc {
  margin: 0 0 10px;
  font-size: 0.9rem;
  color: var(--text);
  line-height: 1.6;
}

.param-table {
  --el-table-border-color: var(--border);
  --el-table-header-bg-color: var(--bg);
  --el-table-row-hover-bg-color: var(--bg);
  --el-table-text-color: var(--text);
  --el-table-header-text-color: var(--text-h);

  :deep(th.el-table__cell) {
    font-weight: 600;
    font-size: 0.8rem;
    background: var(--bg);
  }

  :deep(td.el-table__cell) {
    font-size: 0.85rem;
    padding: 8px 12px;
  }
}
</style>
