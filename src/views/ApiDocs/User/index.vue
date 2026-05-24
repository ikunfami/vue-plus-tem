<template>
  <div class="user-api-docs">
    <h1 class="page-title">用户模块 API</h1>

    <!-- 登录 -->
    <el-card shadow="never" class="api-card">
      <template #header>
        <div class="card-header">
          <span class="api-name">登录</span>
          <el-tag type="primary" size="small">POST</el-tag>
        </div>
      </template>
      <div class="api-section">
        <div class="section-label">接口签名</div>
        <pre
          class="code-block"
        ><code>function login(params: LoginParams): Promise&lt;LoginResponse&gt;</code></pre>
      </div>
      <div class="api-section">
        <div class="section-label">请求参数</div>
        <el-table :data="loginParams" stripe border size="small" class="param-table">
          <el-table-column prop="name" label="参数名" width="140" />
          <el-table-column prop="type" label="类型" width="120">
            <template #default="{ row }">
              <code class="inline-code">{{ row.type }}</code>
            </template>
          </el-table-column>
          <el-table-column prop="required" label="必填" width="80" align="center">
            <template #default="{ row }">
              <el-tag v-if="row.required" type="danger" size="small">是</el-tag>
              <el-tag v-else type="info" size="small">否</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="desc" label="说明" />
        </el-table>
      </div>
      <div class="api-section">
        <div class="section-label">返回说明</div>
        <p class="api-desc">
          成功返回 <code class="inline-code">LoginResponse</code>，包含
          <code class="inline-code">token</code>（认证令牌）和
          <code class="inline-code">userInfo</code>（可选的用户基本信息）。
        </p>
      </div>
    </el-card>

    <!-- 退出登录 -->
    <el-card shadow="never" class="api-card">
      <template #header>
        <div class="card-header">
          <span class="api-name">退出登录</span>
          <el-tag type="warning" size="small">POST</el-tag>
        </div>
      </template>
      <div class="api-section">
        <div class="section-label">接口签名</div>
        <pre class="code-block"><code>function logout(): Promise&lt;void&gt;</code></pre>
      </div>
      <div class="api-section">
        <div class="section-label">请求参数</div>
        <p class="api-desc">
          无参数，请求头需携带当前有效的
          <code class="inline-code">Authorization: Bearer &lt;token&gt;</code>。
        </p>
      </div>
      <div class="api-section">
        <div class="section-label">返回说明</div>
        <p class="api-desc">
          成功返回 <code class="inline-code">void</code>，仅表示服务端已处理登出逻辑，前端需清除本地
          token。
        </p>
      </div>
    </el-card>

    <!-- 获取当前用户信息 -->
    <el-card shadow="never" class="api-card">
      <template #header>
        <div class="card-header">
          <span class="api-name">获取当前用户信息</span>
          <el-tag type="success" size="small">GET</el-tag>
        </div>
      </template>
      <div class="api-section">
        <div class="section-label">接口签名</div>
        <pre class="code-block"><code>function getUserInfo(): Promise&lt;UserInfo&gt;</code></pre>
      </div>
      <div class="api-section">
        <div class="section-label">请求参数</div>
        <p class="api-desc">无参数，通过请求头中的 token 识别当前用户。</p>
      </div>
      <div class="api-section">
        <div class="section-label">返回说明</div>
        <p class="api-desc">
          返回 <code class="inline-code">UserInfo</code>，包含用户
          ID、用户名、昵称、头像、邮箱、手机号、角色列表及权限列表。
        </p>
      </div>
    </el-card>

    <!-- 刷新 Token -->
    <el-card shadow="never" class="api-card">
      <template #header>
        <div class="card-header">
          <span class="api-name">刷新 Token</span>
          <el-tag type="primary" size="small">POST</el-tag>
        </div>
      </template>
      <div class="api-section">
        <div class="section-label">接口签名</div>
        <pre
          class="code-block"
        ><code>function refreshToken(): Promise&lt;{ token: string }&gt;</code></pre>
      </div>
      <div class="api-section">
        <div class="section-label">请求参数</div>
        <p class="api-desc">无参数，通常通过长期有效的刷新 token 换取新的访问 token。</p>
      </div>
      <div class="api-section">
        <div class="section-label">返回说明</div>
        <p class="api-desc">
          返回新的 <code class="inline-code">token</code> 字符串，前端需替换本地存储的旧 token。
        </p>
      </div>
    </el-card>

    <!-- 修改密码 -->
    <el-card shadow="never" class="api-card">
      <template #header>
        <div class="card-header">
          <span class="api-name">修改密码</span>
          <el-tag type="primary" size="small">POST</el-tag>
        </div>
      </template>
      <div class="api-section">
        <div class="section-label">接口签名</div>
        <pre
          class="code-block"
        ><code>function changePassword(data: { oldPassword: string; newPassword: string }): Promise&lt;void&gt;</code></pre>
      </div>
      <div class="api-section">
        <div class="section-label">请求参数</div>
        <el-table :data="changePasswordParams" stripe border size="small" class="param-table">
          <el-table-column prop="name" label="参数名" width="140" />
          <el-table-column prop="type" label="类型" width="120">
            <template #default="{ row }">
              <code class="inline-code">{{ row.type }}</code>
            </template>
          </el-table-column>
          <el-table-column prop="required" label="必填" width="80" align="center">
            <template #default="{ row }">
              <el-tag v-if="row.required" type="danger" size="small">是</el-tag>
              <el-tag v-else type="info" size="small">否</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="desc" label="说明" />
        </el-table>
      </div>
      <div class="api-section">
        <div class="section-label">返回说明</div>
        <p class="api-desc">
          成功返回 <code class="inline-code">void</code>，密码修改成功后当前 token
          可能失效，建议重新登录。
        </p>
      </div>
    </el-card>

    <!-- 获取用户列表 -->
    <el-card shadow="never" class="api-card">
      <template #header>
        <div class="card-header">
          <span class="api-name">获取用户列表</span>
          <el-tag type="success" size="small">GET</el-tag>
        </div>
      </template>
      <div class="api-section">
        <div class="section-label">接口签名</div>
        <pre class="code-block"><code>function getUserList(params?: {
  keyword?: string
  role?: string
  status?: string
  page?: number
  pageSize?: number
}): Promise&lt;{ list: SystemUser[]; total: number }&gt;</code></pre>
      </div>
      <div class="api-section">
        <div class="section-label">请求参数</div>
        <el-table :data="userListParams" stripe border size="small" class="param-table">
          <el-table-column prop="name" label="参数名" width="140" />
          <el-table-column prop="type" label="类型" width="120">
            <template #default="{ row }">
              <code class="inline-code">{{ row.type }}</code>
            </template>
          </el-table-column>
          <el-table-column prop="required" label="必填" width="80" align="center">
            <template #default="{ row }">
              <el-tag v-if="row.required" type="danger" size="small">是</el-tag>
              <el-tag v-else type="info" size="small">否</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="desc" label="说明" />
        </el-table>
      </div>
      <div class="api-section">
        <div class="section-label">返回说明</div>
        <p class="api-desc">
          返回分页结果，<code class="inline-code">list</code> 为
          <code class="inline-code">SystemUser[]</code> 数组，
          <code class="inline-code">total</code> 为总记录数。
        </p>
      </div>
    </el-card>

    <!-- 新增用户 -->
    <el-card shadow="never" class="api-card">
      <template #header>
        <div class="card-header">
          <span class="api-name">新增用户</span>
          <el-tag type="primary" size="small">POST</el-tag>
        </div>
      </template>
      <div class="api-section">
        <div class="section-label">接口签名</div>
        <pre class="code-block"><code>function createUser(
  data: Omit&lt;SystemUser, 'id' | 'createTime'&gt;
): Promise&lt;SystemUser&gt;</code></pre>
      </div>
      <div class="api-section">
        <div class="section-label">请求参数</div>
        <p class="api-desc">
          请求体为 <code class="inline-code">SystemUser</code> 排除
          <code class="inline-code">id</code> 和
          <code class="inline-code">createTime</code>
          后的对象，需包含用户名、昵称、邮箱、手机号、角色和状态。
        </p>
      </div>
      <div class="api-section">
        <div class="section-label">返回说明</div>
        <p class="api-desc">
          返回新创建的 <code class="inline-code">SystemUser</code> 完整对象，包含服务端生成的 ID
          和创建时间。
        </p>
      </div>
    </el-card>

    <!-- 更新用户 -->
    <el-card shadow="never" class="api-card">
      <template #header>
        <div class="card-header">
          <span class="api-name">更新用户</span>
          <el-tag type="primary" size="small">PUT</el-tag>
        </div>
      </template>
      <div class="api-section">
        <div class="section-label">接口签名</div>
        <pre class="code-block"><code>function updateUser(
  id: number,
  data: Partial&lt;Omit&lt;SystemUser, 'id' | 'createTime'&gt;&gt;
): Promise&lt;SystemUser&gt;</code></pre>
      </div>
      <div class="api-section">
        <div class="section-label">请求参数</div>
        <el-table :data="updateUserParams" stripe border size="small" class="param-table">
          <el-table-column prop="name" label="参数名" width="140" />
          <el-table-column prop="type" label="类型" width="120">
            <template #default="{ row }">
              <code class="inline-code">{{ row.type }}</code>
            </template>
          </el-table-column>
          <el-table-column prop="required" label="必填" width="80" align="center">
            <template #default="{ row }">
              <el-tag v-if="row.required" type="danger" size="small">是</el-tag>
              <el-tag v-else type="info" size="small">否</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="desc" label="说明" />
        </el-table>
      </div>
      <div class="api-section">
        <div class="section-label">返回说明</div>
        <p class="api-desc">返回更新后的 <code class="inline-code">SystemUser</code> 完整对象。</p>
      </div>
    </el-card>

    <!-- 删除用户 -->
    <el-card shadow="never" class="api-card">
      <template #header>
        <div class="card-header">
          <span class="api-name">删除用户</span>
          <el-tag type="danger" size="small">DELETE</el-tag>
        </div>
      </template>
      <div class="api-section">
        <div class="section-label">接口签名</div>
        <pre
          class="code-block"
        ><code>function deleteUser(id: number): Promise&lt;void&gt;</code></pre>
      </div>
      <div class="api-section">
        <div class="section-label">请求参数</div>
        <el-table :data="deleteUserParams" stripe border size="small" class="param-table">
          <el-table-column prop="name" label="参数名" width="140" />
          <el-table-column prop="type" label="类型" width="120">
            <template #default="{ row }">
              <code class="inline-code">{{ row.type }}</code>
            </template>
          </el-table-column>
          <el-table-column prop="required" label="必填" width="80" align="center">
            <template #default="{ row }">
              <el-tag v-if="row.required" type="danger" size="small">是</el-tag>
              <el-tag v-else type="info" size="small">否</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="desc" label="说明" />
        </el-table>
      </div>
      <div class="api-section">
        <div class="section-label">返回说明</div>
        <p class="api-desc">
          成功返回 <code class="inline-code">void</code>，删除为不可逆操作，请前端配合二次确认。
        </p>
      </div>
    </el-card>

    <!-- 类型定义 -->
    <el-card shadow="never" class="api-card type-def-card">
      <template #header>
        <div class="card-header">
          <span class="api-name">类型定义</span>
        </div>
      </template>
      <pre class="code-block large"><code>{{ typeDefinitions }}</code></pre>
    </el-card>

    <!-- 使用示例 -->
    <el-card shadow="never" class="api-card">
      <template #header>
        <div class="card-header">
          <span class="api-name">使用示例</span>
        </div>
      </template>
      <pre class="code-block large"><code>{{ usageExample }}</code></pre>
    </el-card>
  </div>
