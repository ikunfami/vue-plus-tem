import request, { type RequestOptions } from './request'

/**
 * GET 请求
 * @param options 请求配置对象 { url, config }
 * @example
 * get({ url: '/users/list', config: { apiName: 'user' } })
 */
export function get<T = unknown>(options: RequestOptions): Promise<T> {
  return request.get<T>(options.url, options.config)
}

/**
 * POST 请求
 * @param options 请求配置对象 { url, data, config }
 * @example
 * post({ url: '/users/create', data: userData, config: { apiName: 'user' } })
 */
export function post<T = unknown>(options: RequestOptions & { data?: unknown }): Promise<T> {
  return request.post<T>(options.url, options.data, options.config)
}

/**
 * PUT 请求
 * @param options 请求配置对象 { url, data, config }
 * @example
 * put({ url: '/users/update', data: userData, config: { apiName: 'user' } })
 */
export function put<T = unknown>(options: RequestOptions & { data?: unknown }): Promise<T> {
  return request.put<T>(options.url, options.data, options.config)
}

/**
 * DELETE 请求
 * @param options 请求配置对象 { url, config }
 * @example
 * del({ url: '/users/delete/1', config: { apiName: 'user' } })
 */
export function del<T = unknown>(options: RequestOptions): Promise<T> {
  return request.delete<T>(options.url, options.config)
}
