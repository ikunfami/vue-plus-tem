/**
 * 用户相关 API
 */

import { post, get } from '@/utils/http'
export * from './type'
import type { LoginParams, LoginResponse, UserInfo, SystemUser } from './type'

/**
 * 用户登录
 * @param params 登录参数
 * @returns Promise<LoginResponse>
 */
export function login(params: LoginParams): Promise<LoginResponse> {
  return post<LoginResponse>({
    url: '/auth/login',
    data: params,
  })
}

/**
 * 退出登录
 * @returns Promise<void>
 */
export function logout(): Promise<void> {
  return post<void>({
    url: '/auth/logout',
  })
}

/**
 * 获取当前用户信息
 * @returns Promise<UserInfo>
 */
export function getUserInfo(): Promise<UserInfo> {
  return get<UserInfo>({
    url: '/auth/info',
  })
}

/**
 * 刷新 Token
 * @returns Promise<{ token: string }>
 */
export function refreshToken(): Promise<{ token: string }> {
  return post<{ token: string }>({
    url: '/auth/refresh-token',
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
  })
}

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
  return get<{ code: number; message: string; data: { list: SystemUser[]; total: number } }>({
    url: '/user/list',
    config: { params },
  }).then((res) => res.data)
}

/**
 * 新增用户
 */
export function createUser(data: Omit<SystemUser, 'id' | 'createTime'>): Promise<SystemUser> {
  return post<{ code: number; message: string; data: SystemUser }>({
    url: '/user/create',
    data,
  }).then((res) => res.data)
}

/**
 * 更新用户
 */
export function updateUser(
  id: number,
  data: Partial<Omit<SystemUser, 'id' | 'createTime'>>
): Promise<SystemUser> {
  return post<{ code: number; message: string; data: SystemUser }>({
    url: '/user/update',
    data: { id, ...data },
  }).then((res) => res.data)
}

/**
 * 删除用户
 */
export function deleteUser(id: number): Promise<void> {
  return post<{ code: number; message: string }>({
    url: '/user/delete',
    data: { id },
  }).then(() => undefined)
}
