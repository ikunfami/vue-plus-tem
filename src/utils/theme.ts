import { config } from '@/config'

const THEME_KEY = 'vue_plus_theme'

/** 主题模式 */
export type ThemeMode = 'light' | 'dark' | 'auto'

/**
 * 从 localStorage 读取保存的主题模式
 * @returns 当前主题模式，未保存过则返回 'auto'
 */
export function getTheme(): ThemeMode {
  return (localStorage.getItem(THEME_KEY) as ThemeMode) || 'auto'
}

/**
 * 应用主题到 document.documentElement
 * 自动模式会根据系统偏好设置切换
 * @param mode - 要应用的主题模式
 */
export function applyTheme(mode: ThemeMode) {
  const html = document.documentElement
  html.classList.remove('light', 'dark')

  if (mode === 'auto') {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    if (prefersDark) {
      html.classList.add('dark')
    }
  } else {
    html.classList.add(mode)
  }
  applyBackgroundColor()
}

/**
 * 保存主题模式到 localStorage 并立即应用
 * @param mode - 要保存的主题模式
 */
export function setTheme(mode: ThemeMode) {
  localStorage.setItem(THEME_KEY, mode)
  applyTheme(mode)
}

/**
 * 切换主题（亮色 ↔ 暗色）
 * 支持 View Transition API 实现圆形扩散动画
 * @param event - 鼠标事件，用于确定动画圆心位置；不传则无动画直接切换
 */
export function toggleTheme(event?: MouseEvent) {
  const html = document.documentElement
  const isDark = html.classList.contains('dark')
  const toDark = !isDark

  const update = () => {
    html.classList.remove('light', 'dark')
    if (toDark) {
      html.classList.add('dark')
      localStorage.setItem(THEME_KEY, 'dark')
    } else {
      html.classList.add('light')
      localStorage.setItem(THEME_KEY, 'light')
    }
    applyBackgroundColor()
  }

  const doc = document as any
  if (!event || !doc.startViewTransition) {
    update()
    return
  }

  const x = event.clientX
  const y = event.clientY
  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  )

  const transition = doc.startViewTransition(() => {
    update()
  })

  transition.ready.then(() => {
    const clipPath = [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`]

    document.documentElement.animate(
      {
        clipPath: toDark ? clipPath : [...clipPath].reverse(),
      },
      {
        duration: 400,
        easing: 'ease-in',
        pseudoElement: toDark ? '::view-transition-new(root)' : '::view-transition-old(root)',
      }
    )
  })
}

/**
 * 应用背景色 CSS 变量
 * 暗色模式下会自动移除 --bg 变量，让其回退到 :root.dark 的默认值
 * @param color - 背景色 HEX 值，默认使用 config.app.defaultBackgroundColor
 */
export function applyBackgroundColor(color: string = config.app.defaultBackgroundColor) {
  const html = document.documentElement
  if (html.classList.contains('dark')) {
    html.style.removeProperty('--bg')
  } else {
    html.style.setProperty('--bg', color)
  }
}

/**
 * 初始化主题系统
 * 恢复上次保存的主题、应用背景色，并监听系统主题变化
 */
export function initTheme() {
  applyTheme(getTheme())
  applyBackgroundColor()

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (getTheme() === 'auto') {
      applyTheme('auto')
    }
  })
}
