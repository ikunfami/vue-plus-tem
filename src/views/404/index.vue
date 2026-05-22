<template>
  <div class="not-found-container">
    <div class="not-found-content">
      <h1 class="title">404</h1>
      <p class="desc">抱歉，您访问的页面不存在</p>
      <el-button type="primary" @click="goHome">返回首页</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const goHome = () => {
  router.push('/')
}
</script>

<style scoped lang="scss">
.not-found-container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background: var(--bg);
}

.not-found-content {
  text-align: center;

  .title {
    font-size: 120px;
    font-weight: bold;
    color: var(--text-light);
    margin-bottom: 40px;
  }

  .desc {
    font-size: 18px;
    color: var(--text);
    margin-bottom: 30px;
  }
}
</style>
