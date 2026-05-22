<template>
  <div class="permission-demo-page">
    <div class="page-header">
      <h2 class="page-title">权限控制演示</h2>
      <p class="page-desc">展示基于角色和权限码的细粒度访问控制，支持实时模拟权限变化。</p>
    </div>

    <!-- 当前身份 -->
    <el-card shadow="never" class="section-card">
      <template #header>
        <span class="card-title">当前身份</span>
      </template>
      <el-descriptions :column="3" border>
        <el-descriptions-item label="用户名">{{
          userStore.userInfo.username || '-'
        }}</el-descriptions-item>
        <el-descriptions-item label="角色">
          <el-space>
            <el-tag v-for="r in userStore.userInfo.roles" :key="r" size="small">{{ r }}</el-tag>
          </el-space>
        </el-descriptions-item>
        <el-descriptions-item label="权限码">
          <el-space wrap>
            <el-tag v-for="p in currentPermissions" :key="p" type="info" size="small">{{
              p
            }}</el-tag>
            <el-tag v-if="currentPermissions.length === 0" type="warning" size="small"
              >无权限</el-tag
            >
          </el-space>
        </el-descriptions-item>
      </el-descriptions>
    </el-card>

    <!-- 角色权限对照 -->
    <el-card shadow="never" class="section-card">
      <template #header>
        <span class="card-title">角色权限对照</span>
      </template>
      <el-table :data="roleTableData" border>
        <el-table-column prop="role" label="角色" width="120" />
        <el-table-column prop="permissions" label="拥有权限">
          <template #default="{ row }">
            <el-space wrap>
              <el-tag v-for="p in row.permissions" :key="p" size="small">{{ p }}</el-tag>
            </el-space>
          </template>
        </el-table-column>
        <el-table-column prop="desc" label="说明" />
      </el-table>
    </el-card>

    <!-- 权限模拟器 -->
    <el-card shadow="never" class="section-card">
      <template #header>
        <span class="card-title">权限模拟器</span>
        <span class="card-subtitle">勾选下方权限可实时看到页面变化</span>
      </template>
      <el-checkbox-group v-model="simulatedPermissions" @change="applySimulatedPermissions">
        <el-checkbox v-for="p in allPermissions" :key="p" :label="p">{{ p }}</el-checkbox>
      </el-checkbox-group>
      <div class="sim-actions">
        <el-button size="small" @click="handleClear">清空权限</el-button>
        <el-button size="small" type="primary" @click="handleGrantAll">赋予全部权限</el-button>
        <el-button size="small" @click="restorePermissions">恢复原始权限</el-button>
      </div>
    </el-card>

    <!-- v-role 指令演示 -->
    <el-card shadow="never" class="section-card">
      <template #header>
        <span class="card-title">v-role 角色指令演示</span>
      </template>
      <el-space wrap>
        <el-button v-role="'admin'" type="danger">admin 可见（v-role）</el-button>
        <el-button v-role="'user'" type="primary">user 可见（v-role）</el-button>
        <el-button v-role="'test'" type="warning">test 可见（v-role）</el-button>
      </el-space>
      <el-alert class="section-alert" type="info" :closable="false" show-icon>
        <template #title>说明：v-role 会根据当前角色显示/隐藏元素（响应式）</template>
      </el-alert>
    </el-card>

    <!-- v-permission 指令演示 -->
    <el-card shadow="never" class="section-card">
      <template #header>
        <span class="card-title">v-permission 权限指令演示</span>
      </template>
      <el-space wrap>
        <el-button v-permission="'user:manage'" type="primary">用户管理（user:manage）</el-button>
        <el-button v-permission="'role:manage'" type="success">角色管理（role:manage）</el-button>
        <el-button v-permission="'menu:manage'" type="warning">菜单管理（menu:manage）</el-button>
        <el-button v-permission="'order:manage'" type="info">订单管理（order:manage）</el-button>
        <el-button v-permission="'product:manage'" type="danger"
          >商品管理（product:manage）</el-button
        >
      </el-space>
      <el-alert class="section-alert" type="info" :closable="false" show-icon>
        <template #title>说明：v-permission 会根据当前权限码显示/隐藏元素（响应式）</template>
      </el-alert>
    </el-card>

    <!-- v-if + hasPermission 演示 -->
    <el-card shadow="never" class="section-card">
      <template #header>
        <span class="card-title">v-if + hasPermission 方式演示</span>
      </template>
      <el-row :gutter="16">
        <el-col :xs="24" :sm="12" :md="8">
          <el-card v-if="hasPerm('user:manage')" shadow="hover">
            <template #header>用户管理模块</template>
            <div>您有 user:manage 权限，因此可以看到此卡片。</div>
          </el-card>
          <el-card v-else shadow="hover" class="disabled-card">
            <template #header>用户管理模块</template>
            <div class="disabled-text">您没有 user:manage 权限</div>
          </el-card>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8">
          <el-card v-if="hasPerm('order:manage')" shadow="hover">
            <template #header>订单管理模块</template>
            <div>您有 order:manage 权限，因此可以看到此卡片。</div>
          </el-card>
          <el-card v-else shadow="hover" class="disabled-card">
            <template #header>订单管理模块</template>
            <div class="disabled-text">您没有 order:manage 权限</div>
          </el-card>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8">
          <el-card v-if="hasPerm('system:config')" shadow="hover">
            <template #header>系统配置模块</template>
            <div>您有 system:config 权限，因此可以看到此卡片。</div>
          </el-card>
          <el-card v-else shadow="hover" class="disabled-card">
            <template #header>系统配置模块</template>
            <div class="disabled-text">您没有 system:config 权限</div>
          </el-card>
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useUserStore } from '@/store/user'

