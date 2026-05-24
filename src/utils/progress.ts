/**
 * NProgress 风格进度条
 * 纯 DOM 实现，不依赖第三方库
 */

const PROGRESS_ID = 'nprogress'
let timer: ReturnType<typeof setTimeout> | null = null

/**
 * 获取或创建进度条 DOM 元素
 */
function getEl() {
  let el = document.getElementById(PROGRESS_ID)
  if (!el) {
    el = document.createElement('div')
    el.id = PROGRESS_ID
    const bar = document.createElement('div')
    bar.className = 'bar'
    el.appendChild(bar)
    document.body.appendChild(el)
  }
  return el
}

/**
 * 获取进度条内部的 bar 元素
 */
function getBar() {
  return getEl().querySelector('.bar') as HTMLElement
}

/**
 * 进度条自动增长动画
 * 每次增加随机宽度，直到达到 90% 后停止
 */
function trickle() {
  const bar = getBar()
  let width = parseFloat(bar.style.width) || 0
  width += Math.random() * 5 + 2
  if (width > 90) width = 90
  bar.style.width = width + '%'
  timer = setTimeout(trickle, 200)
}

/**
 * 开始显示进度条
 * 从 0% 开始，自动递增直到调用 done()
 */
export function start() {
  const el = getEl()
  const bar = getBar()
  el.style.opacity = '1'
  bar.style.transition = 'none'
  bar.style.width = '0%'
  if (timer) clearTimeout(timer)
  timer = setTimeout(trickle, 100)
}

/**
 * 完成进度条动画
 * 快速填充到 100% 后淡出并重置
 */
export function done() {
  if (timer) clearTimeout(timer)
  const bar = getBar()
  bar.style.transition = 'width 0.2s'
  bar.style.width = '100%'
  const el = getEl()
  setTimeout(() => {
    el.style.opacity = '0'
    setTimeout(() => {
      bar.style.transition = 'none'
      bar.style.width = '0%'
    }, 300)
  }, 250)
}
