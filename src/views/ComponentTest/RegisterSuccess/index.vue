<template>
  <div class="page-container">
    <el-card class="register-card">
      <template #header>
        <span>注册演示</span>
      </template>

      <el-form :model="form" label-position="top" class="register-form">
        <el-form-item label="用户名">
          <el-input v-model="form.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="邮箱">
          <el-input v-model="form.email" placeholder="请输入邮箱" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input
            v-model="form.password"
            type="password"
            placeholder="请输入密码"
            show-password
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" :loading="loading" style="width: 100%" @click="handleRegister">
            立即注册
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import confetti from 'canvas-confetti'
import { ElMessageBox } from 'element-plus'

const loading = ref(false)

const form = reactive({
  username: '',
  email: '',
  password: '',
})

function playSmallFireworks() {
  const colors = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff']
  const common = {
    particleCount: 60,
    spread: 55,
    startVelocity: 60,
    origin: { y: 1 } as { x?: number; y?: number },
    colors,
    gravity: 1.2,
    ticks: 150,
  }

  confetti({ ...common, angle: 60, origin: { x: 0.2, y: 1 } })
  setTimeout(() => confetti({ ...common, angle: 120, origin: { x: 0.8, y: 1 } }), 200)
  setTimeout(() => confetti({ ...common, angle: 90, origin: { x: 0.5, y: 1 } }), 400)
}

async function handleRegister() {
  if (!form.username || !form.email || !form.password) {
    ElMessageBox.alert('请填写完整的注册信息', '提示', { type: 'warning' })
    return
  }

  loading.value = true

  // 模拟注册请求
  setTimeout(async () => {
    loading.value = false

    await ElMessageBox.alert(
      `恭喜 ${form.username}，注册成功！\n欢迎加入 VuePlusTest 大家庭。`,
      '注册成功',
      {
        confirmButtonText: '太棒了',
        type: 'success',
        center: true,
      }
    )

    // 弹窗关闭后放个小礼花
    playSmallFireworks()
  }, 1500)
}
</script>

<style scoped lang="scss">
.page-container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: calc(100vh - 140px);
  padding: 20px;
}

.register-card {
  width: 100%;
  max-width: 420px;

  :deep(.el-card__header) {
    font-size: 16px;
    font-weight: 500;
    text-align: center;
    color: var(--text-h);
  }
}

.register-form {
  :deep(.el-form-item__label) {
    color: var(--text-h);
  }
}
</style>
