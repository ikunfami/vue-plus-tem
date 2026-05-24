/**
 * 页面加载动画与请求加载动画
 */

const LOADING_ID = 'app-loading'
let requestCount = 0
let requestLoadingInstance: ReturnType<typeof ElLoading.service> | null = null

/**
 * 获取或创建页面 loading DOM 元素
 */
function getLoadingEl() {
  let el = document.getElementById(LOADING_ID)
  if (!el) {
    el = document.createElement('div')
    el.id = LOADING_ID
    el.innerHTML = '<div class="app-loading-spinner"></div>'
    document.body.appendChild(el)
  }
  return el
}

/**
 * 显示页面 loading 元素
 */
function showLoadingEl() {
  const el = getLoadingEl()
  el.style.display = 'flex'
  el.style.opacity = '1'
}

/**
 * 隐藏页面 loading 元素（带淡出过渡）
 */
function hideLoadingEl() {
  const el = document.getElementById(LOADING_ID)
  if (!el) return
  el.style.opacity = '0'
  setTimeout(() => {
    el.style.display = 'none'
  }, 300)
}

/**
 * 显示页面全局 loading（用于页面初始化）
 */
export function showPageLoading() {
  showLoadingEl()
}

/**
 * 隐藏页面全局 loading
 */
export function hidePageLoading() {
  hideLoadingEl()
}

/**
 * 显示 API 请求 loading（使用 Element Plus Loading 服务）
 * 支持多请求计数，第一个请求打开 loading，最后一个请求关闭
 */
export function showRequestLoading() {
  requestCount++
  if (requestCount === 1) {
    requestLoadingInstance = ElLoading.service({
      lock: true,
      text: '加载中...',
      background: 'rgba(0, 0, 0, 0.35)',
    })
  }
}

/**
 * 隐藏 API 请求 loading
 * 递减计数器，计数归零时才真正关闭 loading
 */
export function hideRequestLoading() {
  requestCount--
  if (requestCount <= 0) {
    requestCount = 0
    requestLoadingInstance?.close()
    requestLoadingInstance = null
  }
}
