import axios, {
  type AxiosInstance,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios'
import { getHttpMessage } from './httpCode'
import { showRequestLoading, hideRequestLoading } from './loading'
import { msgError } from './message'
import { config, getApiConfig } from '@/config'
import type { AxiosRequestConfig } from 'axios'

/**
 * 请求配置接口
 */
export interface RequestOptions {
  /** 请求 URL */
  url: string
  /** 请求数据（POST/PUT） */
  data?: unknown
  /** 请求配置 */
  config?: AxiosRequestConfig
}

/**
 * 创建统一的 Axios 实例
 */
const request: AxiosInstance = axios.create({
  baseURL: config.api.main.baseURL,
  timeout: config.api.main.timeout,
  headers: {
    'Content-Type': 'application/json',
  },
})

/**
 * 请求拦截器
 * 1. 根据 apiName 动态切换 baseURL 和 timeout
 * 2. 按需显示请求 loading
 * 3. 自动注入 Bearer Token
 */
request.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // 从请求配置中获取 apiName，默认为 'main'
    const apiName = (config as any).apiName || 'main'
    const apiConfig = getApiConfig(apiName)

    // 动态设置 baseURL 和 timeout
    config.baseURL = apiConfig.baseURL
    config.timeout = apiConfig.timeout

    // 显示加载动画
    if (apiConfig.enableLoading) {
      showRequestLoading()
    }

    // 添加 Token
    const token = localStorage.getItem('token')
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error) => {
    hideRequestLoading()
    return Promise.reject(error)
  }
)

/**
 * 响应拦截器
 * 1. 关闭请求 loading
 * 2. 直接返回 response.data
 * 3. 错误时弹出消息提示
 */
request.interceptors.response.use(
  (response: AxiosResponse) => {
    hideRequestLoading()
    return response.data
  },
  (error) => {
    hideRequestLoading()
    const status = error.response?.status
    const message =
      error.response?.data?.message || getHttpMessage(status) || error.message || '请求失败'
    msgError(message)
    return Promise.reject(error)
  }
)

export default request

/**
 * 扩展 AxiosRequestConfig，支持 apiName 参数
 */
declare module 'axios' {
  interface AxiosRequestConfig {
    apiName?: string
  }
}
