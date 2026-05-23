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
