<template>
  <div class="login-container">
    <div class="login-box">
      <div class="login-header">
        <h2>用户登录</h2>
        <p>{{ config.app.systemName }}</p>
      </div>

      <!-- 登录表单 -->
      <el-form
        ref="loginFormRef"
        :model="loginForm"
        :rules="loginRules"
        size="large"
        @keyup.enter="handleLogin"
      >
        <el-form-item>
          <el-select
            v-model="testAccount"
            placeholder="请选择测试账号"
            style="width: 100%"
            clearable
            @change="handleTestAccountChange"
          >
            <el-option label="管理员" value="admin" />
            <el-option label="用户" value="user" />
            <el-option label="测试" value="test" />
          </el-select>
        </el-form-item>

        <el-form-item prop="username">
          <el-input
            v-model="loginForm.username"
            placeholder="请输入用户名"
            prefix-icon="User"
            clearable
          />
        </el-form-item>

        <el-form-item prop="password">
          <el-input
            v-model="loginForm.password"
            type="password"
            placeholder="请输入密码"
            prefix-icon="Lock"
            show-password
            clearable
          />
        </el-form-item>

        <el-form-item>
          <el-checkbox v-model="loginForm.remember">记住我</el-checkbox>
        </el-form-item>

        <el-form-item>
          <el-button
            type="primary"
            size="large"
            style="width: 100%"
            :loading="loading"
            @click="handleLogin"
          >
            登 录
          </el-button>
        </el-form-item>

        <div class="login-footer">
          <span>还没有账号？</span>
          <el-link type="primary" @click="router.push('/register')">立即注册</el-link>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { msgError, msgSuccess } from '@/utils/message'
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '@/store/user'
import { config } from '@/config'

import type { FormInstance, FormRules } from 'element-plus'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

// 加载状态
const loading = ref(false)

// 测试账号选择
const testAccount = ref('')

// 测试账号列表
const testAccounts = [
  { label: '管理员', value: 'admin', password: '123456' },
  { label: '用户', value: 'user', password: '123456' },
  { label: '测试', value: 'test', password: '123456' },
]

// 选择测试账号
const handleTestAccountChange = (value: string) => {
  const account = testAccounts.find((item) => item.value === value)
  if (account) {
    loginForm.username = account.value
    loginForm.password = account.password
  } else {
    loginForm.username = ''
    loginForm.password = ''
  }
}

// 表单引用
const loginFormRef = ref<FormInstance>()

// 登录表单数据
const loginForm = reactive({
  username: '',
  password: '',
  remember: false,
})

// 登录验证规则
const loginRules: FormRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度在 3 到 20 个字符', trigger: 'blur' },
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度在 6 到 20 个字符', trigger: 'blur' },
  ],
}

// 处理登录
const handleLogin = async () => {
  const valid = await loginFormRef.value?.validate()
  if (!valid) return

  loading.value = true
  try {
    // 模拟登录成功，生成模拟 Token
    const mockToken = `mock-token-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`

    // 设置 Token
    userStore.setToken(mockToken)

    // 设置模拟用户信息
    // 根据用户名自动分配角色
    let roles: string[] = ['user'] // 默认普通用户
    let nickname = loginForm.username || '用户'

    if (loginForm.username === 'admin') {
      roles = ['admin']
      nickname = '管理员'
    } else if (loginForm.username === 'test') {
      roles = ['test']
      nickname = '测试用户'
    } else if (loginForm.username.startsWith('user')) {
      roles = ['user']
      nickname = loginForm.username
    }

    userStore.setUserInfo({
      id: '1',
      username: loginForm.username,
      nickname: nickname,
      avatar: '',
      email: `${loginForm.username}@example.com`,
      phone: '',
      roles: roles,
      permissions: roles.includes('admin') ? ['*'] : [],
    })

    msgSuccess('登录成功')

    // 跳转到目标页面或首页
    const redirect = (route.query.redirect as string) || config.routes.homePath
    await router.push(redirect)
  } catch (error: any) {
    console.error('Login error:', error)
    msgError(error.message || '登录失败，请重试')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped lang="scss">
.login-container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.login-box {
  width: 400px;
  padding: 40px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.login-header {
  text-align: center;
  margin-bottom: 30px;

  h2 {
    font-size: 24px;
    color: #333;
    margin-bottom: 10px;
  }

  p {
    font-size: 14px;
    color: #999;
  }
}

.login-footer {
  text-align: center;
  margin-top: 10px;
  font-size: 14px;
  color: #666;

  .el-link {
    margin-left: 5px;
  }
}
</style>