</template>

<script setup lang="ts">
const loginParams = [
  { name: 'username', type: 'string', required: true, desc: '登录用户名' },
  { name: 'password', type: 'string', required: true, desc: '登录密码' },
]

const changePasswordParams = [
  { name: 'oldPassword', type: 'string', required: true, desc: '旧密码' },
  { name: 'newPassword', type: 'string', required: true, desc: '新密码' },
]

const userListParams = [
  { name: 'keyword', type: 'string', required: false, desc: '搜索关键字（用户名/昵称/邮箱）' },
  { name: 'role', type: 'string', required: false, desc: '按角色筛选，如 admin / user / test' },
  { name: 'status', type: 'string', required: false, desc: '按状态筛选，active 或 inactive' },
  { name: 'page', type: 'number', required: false, desc: '当前页码，默认 1' },
  { name: 'pageSize', type: 'number', required: false, desc: '每页条数，默认 10' },
]

const updateUserParams = [
  { name: 'id', type: 'number', required: true, desc: '用户 ID（路径参数）' },
  { name: 'data', type: 'object', required: true, desc: '用户数据（可部分更新）' },
]

const deleteUserParams = [{ name: 'id', type: 'number', required: true, desc: '要删除的用户 ID' }]

const typeDefinitions = `interface LoginParams {
  username: string
  password: string
}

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
}`

