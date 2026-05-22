<template>
  <div class="test-home">
    <!-- 欢迎卡片 -->
    <el-card shadow="never" class="welcome-card">
      <el-alert :title="$t('testHome.testEnv')" type="warning" :closable="false" show-icon />
      <div class="welcome-body">
        <div class="welcome-info">
          <h2>{{ $t('testHome.welcomeBack', { nickname }) }}</h2>
          <p>{{ $t('testHome.accessDesc') }}</p>
          <div class="welcome-actions">
            <el-button type="primary" @click="$router.push('/product/list')">
              {{ $t('testHome.testProductList') }}
            </el-button>
            <el-button @click="$router.push('/dashboard/workplace')">
              {{ $t('testHome.workplace') }}
            </el-button>
          </div>
        </div>
        <el-icon :size="80" color="var(--accent)"><WarnTriangleFilled /></el-icon>
      </div>
    </el-card>

    <!-- 测试须知 + 快捷操作 -->
    <el-row :gutter="16" class="middle-row">
      <el-col :xs="24" :md="12">
        <el-card shadow="never" class="notice-card">
          <template #header>
            <span class="card-title">{{ $t('testHome.testNotice') }}</span>
          </template>
          <ul class="notice-list">
            <li v-for="i in 3" :key="i">
              <el-icon :size="14" color="var(--el-color-warning)"><Warning /></el-icon>
              <span>{{ $t(`testHome.notice${i}`) }}</span>
            </li>
          </ul>
        </el-card>
      </el-col>
      <el-col :xs="24" :md="12">
        <el-card shadow="never" class="link-card">
          <template #header>
            <span class="card-title">测试导航</span>
          </template>
          <div class="link-list">
            <div
              v-for="link in testLinks"
              :key="link.name"
              class="link-item"
              @click="$router.push(link.path)"
            >
              <div class="link-icon" :style="{ background: link.bgColor, color: link.color }">
                <el-icon :size="18">
                  <component :is="link.icon" />
                </el-icon>
              </div>
              <span class="link-name">{{ link.name }}</span>
              <el-icon class="link-arrow"><ArrowRight /></el-icon>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { useUserStore } from '@/store/user'
import {
  WarnTriangleFilled,
  Warning,
  Goods,
  ShoppingCart,
  OfficeBuilding,
  ArrowRight,
} from '@element-plus/icons-vue'

const userStore = useUserStore()
const nickname = userStore.userInfo?.nickname || 'Test'

const testLinks = [
  {
    name: '测试商品列表',
    path: '/product/list',
    icon: Goods,
    bgColor: '#409eff20',
    color: '#409eff',
  },
  {
    name: '测试订单管理',
    path: '/order/list',
    icon: ShoppingCart,
    bgColor: '#67c23a20',
    color: '#67c23a',
  },
  {
    name: '工作台',
    path: '/dashboard/workplace',
    icon: OfficeBuilding,
    bgColor: '#e6a23c20',
    color: '#e6a23c',
  },
]
</script>

<style scoped lang="scss">
.welcome-card {
  margin-bottom: 16px;
  border-radius: 8px;

  :deep(.el-card__body) {
    padding: 20px 24px;
  }

  :deep(.el-alert) {
    margin-bottom: 16px;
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

.middle-row {
  .el-col {
    margin-bottom: 0;
  }
}

.notice-card,
.link-card {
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

.notice-list {
  margin: 0;
  padding: 0;
  list-style: none;

  li {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 0;
    font-size: 13px;
    color: var(--text);
    border-bottom: 1px solid var(--border);

    &:last-child {
      border-bottom: none;
    }
  }
}

.link-list {
  .link-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.3s;
    border: 1px solid transparent;
    margin-bottom: 8px;

    &:last-child {
      margin-bottom: 0;
    }

    &:hover {
      background: var(--accent-bg);
      border-color: var(--accent-border);
    }
  }
}

.link-icon {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.link-name {
  flex: 1;
  font-size: 14px;
  color: var(--text-h);
}

.link-arrow {
  color: var(--text);
}
</style>
