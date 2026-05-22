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
