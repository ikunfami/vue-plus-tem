<template>
  <div class="admin-home">
    <!-- 欢迎卡片 -->
    <el-card shadow="never" class="welcome-card">
      <div class="welcome-body">
        <div class="welcome-info">
          <h2>{{ $t('home.welcomeBack') }}</h2>
          <p>{{ $t('home.accessDesc') }}</p>
          <div class="welcome-actions">
            <el-button type="primary" @click="$router.push('/system/user')">
              {{ $t('home.enterUserManage') }}
            </el-button>
            <el-button @click="$router.push('/dashboard/analysis')">
              {{ $t('home.viewDataReport') }}
            </el-button>
          </div>
        </div>
        <el-icon :size="80" color="var(--accent)"><Monitor /></el-icon>
      </div>
    </el-card>

    <!-- 统计卡片 -->
    <el-row :gutter="16" class="stat-row">
      <el-col :xs="24" :sm="12" :lg="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-content">
            <div>
              <div class="stat-label">{{ $t('home.totalUsers') }}</div>
              <div class="stat-value">1,284</div>
            </div>
            <div class="stat-icon" style="background: #409eff20; color: #409eff">
              <el-icon :size="24"><UserFilled /></el-icon>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="12" :lg="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-content">
            <div>
              <div class="stat-label">{{ $t('home.todayOrders') }}</div>
              <div class="stat-value">568</div>
            </div>
            <div class="stat-icon" style="background: #67c23a20; color: #67c23a">
              <el-icon :size="24"><ShoppingCart /></el-icon>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="12" :lg="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-content">
            <div>
              <div class="stat-label">{{ $t('home.productCount') }}</div>
              <div class="stat-value">3,420</div>
            </div>
            <div class="stat-icon" style="background: #e6a23c20; color: #e6a23c">
              <el-icon :size="24"><Goods /></el-icon>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="12" :lg="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-content">
            <div>
              <div class="stat-label">{{ $t('home.systemMessages') }}</div>
              <div class="stat-value">12</div>
            </div>
            <div class="stat-icon" style="background: #f56c6c20; color: #f56c6c">
              <el-icon :size="24"><Bell /></el-icon>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 快捷入口 + 动态 -->
    <el-row :gutter="16" class="bottom-row">
      <el-col :xs="24" :md="16">
        <el-card shadow="never" class="section-card">
          <template #header>
            <span class="card-title">快捷入口</span>
          </template>
          <div class="quick-grid">
            <div
              v-for="item in quickLinks"
              :key="item.name"
              class="quick-item"
              @click="$router.push(item.path)"
            >
              <div class="quick-icon" :style="{ background: item.bgColor, color: item.color }">
                <el-icon :size="22">
                  <component :is="item.icon" />
                </el-icon>
              </div>
              <span class="quick-name">{{ item.name }}</span>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :md="8">
        <el-card shadow="never" class="section-card">
          <template #header>
            <span class="card-title">系统公告</span>
          </template>
          <div class="notice-list">
            <div v-for="(notice, index) in notices" :key="index" class="notice-item">
              <el-tag :type="notice.type" size="small">{{ notice.tag }}</el-tag>
              <span class="notice-text">{{ notice.text }}</span>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import {
  Monitor,
  UserFilled,
  ShoppingCart,
  Goods,
  Bell,
  Setting,
  User,
  Document,
  TrendCharts,
  OfficeBuilding,
} from '@element-plus/icons-vue'

const quickLinks = [
  { name: '用户管理', path: '/system/user', icon: User, bgColor: '#409eff20', color: '#409eff' },
  { name: '角色管理', path: '/system/role', icon: Setting, bgColor: '#67c23a20', color: '#67c23a' },
  { name: '商品列表', path: '/product/list', icon: Goods, bgColor: '#e6a23c20', color: '#e6a23c' },
  {
    name: '订单列表',
    path: '/order/list',
    icon: ShoppingCart,
    bgColor: '#f56c6c20',
    color: '#f56c6c',
  },
  {
    name: '数据统计',
    path: '/dashboard/analysis',
    icon: TrendCharts,
    bgColor: '#13c2c220',
    color: '#13c2c2',
  },
  {
    name: '部门管理',
    path: '/system/dept',
    icon: OfficeBuilding,
    bgColor: '#722ed120',
    color: '#722ed1',
  },
  {
    name: '操作日志',
    path: '/system/log/operation',
    icon: Document,
    bgColor: '#eb2f9620',
    color: '#eb2f96',
  },
  {
    name: '个人设置',
    path: '/profile/settings',
    icon: UserFilled,
    bgColor: '#1890ff20',
    color: '#1890ff',
  },
]

const notices = [
  { tag: '新功能', type: 'success' as const, text: '系统新增权限切换演示功能' },
  { tag: '优化', type: 'primary' as const, text: '工作台界面已全新升级' },
  { tag: '修复', type: 'warning' as const, text: '修复部分暗色主题样式问题' },
  { tag: '通知', type: 'info' as const, text: '系统将于本周日凌晨进行例行维护' },
]
</script>

<style scoped lang="scss">
.welcome-card {
  margin-bottom: 16px;
  border-radius: 8px;

  :deep(.el-card__body) {
    padding: 24px;
  }
}

.welcome-body {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.welcome-info {
  h2 {
    margin: 0 0 8px;
    font-size: 20px;
    color: var(--text-h);
  }

  p {
    margin: 0 0 16px;
    font-size: 14px;
    color: var(--text);
    line-height: 1.5;
  }
}

.welcome-actions {
  display: flex;
  gap: 12px;
}

.stat-row {
  margin-bottom: 16px;
}

.stat-card {
  margin-bottom: 16px;
  border-radius: 8px;

  :deep(.el-card__body) {
    padding: 16px 20px;
  }
}

.stat-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.stat-label {
  font-size: 13px;
  color: var(--text);
  margin-bottom: 6px;
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-h);
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.bottom-row {
  .el-col {
    margin-bottom: 0;
  }
}

.section-card {
  margin-bottom: 16px;
  border-radius: 8px;

  :deep(.el-card__header) {
    padding: 14px 20px;
    border-bottom: 1px solid var(--border);
  }

  :deep(.el-card__body) {
    padding: 16px 20px;
  }

  .card-title {
    font-size: 15px;
    font-weight: 600;
    color: var(--text-h);
  }
}

.quick-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.quick-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 16px 8px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
  border: 1px solid transparent;

  &:hover {
    background: var(--accent-bg);
    border-color: var(--accent-border);
  }
}

.quick-icon {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
}

.quick-name {
  font-size: 13px;
  color: var(--text);
}

.notice-list {
  .notice-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 0;
    border-bottom: 1px solid var(--border);

    &:last-child {
      border-bottom: none;
    }
  }
}

.notice-text {
  font-size: 13px;
  color: var(--text);
  line-height: 1.4;
}
</style>
