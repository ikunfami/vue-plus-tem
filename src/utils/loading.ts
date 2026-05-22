const LOADING_ID = 'app-loading'
let requestCount = 0
let requestLoadingInstance: ReturnType<typeof ElLoading.service> | null = null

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

function showLoadingEl() {
  const el = getLoadingEl()
  el.style.display = 'flex'
  el.style.opacity = '1'
}

function hideLoadingEl() {
  const el = document.getElementById(LOADING_ID)
  if (!el) return
  el.style.opacity = '0'
  setTimeout(() => {
    el.style.display = 'none'
  }, 300)
}

/** 页面加载 loading */
export function showPageLoading() {
  showLoadingEl()
}

export function hidePageLoading() {
  hideLoadingEl()
}

/** API 请求 loading（使用 Element Plus Loading，支持多请求计数） */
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

export function hideRequestLoading() {
  requestCount--
  if (requestCount <= 0) {
    requestCount = 0
    requestLoadingInstance?.close()
    requestLoadingInstance = null
  }
}
