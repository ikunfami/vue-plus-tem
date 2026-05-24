/**
 * HTTP 状态码映射表与错误消息处理
 */

/** HTTP 状态码对应的中文错误描述 */
export const httpCodeMap: Record<number, string> = {
  400: '请求错误',
  401: '未授权，请重新登录',
  403: '拒绝访问',
  404: '请求地址出错',
  408: '请求超时',
  500: '服务器内部错误',
  501: '服务未实现',
  502: '网关错误',
  503: '服务不可用',
  504: '网关超时',
  505: 'HTTP版本不受支持',
}

/**
 * 根据 HTTP 状态码获取友好的错误提示
 * @param status - HTTP 状态码
 * @returns 对应的中文错误描述，未知状态码返回 "未知错误(status)"
 */
export function getHttpMessage(status?: number) {
  if (!status) return '网络异常'
  return httpCodeMap[status] || `未知错误(${status})`
}
