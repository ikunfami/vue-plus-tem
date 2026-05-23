/**
 * 用户相关 API
 */

import { post, get } from '@/utils/http'

/**
 * 登录接口参数
 */
export interface LoginParams {
  username: string
  password: string
  [key: string]: unknown
}

/**
 * 登录响应数据
 */
export interface LoginResponse {
  token: string
  userInfo?: {
    id: string | number
    username: string
    nickname?: string
    avatar?: string
    email?: string
    phone?: string
    [key: string]: unknown
  }
  [key: string]: unknown
}

/**
 * 用户信息
 */
export interface UserInfo {
  id: string | number
  username: string
  nickname?: string
  avatar?: string
  email?: string
  phone?: string
  roles?: string[]
  permissions?: string[]
  [key: string]: unknown
}

/**
 * 用户登录
 * @param params 登录参数
 * @returns Promise<LoginResponse>
 */
export function login(params: LoginParams): Promise<LoginResponse> {
  return post<LoginResponse>({
    url: '/auth/login',
    data: params,
    config: { apiName: 'user' },
  })
}

/**
 * 退出登录
 * @returns Promise<void>
 */
export function logout(): Promise<void> {
  return post<void>({
    url: '/auth/logout',
    config: { apiName: 'user' },
  })
}

/**
 * 获取当前用户信息
 * @returns Promise<UserInfo>
 */
export function getUserInfo(): Promise<UserInfo> {
  return get<UserInfo>({
    url: '/auth/info',
    config: { apiName: 'user' },
  })
}

/**
 * 刷新 Token
 * @returns Promise<{ token: string }>
 */
export function refreshToken(): Promise<{ token: string }> {
  return post<{ token: string }>({
    url: '/auth/refresh-token',
    config: { apiName: 'user' },
  })
}

/**
 * 修改密码
 * @param data 包含旧密码和新密码
 * @returns Promise<void>
 */
export function changePassword(data: { oldPassword: string; newPassword: string }): Promise<void> {
  return post<void>({
    url: '/auth/change-password',
    data,
    config: { apiName: 'user' },
  })
}

/**
 * 系统用户项
 */
export interface SystemUser {
  id: number
  username: string
  nickname: string
  email: string
  phone: string
  role: string
  status: 'active' | 'inactive'
  createTime: string
  avatar?: string
}

let mockUserId = 6

const mockUserList: SystemUser[] = [
  {
    id: 1,
    username: 'admin',
    nickname: '管理员',
    email: 'admin@example.com',
    phone: '13800138000',
    role: 'admin',
    status: 'active',
    createTime: '2026-01-15 09:30:00',
  },
  {
    id: 2,
    username: 'zhangsan',
    nickname: '张三',
    email: 'zhangsan@example.com',
    phone: '13800138001',
    role: 'user',
    status: 'active',
    createTime: '2026-02-10 14:20:00',
  },
  {
    id: 3,
    username: 'lisi',
    nickname: '李四',
    email: 'lisi@example.com',
    phone: '13800138002',
    role: 'user',
    status: 'inactive',
    createTime: '2026-03-05 11:00:00',
  },
  {
    id: 4,
    username: 'wangwu',
    nickname: '王五',
    email: 'wangwu@example.com',
    phone: '13800138003',
    role: 'test',
    status: 'active',
    createTime: '2026-04-12 16:45:00',
  },
  {
    id: 5,
    username: 'zhaoliu',
    nickname: '赵六',
    email: 'zhaoliu@example.com',
    phone: '13800138004',
    role: 'user',
    status: 'active',
    createTime: '2026-05-01 08:15:00',
  },
]

/**
 * 获取用户列表
 */
export function getUserList(params?: {
  keyword?: string
  role?: string
  status?: string
  page?: number
  pageSize?: number
}): Promise<{ list: SystemUser[]; total: number }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let list = [...mockUserList]
      if (params?.keyword) {
        const k = params.keyword.toLowerCase()
        list = list.filter(
          (u) =>
            u.username.toLowerCase().includes(k) ||
            u.nickname.includes(k) ||
            u.email.toLowerCase().includes(k)
        )
      }
      if (params?.role) {
        list = list.filter((u) => u.role === params.role)
      }
      if (params?.status) {
        list = list.filter((u) => u.status === params.status)
      }
      const total = list.length
      const page = params?.page || 1
      const pageSize = params?.pageSize || 10
      const start = (page - 1) * pageSize
      list = list.slice(start, start + pageSize)
      resolve({ list, total })
    }, 300)
  })
}

/**
 * 新增用户
 */
export function createUser(data: Omit<SystemUser, 'id' | 'createTime'>): Promise<SystemUser> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const user: SystemUser = {
        ...data,
        id: mockUserId++,
        createTime: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
      }
      mockUserList.unshift(user)
      resolve(user)
    }, 300)
  })
}

/**
 * 更新用户
 */
export function updateUser(
  id: number,
  data: Partial<Omit<SystemUser, 'id' | 'createTime'>>
): Promise<SystemUser> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const idx = mockUserList.findIndex((u) => u.id === id)
      if (idx === -1) return reject(new Error('用户不存在'))
      mockUserList[idx] = { ...mockUserList[idx], ...data }
      resolve(mockUserList[idx])
    }, 300)
  })
}

/**
 * 删除用户
 */
export function deleteUser(id: number): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const idx = mockUserList.findIndex((u) => u.id === id)
      if (idx === -1) return reject(new Error('用户不存在'))
      mockUserList.splice(idx, 1)
      resolve()
    }, 300)
  })
}
