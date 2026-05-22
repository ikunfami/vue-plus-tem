import { ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { getTheme, setTheme, type ThemeMode } from '@/utils/theme'
import { applyPrimaryColor } from '@/utils/color'
import { config } from '@/config'
import { setLocale, type LocaleType } from '@/i18n'

export const useAppStore = defineStore(
  'app',
  () => {
    // 系统名称（从配置文件读取）
    const systemName = ref(config.app.systemName)

    // 主题模式: light | dark | auto（从配置文件读取默认值）
    const themeMode = ref<ThemeMode>(getTheme() || config.app.defaultTheme)

    watch(themeMode, (mode) => {
      setTheme(mode)
    })

    // 自定义主题色（从配置文件读取）
    const themeColor = ref(config.app.defaultThemeColor)

    watch(themeColor, (color) => {
      applyPrimaryColor(color)
    })
    // 初始化时立即应用
    applyPrimaryColor(themeColor.value)

    // 布局类型（从配置文件读取默认值）
    const layoutType = ref<'left-top-bottom' | 'top-bottom' | 'top-left-right'>(
      config.app.defaultLayout
    )

    // 侧边栏折叠状态
    const sidebarCollapsed = ref(false)

    // 语言设置
    const locale = ref<LocaleType>(config.app.defaultLocale)

    watch(locale, (lang) => {
      setLocale(lang)
    })

    // 设置系统名称
    function setSystemName(name: string) {
      systemName.value = name
    }

    // 设置主题模式
    function setThemeMode(mode: ThemeMode) {
      themeMode.value = mode
    }

    // 设置主题色
    function setThemeColor(color: string) {
      themeColor.value = color
    }

    // 设置布局类型
    function setLayoutType(type: 'left-top-bottom' | 'top-bottom' | 'top-left-right') {
      layoutType.value = type
    }

    // 切换侧边栏
    function toggleSidebar() {
      sidebarCollapsed.value = !sidebarCollapsed.value
    }

    // 设置语言
    function setLocaleType(lang: LocaleType) {
      locale.value = lang
    }

    // 重置所有配置到系统默认值
    function resetConfig() {
      systemName.value = config.app.systemName
      themeMode.value = config.app.defaultTheme
      themeColor.value = config.app.defaultThemeColor
      layoutType.value = config.app.defaultLayout
      sidebarCollapsed.value = false
      locale.value = config.app.defaultLocale

      // 立即应用主题和颜色（避免 watch 未触发）
      setTheme(themeMode.value)
      applyPrimaryColor(themeColor.value)
      setLocale(locale.value)
    }

    return {
      systemName,
      themeMode,
      themeColor,
      layoutType,
      sidebarCollapsed,
      locale,
      setSystemName,
      setThemeMode,
      setThemeColor,
      setLayoutType,
      setLocaleType,
      toggleSidebar,
      resetConfig,
    }
  },
  {
    persist: true,
  }
)
