import { ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { getTheme, setTheme, applyBackgroundColor, type ThemeMode } from '@/utils/theme'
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

    // 自定义背景色（仅亮色模式生效）
    const defaultBackgroundColor = ref(config.app.defaultBackgroundColor)

    watch(defaultBackgroundColor, (color) => {
      applyBackgroundColor(color)
    })

    // 布局类型（从配置文件读取默认值）
    const layoutType = ref<'left-top-bottom' | 'top-bottom' | 'top-left-right'>(
      config.app.defaultLayout
    )

    watch(layoutType, (type) => {
      if (type !== 'left-top-bottom') {
        showBreadcrumbSwitch.value = false
      }
    })

    // 侧边栏折叠状态
    const sidebarCollapsed = ref(false)

    // 语言设置
    const locale = ref<LocaleType>(config.app.defaultLocale)

    watch(locale, (lang) => {
      setLocale(lang)
    })

    // 是否显示语言切换
    const showLanguageSwitch = ref(config.app.showLanguageSwitch)

    // 是否显示主题模式切换
    const showThemeModeSwitch = ref(config.app.showThemeModeSwitch)

    // 是否显示全屏切换
    const showFullscreenSwitch = ref(config.app.showFullscreenSwitch)

    // 是否显示面包屑
    const showBreadcrumbSwitch = ref(config.app.showBreadcrumbSwitch)

    // 是否显示多标签栏
    const showTagView = ref(config.app.showTagView)

    // 标签栏风格
    const tagViewStyle = ref<'default' | 'chrome'>(config.app.defaultTagViewStyle)

    // 是否显示侧边栏折叠按钮
    const showSidebarCollapseButton = ref(config.app.showSidebarCollapseButton)

    // 是否显示全局搜索
    const showGlobalSearch = ref(config.app.showGlobalSearch)

    // 全局搜索样式
    const globalSearchStyle = ref<'icon' | 'input'>(config.app.globalSearchStyle)

    // 是否显示刷新按钮
    const showRefreshButton = ref(config.app.showRefreshButton)

    // 是否显示快捷导航
    const showQuickNav = ref(config.app.showQuickNav)

    // 是否启用登录指引
    const enableGuide = ref(config.app.enableGuide)

    // 是否显示全局水印
    const showWatermark = ref(config.app.showWatermark)

    // 系统版本
    const version = ref(config.app.version)

    // 是否已完成首次登录指引
    const hasShownGuide = ref(false)

    // 上次完成指引的用户 ID（用于切换账号后重新展示）
    const lastGuideUserId = ref('')

    // 本次是否为新登录（会话级，不持久化）
    const isNewLogin = ref(false)

    // 功能开关
    const features = ref({ ...config.features })

    // 消息提示配置
    const message = ref({ ...config.message })

    // 分页配置
    const pagination = ref({ ...config.pagination })

    // 文件上传配置
    const upload = ref({ ...config.upload })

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

    // 设置背景色
    function setDefaultBackgroundColor(color: string) {
      defaultBackgroundColor.value = color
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

    // 设置是否显示语言切换
    function setShowLanguageSwitch(val: boolean) {
      showLanguageSwitch.value = val
    }

    // 设置是否显示主题模式切换
    function setShowThemeModeSwitch(val: boolean) {
      showThemeModeSwitch.value = val
    }

    // 设置是否显示全屏切换
    function setShowFullscreenSwitch(val: boolean) {
      showFullscreenSwitch.value = val
    }

    // 设置是否显示面包屑
    function setShowBreadcrumbSwitch(val: boolean) {
      showBreadcrumbSwitch.value = val
    }

    // 设置是否显示多标签栏
    function setShowTagView(val: boolean) {
      showTagView.value = val
    }

    // 设置标签栏风格
    function setTagViewStyle(val: 'default' | 'chrome') {
      tagViewStyle.value = val
    }

    // 设置是否显示侧边栏折叠按钮
    function setShowSidebarCollapseButton(val: boolean) {
      showSidebarCollapseButton.value = val
    }

    // 设置是否显示全局搜索
    function setShowGlobalSearch(val: boolean) {
      showGlobalSearch.value = val
    }

    // 设置全局搜索样式
    function setGlobalSearchStyle(val: 'icon' | 'input') {
      globalSearchStyle.value = val
    }

    // 设置是否显示刷新按钮
    function setShowRefreshButton(val: boolean) {
      showRefreshButton.value = val
    }

    // 设置是否显示快捷导航
    function setShowQuickNav(val: boolean) {
      showQuickNav.value = val
    }

    // 设置是否启用登录指引
    function setEnableGuide(val: boolean) {
      enableGuide.value = val
    }

    // 设置是否显示全局水印
    function setShowWatermark(val: boolean) {
      showWatermark.value = val
    }

    // 设置是否已完成指引
    function setHasShownGuide(val: boolean) {
      hasShownGuide.value = val
    }

    // 设置上次完成指引的用户 ID
    function setLastGuideUserId(val: string) {
      lastGuideUserId.value = val
    }

    // 设置本次是否为新登录
    function setIsNewLogin(val: boolean) {
      isNewLogin.value = val
    }

    // 设置功能开关
    function setFeatures(val: typeof config.features) {
      features.value = { ...val }
    }

    // 设置消息提示配置
    function setMessage(val: typeof config.message) {
      message.value = { ...val }
    }

    // 设置分页配置
    function setPagination(val: typeof config.pagination) {
      pagination.value = { ...val }
    }

    // 设置文件上传配置
    function setUpload(val: typeof config.upload) {
      upload.value = { ...val }
    }

    // 重置所有配置到系统默认值
    function resetConfig() {
      systemName.value = config.app.systemName
      themeMode.value = config.app.defaultTheme
      themeColor.value = config.app.defaultThemeColor
      defaultBackgroundColor.value = config.app.defaultBackgroundColor
      layoutType.value = config.app.defaultLayout
      sidebarCollapsed.value = false
      locale.value = config.app.defaultLocale
      showLanguageSwitch.value = config.app.showLanguageSwitch
      showThemeModeSwitch.value = config.app.showThemeModeSwitch
      showFullscreenSwitch.value = config.app.showFullscreenSwitch
      showBreadcrumbSwitch.value = config.app.showBreadcrumbSwitch
      showTagView.value = config.app.showTagView
      tagViewStyle.value = config.app.defaultTagViewStyle
      showSidebarCollapseButton.value = config.app.showSidebarCollapseButton
      showGlobalSearch.value = config.app.showGlobalSearch
      globalSearchStyle.value = config.app.globalSearchStyle
      showRefreshButton.value = config.app.showRefreshButton
      showQuickNav.value = config.app.showQuickNav
      enableGuide.value = config.app.enableGuide
      showWatermark.value = config.app.showWatermark
      version.value = config.app.version
      hasShownGuide.value = false
      lastGuideUserId.value = ''
      isNewLogin.value = false
      features.value = { ...config.features }
      message.value = { ...config.message }
      pagination.value = { ...config.pagination }
      upload.value = { ...config.upload }

      // 重置布局时若为非左侧布局，自动关闭面包屑
      if (layoutType.value !== 'left-top-bottom') {
        showBreadcrumbSwitch.value = false
      }

      // 立即应用主题和颜色（避免 watch 未触发）
      setTheme(themeMode.value)
      applyPrimaryColor(themeColor.value)
      applyBackgroundColor(defaultBackgroundColor.value)
      setLocale(locale.value)
    }

    return {
      systemName,
      themeMode,
      themeColor,
      defaultBackgroundColor,
      layoutType,
      sidebarCollapsed,
      locale,
      showLanguageSwitch,
      showThemeModeSwitch,
      showFullscreenSwitch,
      showBreadcrumbSwitch,
      showTagView,
      tagViewStyle,
      showSidebarCollapseButton,
      showGlobalSearch,
      globalSearchStyle,
      showRefreshButton,
      showQuickNav,
      enableGuide,
      showWatermark,
      hasShownGuide,
      lastGuideUserId,
      isNewLogin,
      version,
      features,
      message,
      pagination,
      upload,
      setSystemName,
      setThemeMode,
      setThemeColor,
      setDefaultBackgroundColor,
      setLayoutType,
      setLocaleType,
      setShowLanguageSwitch,
      setShowThemeModeSwitch,
      setShowFullscreenSwitch,
      setShowBreadcrumbSwitch,
      setShowTagView,
      setTagViewStyle,
      setShowSidebarCollapseButton,
      setShowGlobalSearch,
      setGlobalSearchStyle,
      setShowRefreshButton,
      setShowQuickNav,
      setEnableGuide,
      setShowWatermark,
      setHasShownGuide,
      setLastGuideUserId,
      setIsNewLogin,
      setFeatures,
      setMessage,
      setPagination,
      setUpload,
      toggleSidebar,
      resetConfig,
    }
  },
  {
    persist: true,
  }
)
