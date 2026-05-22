<template>
  <div class="user-home">
    <!-- 欢迎卡片 -->
    <el-card shadow="never" class="welcome-card">
      <div class="welcome-body">
        <div class="welcome-info">
          <h2>{{ $t('userHome.welcomeBack', { nickname }) }}</h2>
          <p>{{ $t('userHome.accessDesc') }}</p>
          <div class="welcome-actions">
            <el-button type="primary" @click="$router.push('/product/list')">
              {{ $t('userHome.browseProducts') }}
            </el-button>
            <el-button @click="$router.push('/order/list')">
              {{ $t('userHome.myOrders') }}
            </el-button>
          </div>
        </div>
        <el-icon :size="80" color="var(--accent)"><ShoppingBag /></el-icon>
      </div>
    </el-card>

    <!-- 快捷入口 -->
    <el-row :gutter="16" class="middle-row">
      <el-col :xs="24" :sm="12">
        <el-card shadow="hover" class="feature-card">
          <template #header>
            <span class="card-title">{{ $t('userHome.recentViews') }}</span>
          </template>
          <el-empty :description="$t('userHome.noRecentViews')" :image-size="80" />
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="12">
        <el-card shadow="hover" class="feature-card">
          <template #header>
            <span class="card-title">{{ $t('userHome.pendingOrders') }}</span>
          </template>
          <el-empty :description="$t('userHome.noPendingOrders')" :image-size="80" />
        </el-card>
      </el-col>
    </el-row>

    <!-- 推荐商品 -->
    <el-card shadow="never" class="section-card">
      <template #header>
        <span class="card-title">热门推荐</span>
      </template>
      <el-row :gutter="16">
        <el-col v-for="(product, index) in products" :key="index" :xs="12" :sm="8" :md="6">
          <div class="product-item">
            <div class="product-img">
              <el-icon :size="32" color="var(--text)"><Goods /></el-icon>
            </div>
            <div class="product-name">{{ product.name }}</div>
            <div class="product-price">{{ product.price }}</div>
          </div>
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { useUserStore } from '@/store/user'
import { ShoppingBag, Goods } from '@element-plus/icons-vue'

const userStore = useUserStore()
const nickname = userStore.userInfo?.nickname || 'User'

const products = [
  { name: '无线蓝牙耳机', price: '¥299' },
  { name: '智能手表', price: '¥899' },
  { name: '便携充电宝', price: '¥129' },
  { name: '机械键盘', price: '¥459' },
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

.middle-row {
  margin-bottom: 16px;
}

.feature-card {
  margin-bottom: 16px;
  border-radius: 8px;

  :deep(.el-card__header) {
    padding: 14px 20px;
    border-bottom: 1px solid var(--border);
  }

  :deep(.el-card__body) {
    padding: 20px;
  }

  .card-title {
    font-size: 15px;
    font-weight: 600;
    color: var(--text-h);
  }
}

.section-card {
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

.product-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px;
  margin-bottom: 12px;
  border-radius: 8px;
  border: 1px solid var(--border);
  transition: all 0.3s;
  cursor: pointer;

  &:hover {
    box-shadow: var(--shadow);
    border-color: var(--accent-border);
  }
}

.product-img {
  width: 60px;
  height: 60px;
  border-radius: 8px;
  background: var(--accent-bg);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 10px;
}

.product-name {
  font-size: 13px;
  color: var(--text-h);
  margin-bottom: 4px;
  text-align: center;
}

.product-price {
  font-size: 14px;
  font-weight: 600;
  color: var(--el-color-primary);
}
</style>
