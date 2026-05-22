<template>
  <div class="role-home">
    <el-card shadow="never" class="welcome-card">
      <h2>{{ $t('userHome.welcomeBack', { nickname }) }}</h2>
      <p>{{ $t('userHome.accessDesc') }}</p>
      <el-button type="primary" @click="$router.push('/product/list')">{{
        $t('userHome.browseProducts')
      }}</el-button>
      <el-button @click="$router.push('/order/list')">{{ $t('userHome.myOrders') }}</el-button>
    </el-card>

    <el-row :gutter="20" class="quick-links">
      <el-col :span="12">
        <el-card shadow="hover">
          <template #header>{{ $t('userHome.recentViews') }}</template>
          <el-empty :description="$t('userHome.noRecentViews')" :image-size="80" />
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card shadow="hover">
          <template #header>{{ $t('userHome.pendingOrders') }}</template>
          <el-empty :description="$t('userHome.noPendingOrders')" :image-size="80" />
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { useUserStore } from '@/store/user'
const userStore = useUserStore()
const nickname = userStore.userInfo?.nickname || 'User'
</script>

<style scoped lang="scss">
.role-home {
  padding: 20px;
}

.welcome-card {
  h2 {
    margin-top: 0;
    color: var(--text-h);
  }

  p {
    color: var(--text);
    margin-bottom: 16px;
  }
}

.quick-links {
  margin-top: 20px;
}
</style>
