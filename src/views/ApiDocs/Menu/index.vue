<template>
  <div class="page-container menu-api-docs">
    <h1 class="page-title">菜单模块 API</h1>

    <el-card class="api-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <span class="api-name">获取动态路由菜单</span>
          <el-tag type="success" size="small">GET</el-tag>
        </div>
      </template>
      <div class="api-section">
        <div class="api-signature">
          <code>function getMenuList(): Promise&lt;{ data: MenuItem[] }&gt;</code>
        </div>
        <div class="api-desc">用于路由守卫登录后获取权限菜单数据。</div>
        <div class="section-title">请求参数</div>
        <el-table :data="[]" border empty-text="无请求参数">
          <el-table-column prop="name" label="参数名" width="180" />
          <el-table-column prop="type" label="类型" width="180" />
          <el-table-column prop="required" label="必填" width="100" />
          <el-table-column prop="desc" label="说明" />
        </el-table>
        <div class="section-title">返回说明</div>
        <div class="return-desc">
          返回包含 <code>data</code> 字段的对象，<code>data</code> 为
          <code>MenuItem[]</code> 数组，用于动态生成前端路由。
        </div>
      </div>
    </el-card>

    <el-card class="api-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <span class="api-name">获取菜单树（菜单管理页面）</span>
          <el-tag type="success" size="small">GET</el-tag>
        </div>
      </template>
      <div class="api-section">
        <div class="api-signature">
          <code
            >function getMenuTree(params?: { title?: string; status?: string }):
            Promise&lt;SysMenu[]&gt;</code
          >
        </div>
        <div class="section-title">请求参数</div>
        <el-table :data="getMenuTreeParams" border>
          <el-table-column prop="name" label="参数名" width="180" />
          <el-table-column prop="type" label="类型" width="180" />
          <el-table-column prop="required" label="必填" width="100">
            <template #default="scope">
              <el-tag v-if="scope.row.required" type="danger" size="small">是</el-tag>
              <el-tag v-else type="info" size="small">否</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="desc" label="说明" />
        </el-table>
        <div class="section-title">返回说明</div>
        <div class="return-desc">
          返回 <code>SysMenu[]</code> 树形数组，用于菜单管理页面的表格展示。支持按 title 关键字和
          status 状态筛选。
        </div>
      </div>
    </el-card>

    <el-card class="api-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <span class="api-name">新增菜单</span>
          <el-tag type="primary" size="small">POST</el-tag>
        </div>
      </template>
      <div class="api-section">
        <div class="api-signature">
          <code
            >function createMenu(data: Omit&lt;SysMenu, 'id' | 'createTime' | 'children'&gt;):
            Promise&lt;SysMenu&gt;</code
          >
        </div>
        <div class="section-title">请求参数</div>
        <el-table :data="createMenuParams" border>
          <el-table-column prop="name" label="参数名" width="180" />
          <el-table-column prop="type" label="类型" width="200" />
          <el-table-column prop="required" label="必填" width="100">
            <template #default="scope">
              <el-tag v-if="scope.row.required" type="danger" size="small">是</el-tag>
              <el-tag v-else type="info" size="small">否</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="desc" label="说明" />
        </el-table>
        <div class="section-title">返回说明</div>
        <div class="return-desc">
          返回新创建的 <code>SysMenu</code> 对象，包含后端生成的 <code>id</code> 和
          <code>createTime</code>。
        </div>
      </div>
    </el-card>

    <el-card class="api-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <span class="api-name">更新菜单</span>
          <el-tag type="warning" size="small">PUT</el-tag>
        </div>
      </template>
      <div class="api-section">
        <div class="api-signature">
          <code
            >function updateMenu(id: number, data: Partial&lt;Omit&lt;SysMenu, 'id' | 'createTime' |
            'children'&gt;&gt;): Promise&lt;SysMenu&gt;</code
          >
        </div>
        <div class="section-title">路径参数</div>
        <el-table :data="updateMenuPathParams" border>
          <el-table-column prop="name" label="参数名" width="180" />
          <el-table-column prop="type" label="类型" width="180" />
          <el-table-column prop="required" label="必填" width="100">
            <template #default="scope">
              <el-tag v-if="scope.row.required" type="danger" size="small">是</el-tag>
              <el-tag v-else type="info" size="small">否</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="desc" label="说明" />
        </el-table>
        <div class="section-title">请求体</div>
        <el-table :data="updateMenuBodyParams" border>
          <el-table-column prop="name" label="参数名" width="180" />
          <el-table-column prop="type" label="类型" width="200" />
          <el-table-column prop="required" label="必填" width="100">
            <template #default="scope">
              <el-tag v-if="scope.row.required" type="danger" size="small">是</el-tag>
              <el-tag v-else type="info" size="small">否</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="desc" label="说明" />
        </el-table>
        <div class="section-title">返回说明</div>
        <div class="return-desc">
          返回更新后的 <code>SysMenu</code> 对象。<code>data</code> 为部分字段，无需传递完整对象。
        </div>
      </div>
    </el-card>

    <el-card class="api-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <span class="api-name">删除菜单</span>
          <el-tag type="danger" size="small">DELETE</el-tag>
        </div>
      </template>
      <div class="api-section">
        <div class="api-signature">
          <code>function deleteMenu(id: number): Promise&lt;void&gt;</code>
        </div>
        <div class="api-desc">注意：级联删除子菜单。</div>
        <div class="section-title">路径参数</div>
        <el-table :data="deleteMenuParams" border>
          <el-table-column prop="name" label="参数名" width="180" />
          <el-table-column prop="type" label="类型" width="180" />
          <el-table-column prop="required" label="必填" width="100">
            <template #default="scope">
              <el-tag v-if="scope.row.required" type="danger" size="small">是</el-tag>
              <el-tag v-else type="info" size="small">否</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="desc" label="说明" />
        </el-table>
        <div class="section-title">返回说明</div>
        <div class="return-desc">无返回值。删除成功即表示操作完成，子菜单会一并删除。</div>
      </div>
    </el-card>

    <el-card class="api-card type-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <span class="api-name">类型定义</span>
        </div>
      </template>
      <pre class="code-block"><code>interface MenuItem {
  path: string
  component?: string
  name?: string
  redirect?: string
  title: string
  icon?: string
  hidden?: boolean
  permission?: string
  children?: MenuItem[]
  meta?: Record&lt;string, any&gt;
}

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
}</code></pre>
    </el-card>

    <el-card class="api-card example-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <span class="api-name">使用示例</span>
        </div>
      </template>
      <pre
        class="code-block"
      ><code>import { getMenuList, getMenuTree, createMenu, updateMenu, deleteMenu } from '@/api/menu'