const usageExample = `import { login, getUserList, createUser, updateUser, deleteUser } from '@/api/user'

// 登录
const res = await login({ username: 'admin', password: '123456' })
console.log(res.token)

// 获取用户列表（带分页）
const { list, total } = await getUserList({
  keyword: '张',
  role: 'admin',
  status: 'active',
  page: 1,
  pageSize: 10
})

// 新增用户
const newUser = await createUser({
  username: 'zhangsan',
  nickname: '张三',
  email: 'zhangsan@example.com',
  phone: '13800138000',
  role: 'user',
  status: 'active'
})

// 更新用户
await updateUser(1, { nickname: '张三三', status: 'inactive' })

// 删除用户
await deleteUser(1)`
</script>

<style scoped lang="scss">
.user-api-docs {
  padding: 24px;
  max-width: 1100px;
  margin: 0 auto;
}

.page-title {
  font-family: var(--heading);
  font-size: 28px;
  font-weight: 700;
  color: var(--text-h);
  margin-bottom: 24px;
  text-align: center;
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

  :deep(.el-card__body) {
    padding: 20px;
  }
}

.type-def-card {
  margin-top: 8px;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.api-name {
  font-family: var(--heading);
  font-size: 18px;
  font-weight: 600;
  color: var(--text-h);
}

.api-section {
  margin-bottom: 18px;

  &:last-child {
    margin-bottom: 0;
  }
}

.section-label {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-h);
  margin-bottom: 10px;
  padding-left: 8px;
  border-left: 3px solid var(--accent);
}

.api-desc {
  font-size: 14px;
  line-height: 1.7;
  color: var(--text);
  margin: 0;
}

.code-block {
  background: var(--code-bg);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 14px 18px;
  margin: 0;
  overflow-x: auto;
  font-family: var(--mono);
  font-size: 13px;
  line-height: 1.6;
  color: var(--text-h);

  &.large {
    padding: 18px 22px;
    font-size: 13.5px;
  }
}

.inline-code {
  font-family: var(--mono);
  font-size: 12.5px;
  background: var(--code-bg);
  border: 1px solid var(--border);
  border-radius: 4px;
  padding: 1px 5px;
  color: var(--accent);
}

.param-table {
  :deep(.el-table__header-wrapper th) {
    background: var(--accent-bg);
    color: var(--text-h);
    font-weight: 600;
  }

  :deep(.el-table__row) {
    background: var(--panel-bg);
  }

  :deep(.el-table__row:hover > td) {
    background: var(--accent-bg) !important;
  }
}
</style>
