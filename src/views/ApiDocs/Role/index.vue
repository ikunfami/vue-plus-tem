<template>
  <div class="role-api-docs">
    <h1 class="page-title">角色模块 API</h1>

    <el-card class="api-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <span>获取角色列表</span>
          <el-tag type="primary" size="small">GET</el-tag>
        </div>
      </template>
      <div class="api-section">
        <div class="section-label">接口签名</div>
        <pre class="code-block"><code>function getRoleList(
  params?: { keyword?: string; status?: string }
): Promise&lt;{ list: RoleItem[]; total: number }&gt;</code></pre>
      </div>
      <div class="api-section">
        <div class="section-label">请求参数</div>
        <el-table :data="getRoleListParams" border size="small" class="param-table">
          <el-table-column prop="name" label="参数名" width="140" />
          <el-table-column prop="type" label="类型" width="120" />
          <el-table-column prop="required" label="必填" width="80">
            <template #default="{ row }">
              <el-tag :type="row.required ? 'danger' : 'info'" size="small">
                {{ row.required ? '是' : '否' }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="desc" label="说明" />
        </el-table>
      </div>
      <div class="api-section">
        <div class="section-label">返回说明</div>
        <div class="desc-text">
          返回角色列表及总数。 <code>{ list: RoleItem[]; total: number }</code>
        </div>
      </div>
    </el-card>

    <el-card class="api-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <span>新增角色</span>
          <el-tag type="success" size="small">POST</el-tag>
        </div>
      </template>
      <div class="api-section">
        <div class="section-label">接口签名</div>
        <pre class="code-block"><code>function createRole(
  data: Omit&lt;RoleItem, 'id' | 'createTime'&gt;
): Promise&lt;RoleItem&gt;</code></pre>
      </div>
      <div class="api-section">
        <div class="section-label">请求参数</div>
        <el-table :data="createRoleParams" border size="small" class="param-table">
          <el-table-column prop="name" label="参数名" width="140" />
          <el-table-column prop="type" label="类型" width="140" />
          <el-table-column prop="required" label="必填" width="80">
            <template #default="{ row }">
              <el-tag :type="row.required ? 'danger' : 'info'" size="small">
                {{ row.required ? '是' : '否' }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="desc" label="说明" />
        </el-table>
      </div>
      <div class="api-section">
        <div class="section-label">返回说明</div>
        <div class="desc-text">
          返回新增的完整角色对象 <code>RoleItem</code>，包含服务器生成的 <code>id</code> 与
          <code>createTime</code>。
        </div>
      </div>
    </el-card>

    <el-card class="api-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <span>更新角色</span>
          <el-tag type="warning" size="small">POST</el-tag>
        </div>
      </template>
      <div class="api-section">
        <div class="section-label">接口签名</div>
        <pre class="code-block"><code>function updateRole(
  id: number,
  data: Partial&lt;Omit&lt;RoleItem, 'id' | 'createTime'&gt;&gt;
): Promise&lt;RoleItem&gt;</code></pre>
      </div>
      <div class="api-section">
        <div class="section-label">请求参数</div>
        <el-table :data="updateRoleParams" border size="small" class="param-table">
          <el-table-column prop="name" label="参数名" width="140" />
          <el-table-column prop="type" label="类型" width="140" />
          <el-table-column prop="required" label="必填" width="80">
            <template #default="{ row }">
              <el-tag :type="row.required ? 'danger' : 'info'" size="small">
                {{ row.required ? '是' : '否' }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="desc" label="说明" />
        </el-table>
      </div>
      <div class="api-section">
        <div class="section-label">返回说明</div>
        <div class="desc-text">返回更新后的完整角色对象 <code>RoleItem</code>。</div>
      </div>
    </el-card>

    <el-card class="api-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <span>删除角色</span>
          <el-tag type="danger" size="small">POST</el-tag>
        </div>
      </template>
      <div class="api-section">
        <div class="section-label">接口签名</div>
        <pre
          class="code-block"
        ><code>function deleteRole(id: number): Promise&lt;void&gt;</code></pre>
      </div>
      <div class="api-section">
        <div class="section-label">请求参数</div>
        <el-table :data="deleteRoleParams" border size="small" class="param-table">
          <el-table-column prop="name" label="参数名" width="140" />
          <el-table-column prop="type" label="类型" width="120" />
          <el-table-column prop="required" label="必填" width="80">
            <template #default="{ row }">
              <el-tag :type="row.required ? 'danger' : 'info'" size="small">
                {{ row.required ? '是' : '否' }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="desc" label="说明" />
        </el-table>
      </div>
      <div class="api-section">
        <div class="section-label">返回说明</div>
        <div class="desc-text">无返回值。删除成功后 Promise 解析为 <code>undefined</code>。</div>
      </div>
    </el-card>

    <el-card class="api-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <span>类型定义</span>
        </div>
      </template>
      <pre class="code-block"><code>interface RoleItem {
  id: number
  name: string
  code: string
  description: string
  permissions: string[]
  status: 'active' | 'inactive'
  createTime: string
}</code></pre>
    </el-card>

    <el-card class="api-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <span>内置权限选项</span>
        </div>
      </template>
      <el-table :data="permissionOptionsData" border size="small" class="param-table">
        <el-table-column prop="label" label="显示名称" width="180" />
        <el-table-column prop="value" label="权限编码">
          <template #default="{ row }">
            <code class="inline-code">{{ row.value }}</code>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-card class="api-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <span>使用示例</span>
        </div>
      </template>
      <pre
        class="code-block"
      ><code>import { getRoleList, createRole, updateRole, deleteRole } from '@/api/role'
import type { RoleItem } from '@/api/role'

// 1. 获取角色列表
const { list, total } = await getRoleList({
  keyword: 'admin',
  status: 'active'
})

// 2. 新增角色
const newRole: RoleItem = await createRole({
  name: '运营专员',
  code: 'operator',
  description: '负责日常运营工作',
  permissions: ['user:view', 'order:manage'],
  status: 'active'
})

// 3. 更新角色（部分字段）
const updated = await updateRole(1, {
  status: 'inactive',
  permissions: ['user:view']
})

// 4. 删除角色
await deleteRole(1)</code></pre>
    </el-card>
  </div>
</template>

<script setup lang="ts">
const getRoleListParams = [
  {
    name: 'keyword',
    type: 'string',
    required: false,
    desc: '搜索关键词，按角色名称或编码模糊匹配',
  },
  { name: 'status', type: 'string', required: false, desc: '状态筛选，可选值：active / inactive' },
]

const createRoleParams = [
  { name: 'name', type: 'string', required: true, desc: '角色名称' },
  { name: 'code', type: 'string', required: true, desc: '角色编码，唯一标识' },
  { name: 'description', type: 'string', required: true, desc: '角色描述' },
  { name: 'permissions', type: 'string[]', required: true, desc: '权限编码数组，参考内置权限选项' },
  { name: 'status', type: 'string', required: true, desc: '状态，可选值：active / inactive' },
]

const updateRoleParams = [
  { name: 'id', type: 'number', required: true, desc: '角色 ID（路径/参数）' },
  { name: 'data', type: 'object', required: true, desc: '待更新的字段对象，支持部分字段更新' },
]

const deleteRoleParams = [{ name: 'id', type: 'number', required: true, desc: '角色 ID' }]

const permissionOptionsData = [
  { label: '用户管理', value: 'user:manage' },
  { label: '用户查看', value: 'user:view' },
  { label: '用户新增', value: 'user:create' },
  { label: '用户编辑', value: 'user:edit' },
  { label: '用户删除', value: 'user:delete' },
  { label: '菜单管理', value: 'menu:manage' },
  { label: '菜单查看', value: 'menu:view' },
  { label: '菜单新增', value: 'menu:create' },
  { label: '菜单编辑', value: 'menu:edit' },
  { label: '菜单删除', value: 'menu:delete' },
  { label: '组件测试', value: 'component:manage' },
  { label: '组件查看', value: 'component:view' },
  { label: '组件操作', value: 'component:operate' },
  { label: '权限管理', value: 'permission:manage' },
  { label: '权限查看', value: 'permission:view' },
  { label: '权限新增', value: 'permission:create' },
  { label: '权限编辑', value: 'permission:edit' },
  { label: '权限删除', value: 'permission:delete' },
]
</script>

<style scoped lang="scss">
.role-api-docs {
  padding: 24px;
  max-width: 1000px;
  margin: 0 auto;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  color: var(--text-h);
  margin: 0 0 24px;
  line-height: 1.3;
}

.api-card {
  margin-bottom: 20px;
  background: var(--panel-bg);
  border: 1px solid var(--border);

  :deep(.el-card__header) {
    background: var(--accent-bg);
    border-bottom: 1px solid var(--accent-border);
    padding: 14px 20px;
  }
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 16px;
  font-weight: 600;
  color: var(--text-h);
}

.api-section {
  & + .api-section {
    margin-top: 18px;
    padding-top: 18px;
    border-top: 1px dashed var(--border);
  }
}

.section-label {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-h);
  margin-bottom: 10px;
}

.code-block {
  margin: 0;
  padding: 16px 20px;
  background: var(--code-bg);
  border: 1px solid var(--border);
  border-radius: 8px;
  font-family: var(--mono);
  font-size: 13px;
  line-height: 1.7;
  color: var(--text-h);
  overflow-x: auto;
}

.inline-code {
  display: inline-block;
  padding: 1px 6px;
  background: var(--code-bg);
  border: 1px solid var(--border);
  border-radius: 4px;
  font-family: var(--mono);
  font-size: 12px;
  color: var(--accent);
}

.desc-text {
  font-size: 14px;
  line-height: 1.7;
  color: var(--text);
}

.param-table {
  :deep(th.el-table__cell) {
    background: var(--accent-bg);
    color: var(--text-h);
    font-weight: 600;
  }

  :deep(td.el-table__cell) {
    background: var(--panel-bg);
    color: var(--text);
  }

  :deep(.el-table__row:hover > td.el-table__cell) {
    background: var(--accent-bg) !important;
  }
}
</style>