// 获取动态路由菜单
const { data } = await getMenuList()

// 获取菜单树
const tree = await getMenuTree({ title: '系统', status: 'active' })

// 新增菜单
const newMenu = await createMenu({
  parentId: 1,
  title: '用户管理',
  name: 'User',
  path: '/system/user',
  component: 'System/User/index.vue',
  sort: 1,
  status: 'active',
  hidden: false,
  menuType: 'menu'
})

// 更新菜单
const updated = await updateMenu(newMenu.id, { title: '用户管理（新）', sort: 2 })

// 删除菜单（级联删除子菜单）
await deleteMenu(newMenu.id)</code></pre>
    </el-card>
  </div>
</template>

<script setup lang="ts">
const getMenuTreeParams = [
  { name: 'title', type: 'string', required: false, desc: '关键字，按菜单标题模糊查询' },
  { name: 'status', type: "'active' | 'inactive'", required: false, desc: '菜单状态筛选' },
]

const createMenuParams = [
  { name: 'parentId', type: 'number | null', required: true, desc: '父菜单 ID，顶级菜单传 null' },
  { name: 'title', type: 'string', required: true, desc: '菜单标题' },
  { name: 'name', type: 'string', required: true, desc: '路由名称' },
  { name: 'path', type: 'string', required: true, desc: '路由路径' },
  { name: 'component', type: 'string', required: false, desc: '组件路径' },
  { name: 'icon', type: 'string', required: false, desc: '菜单图标' },
  { name: 'sort', type: 'number', required: true, desc: '排序号' },
  { name: 'status', type: "'active' | 'inactive'", required: true, desc: '状态' },
  { name: 'hidden', type: 'boolean', required: true, desc: '是否隐藏' },
  { name: 'keepAlive', type: 'boolean', required: false, desc: '是否缓存' },
  { name: 'permission', type: 'string', required: false, desc: '权限标识' },
  { name: 'redirect', type: 'string', required: false, desc: '重定向地址' },
  { name: 'menuType', type: "'directory' | 'menu' | 'button'", required: true, desc: '菜单类型' },
]

