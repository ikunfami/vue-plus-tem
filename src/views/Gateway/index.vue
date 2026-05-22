<template>
  <div class="gateway-page">
    <div class="gateway-header">
      <div class="logo">
        <img src="/favicon.svg" alt="logo" />
        <span>{{ config.app.systemName }}</span>
      </div>
      <div class="actions">
        <el-button type="primary" size="large" @click="enterSystem"> 进入系统 </el-button>
      </div>
    </div>

    <div class="gateway-hero">
      <h1>企业级中后台管理系统</h1>
      <p>基于 Vue 3 + TypeScript + Vite + Element Plus 构建</p>
      <div class="hero-actions">
        <el-button type="primary" size="large" @click="enterSystem"> 立即使用 </el-button>
        <el-button size="large" @click="scrollToFeature">了解更多</el-button>
      </div>
    </div>

    <div id="features" class="gateway-features">
      <el-row :gutter="24" justify="center">
        <el-col :xs="24" :sm="12" :md="8">
          <el-card shadow="hover">
            <el-icon :size="40" class="feature-icon"><Monitor /></el-icon>
            <h3>实时监控</h3>
            <p>仪表盘数据一目了然，支持多维度分析</p>
          </el-card>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8">
          <el-card shadow="hover">
            <el-icon :size="40" class="feature-icon"><Setting /></el-icon>
            <h3>系统管理</h3>
            <p>用户、角色、菜单、部门一站式管理</p>
          </el-card>
        </el-col>
        <el-col :xs="24" :sm="12" :md="8">
          <el-card shadow="hover">
            <el-icon :size="40" class="feature-icon"><ShoppingBag /></el-icon>
            <h3>商品与订单</h3>
            <p>完整的商品、分类、品牌、订单生命周期管理</p>
          </el-card>
        </el-col>
      </el-row>
    </div>

    <div class="gateway-footer">
      <p>© {{ new Date().getFullYear() }} {{ config.app.systemName }} All Rights Reserved.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { Monitor, Setting, ShoppingBag } from '@element-plus/icons-vue'
import { config } from '@/config'

const router = useRouter()

const enterSystem = () => {
  router.push('/home')
}

const scrollToFeature = () => {
  document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<style scoped lang="scss">
.gateway-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  display: flex;
  flex-direction: column;
}

.gateway-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 40px;

  .logo {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 20px;
    font-weight: bold;

    img {
      width: 32px;
      height: 32px;
    }
  }
}

.gateway-hero {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 60px 20px;

  h1 {
    font-size: 48px;
    margin-bottom: 16px;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
  }

  p {
    font-size: 18px;
    opacity: 0.9;
    margin-bottom: 32px;
  }

  .hero-actions {
    display: flex;
    gap: 16px;

    .el-button {
      min-width: 120px;
    }
  }
}

.gateway-features {
  padding: 60px 40px;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);

  .el-card {
    text-align: center;
    background: rgba(255, 255, 255, 0.95);
    color: #333;
    border: none;
    transition: transform 0.3s;

    &:hover {
      transform: translateY(-6px);
    }

    .feature-icon {
      color: #aa3bff;
      margin-bottom: 12px;
    }

    h3 {
      margin: 8px 0;
      font-size: 18px;
    }

    p {
      color: #666;
      font-size: 14px;
    }
  }
}

.gateway-footer {
  text-align: center;
  padding: 20px;
  font-size: 14px;
  opacity: 0.8;
}
</style>
