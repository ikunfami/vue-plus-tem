import { config } from '@/config'

const THEME_KEY = 'vue_plus_theme'

export type ThemeMode = 'light' | 'dark' | 'auto'

export function getTheme(): ThemeMode {
  return (localStorage.getItem(THEME_KEY) as ThemeMode) || 'auto'
}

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

export function setTheme(mode: ThemeMode) {
  localStorage.setItem(THEME_KEY, mode)
  applyTheme(mode)
}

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

export function applyBackgroundColor(color: string = config.app.defaultBackgroundColor) {
  const html = document.documentElement
  if (html.classList.contains('dark')) {
    html.style.removeProperty('--bg')
  } else {
    html.style.setProperty('--bg', color)
  }
}

export function initTheme() {
  applyTheme(getTheme())
  applyBackgroundColor()

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (getTheme() === 'auto') {
      applyTheme('auto')
    }
  })
}