const updateMenuPathParams = [{ name: 'id', type: 'number', required: true, desc: '菜单 ID' }]

const updateMenuBodyParams = [
  { name: 'parentId', type: 'number | null', required: false, desc: '父菜单 ID' },
  { name: 'title', type: 'string', required: false, desc: '菜单标题' },
  { name: 'name', type: 'string', required: false, desc: '路由名称' },
  { name: 'path', type: 'string', required: false, desc: '路由路径' },
  { name: 'component', type: 'string', required: false, desc: '组件路径' },
  { name: 'icon', type: 'string', required: false, desc: '菜单图标' },
  { name: 'sort', type: 'number', required: false, desc: '排序号' },
  { name: 'status', type: "'active' | 'inactive'", required: false, desc: '状态' },
  { name: 'hidden', type: 'boolean', required: false, desc: '是否隐藏' },
  { name: 'keepAlive', type: 'boolean', required: false, desc: '是否缓存' },
  { name: 'permission', type: 'string', required: false, desc: '权限标识' },
  { name: 'redirect', type: 'string', required: false, desc: '重定向地址' },
  { name: 'menuType', type: "'directory' | 'menu' | 'button'", required: false, desc: '菜单类型' },
]

const deleteMenuParams = [{ name: 'id', type: 'number', required: true, desc: '菜单 ID' }]
</script>

<style scoped lang="scss">
.menu-api-docs {
  padding: 24px;

  .page-title {
    font-size: 28px;
    font-weight: 600;
    color: var(--text-h);
    margin: 0 0 24px 0;
  }

  .api-card {
    margin-bottom: 20px;
    background: var(--panel-bg);
    border: 1px solid var(--border);

    :deep(.el-card__header) {
      background: var(--panel-bg);
      border-bottom: 1px solid var(--border);
      padding: 14px 20px;
    }

    .card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;

      .api-name {
        font-size: 16px;
        font-weight: 600;
        color: var(--text-h);
      }
    }

    .api-section {
      .api-signature {
        background: var(--bg);
        border: 1px solid var(--border);
        border-radius: 6px;
        padding: 12px 16px;
        margin-bottom: 12px;
        font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, Courier, monospace;
        font-size: 13px;
        color: var(--text);
        line-height: 1.6;
        word-break: break-all;

        code {
          font-family: inherit;
          background: transparent;
          padding: 0;
        }
      }

      .api-desc {
        font-size: 14px;
        color: var(--text);
        margin-bottom: 16px;
        line-height: 1.6;
      }

      .section-title {
        font-size: 14px;
        font-weight: 600;
        color: var(--text-h);
        margin: 16px 0 8px 0;
      }

      .return-desc {
        font-size: 14px;
        color: var(--text);
        line-height: 1.6;

        code {
          font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, Courier, monospace;
          background: var(--bg);
          padding: 2px 6px;
          border-radius: 4px;
          font-size: 12px;
          color: var(--accent);
        }
      }
    }
  }

  .type-card,
  .example-card {
    .code-block {
      background: #1e1e1e;
      color: #d4d4d4;
      border-radius: 8px;
      padding: 16px 20px;
      overflow-x: auto;
      font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, Courier, monospace;
      font-size: 13px;
      line-height: 1.7;
      margin: 0;

      code {
        font-family: inherit;
        background: transparent;
        padding: 0;
        color: inherit;
      }
    }
  }
}
</style>
