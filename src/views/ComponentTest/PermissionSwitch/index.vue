<template>
  <div class="permission-switch-page">
    <div class="page-header">
      <h2 class="page-title">权限切换演示</h2>
      <p class="page-desc">
        点击下方按钮切换不同用户身份，模拟不同用户登录系统的效果。切换后会影响整个系统的菜单显示和按钮权限。
      </p>
    </div>

    <!-- 当前登录用户 -->
    <el-card shadow="never" class="section-card">
      <template #header>
        <span class="card-title">当前登录用户</span>
      </template>
      <div class="user-info">
        <div class="info-row">
          <span class="info-label">用户名:</span>
          <span class="info-value">{{ userStore.userInfo?.username || '-' }}</span>
        </div>
        <div class="info-row">
          <span class="info-label">角色:</span>
          <el-tag :type="currentRoleTag.type" size="small">{{ currentRoleTag.label }}</el-tag>
        </div>
        <div class="info-row">
          <span class="info-label">权限码:</span>
          <el-tag type="info" size="small">{{ currentRoleTag.code }}</el-tag>
        </div>
      </div>
    </el-card>

    <!-- 账号切换 -->
    <el-card shadow="never" class="section-card">
      <template #header>
        <span class="card-title">账号切换</span>
      </template>
      <el-row :gutter="16">
        <el-col v-for="role in roleList" :key="role.key" :xs="24" :sm="8">
          <div class="role-card" :class="{ active: isCurrentRole(role.key) }">
            <h3 class="role-name">{{ role.name }}</h3>
            <p class="role-desc">{{ role.desc }}</p>
            <div class="role-detail">
              <div class="detail-item">
                <span class="detail-label">用户名:</span>
                <span class="detail-value">{{ role.username }}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">角色:</span>
                <span class="detail-value">{{ role.roleCode }}</span>
              </div>
            </div>
            <div class="role-action">
              <el-button
                v-if="!isCurrentRole(role.key)"
                type="primary"
                size="default"
                @click="switchRole(role)"
              >
                切换到此角色
              </el-button>
              <el-tag v-else type="success" effect="dark" class="current-tag">当前用户</el-tag>
            </div>
          </div>
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useUserStore } from '@/store/user'
import { resetDynamicRoutes } from '@/router/guard'
import { ElMessage } from 'element-plus'

const userStore = useUserStore()

interface RoleItem {
  key: string
  name: string
  desc: string
  username: string
  roleCode: string
  permissionCode: string
  roles: string[]
  nickname: string
}

const roleList: RoleItem[] = [
  {
    key: 'admin',
    name: '管理员',
    desc: '拥有管理权限，可以管理用户和部分系统设置',
    username: 'Admin',
    roleCode: 'R_ADMIN',
    permissionCode: 'B_CODE2',
    roles: ['admin'],
    nickname: '管理员',
  },
  {
    key: 'user',
    name: '普通用户',
    desc: '普通用户权限，只能访问基础功能模块',
    username: 'User',
    roleCode: 'R_USER',
    permissionCode: 'B_CODE3',
    roles: ['user'],
    nickname: '普通用户',
  },
  {
    key: 'test',
    name: '测试用户',
    desc: '测试环境权限，可以访问测试相关功能模块',
    username: 'Test',
    roleCode: 'R_TEST',
    permissionCode: 'B_CODE4',
    roles: ['test'],
    nickname: '测试用户',
  },
]

const currentRoleKey = computed(() => {
  const roles = userStore.userInfo?.roles || []
  if (roles.includes('admin')) return 'admin'
  if (roles.includes('test')) return 'test'
  if (roles.includes('user')) return 'user'
  return 'user'
})

const currentRoleTag = computed(() => {
  const key = currentRoleKey.value
  const map: Record<string, { label: string; type: 'success' | 'warning' | 'info'; code: string }> =
    {
      admin: { label: '管理员', type: 'success', code: 'B_CODE2' },
      user: { label: '普通用户', type: 'info', code: 'B_CODE3' },
      test: { label: '测试用户', type: 'warning', code: 'B_CODE4' },
    }
  return map[key] || map.user
})

function isCurrentRole(key: string) {
  return currentRoleKey.value === key
}

function switchRole(role: RoleItem) {
  // 更新用户信息
  userStore.setUserInfo({
    id: String(Date.now()),
    username: role.username,
    nickname: role.nickname,
    avatar: '',
    email: `${role.username.toLowerCase()}@example.com`,
    phone: '',
    roles: role.roles,
    permissions: role.roles.includes('admin') ? ['*'] : [],
  })

  // 重置动态路由状态，下次导航时会重新加载菜单
  resetDynamicRoutes()

  ElMessage.success(`已切换到「${role.name}」角色，即将刷新页面`)

  // 刷新页面以重新加载动态路由和菜单
  setTimeout(() => {
    window.location.reload()
  }, 800)
}
</script>

<style scoped lang="scss">
.page-header {
  margin-bottom: 20px;

  .page-title {
    margin: 0 0 8px;
    font-size: 20px;
    font-weight: 600;
    color: var(--text-h);
  }

  .page-desc {
    margin: 0;
    font-size: 14px;
    color: var(--text);
  }
}

.section-card {
  margin-bottom: 16px;
  border-radius: 8px;
  padding-bottom: 32px;

  :deep(.el-card__header) {
    padding: 14px 20px;
    border-bottom: 1px solid var(--border);
  }

  :deep(.el-card__body) {
    padding: 20px 20px 24px;
    overflow: visible;
  }

  .card-title {
    font-size: 15px;
    font-weight: 600;
    color: var(--text-h);
  }
}

.user-info {
  .info-row {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 8px 0;

    &:first-child {
      padding-top: 0;
    }

    &:last-child {
      padding-bottom: 0;
    }
  }

  .info-label {
    width: 80px;
    font-size: 14px;
    font-weight: 600;
    color: var(--text-h);
    flex-shrink: 0;
  }

  .info-value {
    font-size: 14px;
    color: var(--text);
  }
}

.role-card {
  padding: 16px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--panel-bg);
  transition: all 0.3s;
  height: 100%;
  display: flex;
  flex-direction: column;

  &.active {
    border-color: var(--el-color-primary);
    background: var(--accent-bg);
  }

  &:hover:not(.active) {
    border-color: var(--accent-border);
    cursor: pointer;
  }
}

.role-name {
  margin: 0 0 10px;
  font-size: 16px;
  font-weight: 600;
  color: var(--text-h);
}

.role-desc {
  margin: 0 0 12px;
  font-size: 13px;
  color: var(--text);
  line-height: 1.5;
  flex: 1;
}

.role-detail {
  margin-bottom: 16px;

  .detail-item {
    display: flex;
    gap: 8px;
    font-size: 12px;
    line-height: 1.8;
    color: var(--text);
  }

  .detail-label {
    opacity: 0.8;
  }
}

.role-action {
  display: flex;
  justify-content: flex-end;

  .current-tag {
    font-size: 12px;
  }
}
</style>
