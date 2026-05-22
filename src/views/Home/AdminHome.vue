<template>
  <div class="role-home">
    <el-row :gutter="20">
      <el-col :span="6">
        <el-card shadow="hover">
          <el-statistic :title="$t('home.totalUsers')" :value="128" />
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover">
          <el-statistic :title="$t('home.todayOrders')" :value="56" />
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover">
          <el-statistic :title="$t('home.productCount')" :value="342" />
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover">
          <el-statistic :title="$t('home.systemMessages')" :value="12" />
        </el-card>
      </el-col>
    </el-row>

    <el-card shadow="never" class="welcome-card">
      <h2>{{ $t('home.welcomeBack') }}</h2>
      <p>{{ $t('home.accessDesc') }}</p>
      <el-button type="primary" @click="$router.push('/system/user')">{{
        $t('home.enterUserManage')
      }}</el-button>
      <el-button @click="$router.push('/dashboard/analysis')">{{
        $t('home.viewDataReport')
      }}</el-button>
    </el-card>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped lang="scss">
.role-home {
  padding: 20px;
}

.welcome-card {
  margin-top: 20px;

  h2 {
    margin-top: 0;
    color: var(--text-h);
  }

  p {
    color: var(--text);
    margin-bottom: 16px;
  }
}
</style>
