<template>
  <div class="login-container">
    <!-- 测试账号悬浮按钮 -->
    <div
      v-track="{ event: 'open_test_account', name: '打开测试账号面板' }"
      class="test-account-float"
      @click="dialogVisible = true"
    >
      <el-icon :size="20"><QuestionFilled /></el-icon>
      <span>账号</span>
    </div>

    <!-- 测试账号 Dialog -->
    <el-dialog
      v-model="dialogVisible"
      title="测试账号"
      width="420px"
      align-center
      :close-on-click-modal="true"
    >
      <div class="account-list">
        <div
          v-for="item in accountList"
          :key="item.name"
          v-track="{
            event: 'select_test_account',
            name: '选择测试账号',
            data: { account: item.name, type: item.type },
          }"
          class="account-card"
          @click="fillAccount(item)"
        >
          <div class="account-avatar">
            {{ item.name[0].toUpperCase() }}
          </div>
          <div class="account-info">
            <div class="account-name-row">
              <span class="account-name">{{ item.name }}</span>
              <span class="account-type">{{ item.type }}</span>
            </div>
            <div class="account-desc">{{ item.desc }}</div>
          </div>
          <div class="account-pwd">
            <div class="pwd-label">密码</div>
            <div class="pwd-value">{{ item.pwd }}</div>
          </div>
        </div>
      </div>
      <template #footer>
        <el-button type="primary" @click="dialogVisible = false">知道了</el-button>
      </template>
    </el-dialog>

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
            v-track="{
              event: 'click_login',
              name: '登录按钮',
              data: { username: loginForm.username },
            }"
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
          <el-link
            v-track="{ event: 'go_register', name: '前往注册' }"
            type="primary"
            @click="router.push('/register')"
            >立即注册</el-link
          >
        </div>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { msgError, msgSuccess } from '@/utils/message'
import { useUserStore } from '@/store/user'
import { config } from '@/config'
import { login, getUserInfo } from '@/api'
import { useAppStore } from '@/store'
import { QuestionFilled } from '@element-plus/icons-vue'

import type { FormInstance, FormRules } from 'element-plus'

const accountList = [
  { name: 'admin', pwd: '123456', type: '管理员', desc: '拥有所有权限' },
  { name: 'user', pwd: '123456', type: '普通用户', desc: '标准功能权限' },
  { name: 'test', pwd: '123456', type: '测试账号', desc: '受限体验权限' },
]

const dialogVisible = ref(false)

const fillAccount = (item: (typeof accountList)[0]) => {
  loginForm.username = item.name
  loginForm.password = item.pwd
  dialogVisible.value = false
  msgSuccess(`已切换为 ${item.name} 账号`)
}

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

// 加载状态
const loading = ref(false)

// 表单引用
const loginFormRef = ref<FormInstance>()

// 登录表单数据
const loginForm = reactive({
  username: 'admin',
  password: '123456',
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
    // 第一步：调用登录接口获取 token
    const res = await login({
      username: loginForm.username,
      password: loginForm.password,
    })
    // 保存 token
    userStore.setToken(res.data.token)

    // 第二步：携带 token 请求用户信息
    const userInfo = await getUserInfo()

    // 保存用户信息
    userStore.setUserInfo({
      id: String(userInfo.id ?? '1'),
      username: userInfo.username ?? loginForm.username,
      nickname: userInfo.nickname ?? loginForm.username,
      avatar: userInfo.avatar ?? '',
      email: userInfo.email ?? `${loginForm.username}@example.com`,
      phone: userInfo.phone ?? '',
      roles: userInfo.roles ?? ['user'],
      permissions: userInfo.permissions ?? [],
    })

    msgSuccess('登录成功')

    // 标记本次为新登录，用于首次登录指引
    const appStore = useAppStore()
    appStore.setIsNewLogin(true)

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

.test-account-float {
  position: fixed;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 48px;
  padding: 10px 6px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 8px 0 0 8px;
  box-shadow: -2px 2px 12px rgba(0, 0, 0, 0.15);
  cursor: pointer;
  font-size: 12px;
  color: #667eea;
  font-weight: 500;
  transition: all 0.3s;
  z-index: 100;

  &:hover {
    background: #fff;
    width: 54px;
    color: #764ba2;
  }
}

/* 测试账号卡片 */
.account-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.account-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 8px;
  background: #f5f7fa;
  border: 1px solid #e4e7ed;
  transition: all 0.2s;

  &:hover {
    background: #eef1f6;
    border-color: var(--accent);
    cursor: pointer;
  }
}

.account-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea, #764ba2);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  flex-shrink: 0;
}

.account-info {
  flex: 1;
  min-width: 0;
}

.account-name-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.account-name {
  font-size: 15px;
  font-weight: 600;
  color: #303133;
}

.account-type {
  font-size: 12px;
  padding: 1px 8px;
  border-radius: 4px;
  background: #e6e6ff;
  color: #667eea;
  font-weight: 500;
}

.account-desc {
  font-size: 13px;
  color: #909399;
}

.account-pwd {
  text-align: right;
  flex-shrink: 0;
}

.pwd-label {
  font-size: 12px;
  color: #909399;
  margin-bottom: 2px;
}

.pwd-value {
  font-size: 14px;
  font-weight: 600;
  color: #606266;
  font-family: monospace;
}
</style>