const userStore = useUserStore()

// 所有可用权限
const allPermissions = [
  'user:manage',
  'role:manage',
  'menu:manage',
  'dept:manage',
  'system:config',
  'product:manage',
  'order:manage',
  'statistics:view',
  'log:view',
]

// 组件挂载时的原始权限快照
const originalPermissions = ref<string[]>([...userStore.userInfo.permissions])
const simulatedPermissions = ref<string[]>([...userStore.userInfo.permissions])

// 监听 store 变化（外部切换角色时同步到本地）
watch(
  () => userStore.userInfo.permissions,
  (val) => {
    const sortedVal = [...val].sort()
    const sortedSim = [...simulatedPermissions.value].sort()
    if (JSON.stringify(sortedVal) !== JSON.stringify(sortedSim)) {
      simulatedPermissions.value = [...val]
    }
  },
  { deep: true, immediate: true }
)

// 当前生效的权限
const currentPermissions = computed(() => simulatedPermissions.value)

function hasPerm(permission: string) {
  return userStore.hasPermission(permission) || userStore.hasPermission('*')
}

// 将模拟权限应用到 store（通过事件调用，避免双向 watch 循环）
function applySimulatedPermissions() {
  const sortedVal = [...simulatedPermissions.value].sort()
  const sortedStore = [...userStore.userInfo.permissions].sort()
  if (JSON.stringify(sortedVal) !== JSON.stringify(sortedStore)) {
    userStore.setUserInfo({ permissions: [...simulatedPermissions.value] })
  }
}

function handleClear() {
  simulatedPermissions.value = []
  applySimulatedPermissions()
}

function handleGrantAll() {
  simulatedPermissions.value = [...allPermissions]
  applySimulatedPermissions()
}

function restorePermissions() {
  simulatedPermissions.value = [...originalPermissions.value]
  applySimulatedPermissions()
}

const roleTableData = [
  { role: 'admin', permissions: ['*'], desc: '超级管理员，拥有所有权限' },
  {
    role: 'user',
    permissions: ['user:view', 'product:view', 'order:view'],
    desc: '普通用户，只能查看基础模块',
  },
  { role: 'test', permissions: ['user:view'], desc: '测试用户，权限最小' },
]
</script>

<style scoped lang="scss">
.permission-demo-page {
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

    :deep(.el-card__header) {
      padding: 14px 20px;
      border-bottom: 1px solid var(--border);
    }

    .card-title {
      font-size: 15px;
      font-weight: 600;
      color: var(--text-h);
    }

    .card-subtitle {
      margin-left: 12px;
      font-size: 12px;
      color: var(--text);
      font-weight: 400;
    }
  }

  .sim-actions {
    margin-top: 12px;
  }

  .section-alert {
    margin-top: 12px;
  }

  .disabled-card {
    opacity: 0.6;

    .disabled-text {
      color: var(--el-text-color-placeholder);
    }
  }
}
</style>
