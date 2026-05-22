/**
 * 用户 API 使用示例
 *
 * 本文件展示了如何使用对象参数方式调用 API
 */

import { login, logout, getUserInfo } from './index'
import type { LoginParams } from './index'
import { post, get, put, del } from '@/utils/http'

// ============================================
// 核心用法：对象参数（唯一支持的方式）
// ============================================

/**
 * 示例 1: 基本用法
 */

// GET 请求
export function getUserList() {
  return get({
    url: '/users/list',
    config: { apiName: 'user' },
  })
}

// POST 请求
export function createUser(data: unknown) {
  return post({
    url: '/users/create',
    data,
    config: { apiName: 'user' },
  })
}

// PUT 请求
export function updateUser(id: string, data: unknown) {
  return put({
    url: `/users/update/${id}`,
    data,
    config: { apiName: 'user' },
  })
}

// DELETE 请求
export function deleteUser(id: string) {
  return del({
    url: `/users/delete/${id}`,
    config: { apiName: 'user' },
  })
}

/**
 * 示例 2: 跨服务调用
 */

// 使用 order 服务
export function getOrderList() {
  return get({
    url: '/orders/list',
    config: { apiName: 'order' },
  })
}

// 使用 file 服务上传
export function uploadFile(file: File) {
  const formData = new FormData()
  formData.append('file', file)

  return post({
    url: '/upload',
    data: formData,
    config: {
      apiName: 'file',
      headers: { 'Content-Type': 'multipart/form-data' },
    },
  })
}

// ============================================
// 示例 3: 用户登录
// ============================================

/**
 * 处理用户登录
 */
export async function handleLogin(username: string, password: string) {
  try {
    const params: LoginParams = {
      username,
      password,
    }

    // login 方法内部已经使用了对象参数
    const result = await login(params)

    console.log('登录成功:', result)

    if (result.token) {
      localStorage.setItem('token', result.token)
    }

    if (result.userInfo) {
      localStorage.setItem('userInfo', JSON.stringify(result.userInfo))
    }

    return result
  } catch (error) {
    console.error('登录失败:', error)
    throw error
  }
}

// ============================================
// 示例 4: 退出登录
// ============================================

export async function handleLogout() {
  try {
    await logout()

    localStorage.removeItem('token')
    localStorage.removeItem('userInfo')

    console.log('退出登录成功')
  } catch (error) {
    console.error('退出登录失败:', error)
    localStorage.removeItem('token')
    localStorage.removeItem('userInfo')
    throw error
  }
}

// ============================================
// 示例 5: 获取用户信息
// ============================================

export async function fetchUserInfo() {
  try {
    const userInfo = await getUserInfo()

    console.log('用户信息:', userInfo)
    localStorage.setItem('userInfo', JSON.stringify(userInfo))

    return userInfo
  } catch (error) {
    console.error('获取用户信息失败:', error)
    throw error
  }
}

// ============================================
// 示例 6: 复杂查询
// ============================================

/**
 * 带分页和筛选的查询
 */
export function searchUsers(params: {
  page: number
  size: number
  keyword?: string
  status?: string
}) {
  return get({
    url: '/users/search',
    config: {
      apiName: 'user',
      params, // GET 请求的参数
    },
  })
}

/**
 * 批量操作
 */
export function batchUpdateUsers(userIds: string[], data: unknown) {
  return put({
    url: '/users/batch-update',
    data: {
      userIds,
      ...data,
    },
    config: { apiName: 'user' },
  })
}

// ============================================
// 示例 7: 在 Vue 组件中使用
// ============================================

/*
<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { login } from '@/api/user'
import { get } from '@/utils/http'
import { ElMessage } from 'element-plus'

const router = useRouter()
const loading = ref(false)

const loginForm = ref({
  username: '',
  password: '',
})

// 登录
async function onSubmitLogin() {
  loading.value = true
  
  try {
    await login(loginForm.value)
    ElMessage.success('登录成功')
    router.push('/')
  } catch (error) {
    ElMessage.error('登录失败')
  } finally {
    loading.value = false
  }
}

// 获取订单列表
async function loadOrders() {
  try {
    const orders = await get({
      url: '/orders/list',
      config: { 
        apiName: 'order',
        params: { page: 1, size: 10 }
      }
    })
    console.log('订单列表:', orders)
  } catch (error) {
    ElMessage.error('获取订单失败')
  }
}
</script>

<template>
  <div>
    <el-form :model="loginForm">
      <el-input v-model="loginForm.username" placeholder="用户名" />
      <el-input v-model="loginForm.password" type="password" placeholder="密码" />
      <el-button :loading="loading" @click="onSubmitLogin">登录</el-button>
    </el-form>
    
    <el-button @click="loadOrders">加载订单</el-button>
  </div>
</template>
*/

// ============================================
// 示例 8: 完整的登录流程
// ============================================

export interface LoginResult {
  success: boolean
  message: string
  data?: unknown
}

export async function completeLoginFlow(username: string, password: string): Promise<LoginResult> {
  if (!username || !password) {
    return {
      success: false,
      message: '用户名和密码不能为空',
    }
  }

  try {
    const result = await login({ username, password })

    if (result.token) {
      localStorage.setItem('token', result.token)
    }

    if (!result.userInfo) {
      const userInfo = await getUserInfo()
      localStorage.setItem('userInfo', JSON.stringify(userInfo))
    } else {
      localStorage.setItem('userInfo', JSON.stringify(result.userInfo))
    }

    return {
      success: true,
      message: '登录成功',
      data: result,
    }
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : '登录失败，请稍后重试'

    return {
      success: false,
      message: errorMessage,
    }
  }
}
