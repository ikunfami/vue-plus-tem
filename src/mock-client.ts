import mockData from '../mock/index'

/**
 * 浏览器端 Mock 拦截器
 * 用于在静态部署环境（如 GitHub Pages）中模拟 API 响应
 * 当 VITE_USE_MOCK === 'true' 时启用
 */
function setupClientMock() {
  if (import.meta.env.VITE_USE_MOCK !== 'true') return

  const originalFetch = window.fetch

  window.fetch = async function (
    input: RequestInfo | URL,
    init?: RequestInit
  ): Promise<Response> {
    const urlStr = typeof input === 'string' ? input : input.toString()
    const method = (init?.method || 'GET').toLowerCase()

    // 解析 URL，获取 pathname
    const urlObj = new URL(urlStr, window.location.href)
    let pathname = urlObj.pathname

    // 去掉 base 路径前缀（如 /vue-plus-tem/）
    const base = import.meta.env.BASE_URL || '/'
    if (base !== '/' && pathname.startsWith(base)) {
      pathname = pathname.slice(base.length - 1)
      if (!pathname.startsWith('/')) pathname = '/' + pathname
    }

    // 查找匹配的 mock 规则
    const matched = (mockData as any[]).find((rule: any) => {
      if (rule.method && rule.method.toLowerCase() !== method) {
        return false
      }
      // 支持精确匹配或路径参数匹配（简单实现）
      return pathname === rule.url || pathname.startsWith(rule.url + '/')
    })

    if (!matched) {
      return originalFetch(input, init)
    }

    // 解析 query 参数
    const query: Record<string, any> = {}
    urlObj.searchParams.forEach((value, key) => {
      // 数字类型自动转换
      const num = Number(value)
      query[key] = !isNaN(num) && value !== '' ? num : value
    })

    // 解析 body
    let body: Record<string, any> = {}
    if (init?.body) {
      try {
        const bodyText = init.body.toString()
        body = JSON.parse(bodyText)
      } catch {
        // 不是 JSON，保持空对象
      }
    }

    // 解析 headers
    const headers: Record<string, string> = {}
    if (init?.headers) {
      if (init.headers instanceof Headers) {
        init.headers.forEach((value, key) => {
          headers[key.toLowerCase()] = value
        })
      } else if (Array.isArray(init.headers)) {
        init.headers.forEach(([key, value]: [string, string]) => {
          headers[key.toLowerCase()] = value
        })
      } else {
        Object.entries(init.headers).forEach(([key, value]) => {
          headers[key.toLowerCase()] = String(value)
        })
      }
    }

    // 调用 mock response 函数
    // vite-plugin-mock 的参数签名: { url, body, query, headers }
    const mockResult = matched.response({
      url: query, // 简化：只传 query 作为 url（兼容大部分 mock）
      body,
      query,
      headers,
    })

    // 处理 timeout 延迟
    if (matched.timeout) {
      await new Promise((resolve) => setTimeout(resolve, matched.timeout))
    }

    // 构造 Response 对象
    const responseBody = JSON.stringify(mockResult)
    return new Response(responseBody, {
      status: matched.statusCode || 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
    })
  }

  console.log('[MockClient] 浏览器端 Mock 拦截器已启用')
}

export default setupClientMock
