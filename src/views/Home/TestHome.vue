<template>
  <div class="role-home">
    <el-card shadow="never" class="welcome-card">
      <el-alert :title="$t('testHome.testEnv')" type="warning" :closable="false" show-icon />
      <h2>{{ $t('testHome.welcomeBack', { nickname }) }}</h2>
      <p>{{ $t('testHome.accessDesc') }}</p>
      <el-button type="primary" @click="$router.push('/product/list')">{{
        $t('testHome.testProductList')
      }}</el-button>
      <el-button @click="$router.push('/dashboard/workplace')">{{
        $t('testHome.workplace')
      }}</el-button>
    </el-card>

    <el-card shadow="hover" class="notice-card">
      <template #header>{{ $t('testHome.testNotice') }}</template>
      <ul>
        <li>{{ $t('testHome.notice1') }}</li>
        <li>{{ $t('testHome.notice2') }}</li>
        <li>{{ $t('testHome.notice3') }}</li>
      </ul>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { useUserStore } from '@/store/user'
const userStore = useUserStore()
const nickname = userStore.userInfo?.nickname || 'Test'
</script>

<style scoped lang="scss">
.role-home {
  padding: 20px;
}

.welcome-card {
  h2 {
    margin-top: 16px;
    color: var(--text-h);
  }

  p {
    color: var(--text);
    margin-bottom: 16px;
  }
}

.notice-card {
  margin-top: 20px;

  ul {
    margin: 0;
    padding-left: 20px;
    color: var(--text);
    line-height: 2;
  }
}
</style>
