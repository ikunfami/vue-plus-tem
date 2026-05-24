/**
 * 项目配置文件
 * 集中管理所有可配置的参数
 */

export interface ApiConfig {
  /** API 基础地址 */
  baseURL: string
  /** 请求超时时间（毫秒） */
  timeout: number
  /** 是否启用请求加载动画 */
  enableLoading: boolean
}

export interface AppConfig {
  /**
   * API 配置
   */
  api: {
    /** 主 API 配置（默认） */
    main: ApiConfig
    /** 用户服务 API */
    user?: ApiConfig
    /** 订单服务 API */
    order?: ApiConfig
    /** 文件服务 API */
    file?: ApiConfig
    /** 其他自定义 API */
    [key: string]: ApiConfig | undefined
  }

  /**
   * 应用基础配置
   */
  app: {
    /** 系统名称 */
    systemName: string
    /** 系统版本 */
    version: string
    /** 默认布局类型 */
    defaultLayout: 'left-top-bottom' | 'top-bottom' | 'top-left-right'
    /** 默认主题模式 */
    defaultTheme: 'light' | 'dark' | 'auto'
    /** 默认主题色 */
    defaultThemeColor: string
    /** 默认背景色（仅亮色模式生效） */
    defaultBackgroundColor: string
    /** 默认语言 */
    defaultLocale: 'zh-CN' | 'zh-TW' | 'en-US'
    /** 是否显示语言切换 */
    showLanguageSwitch: boolean
    /** 是否显示主题模式切换 */
    showThemeModeSwitch: boolean
    /** 是否显示全屏切换 */
    showFullscreenSwitch: boolean
    /** 是否显示面包屑 */
    showBreadcrumbSwitch: boolean
    /** 是否显示多标签栏 */
    showTagView: boolean
    /** 标签栏风格 */
    defaultTagViewStyle: 'default' | 'chrome'
    /** 是否显示侧边栏折叠按钮 */
    showSidebarCollapseButton: boolean
    /** 是否显示全局搜索 */
    showGlobalSearch: boolean
    /** 全局搜索样式：icon 图标按钮 / input 输入框 */
    globalSearchStyle: 'icon' | 'input'
    /** 是否显示刷新按钮 */
    showRefreshButton: boolean
    /** 是否显示快捷导航 */
    showQuickNav: boolean
    /** 是否启用登录指引 */
    enableGuide: boolean
    /** 是否显示全局水印 */
    showWatermark: boolean
  }

  /**
   * 路由配置
   */
  routes: {
    /** 登录页路径 */
    loginPath: string
    /** 注册页路径 */
    registerPath: string
    /** 首页路径 */
    homePath: string
    /** 404 页面路径 */
    notFoundPath: string
    /** 白名单路由（不需要登录即可访问） */
    whiteList: string[]
  }

  /**
   * 功能开关配置
   */
  features: {
    /** 是否启用页面进度条 */
    enableProgressBar: boolean
    /** 是否启用路由守卫 */
    enableRouteGuard: boolean
    /** 是否启用自动刷新 Token */
    enableAutoRefreshToken: boolean
    /** 是否启用错误日志上报 */
    enableErrorReporting: boolean
    /** 是否启用调试模式 */
    debug: boolean
  }

  /**
   * 消息提示配置
   */
  message: {
    /** 最大同时显示的消息数量 */
    maxCount: number
    /** 消息默认显示时长（毫秒），0 表示不自动关闭 */
    duration: number
  }

  /**
   * 分页配置
   */
  pagination: {
    /** 默认每页条数 */
    pageSize: number
    /** 可选的每页条数选项 */
    pageSizes: number[]
  }

  /**
   * 文件上传配置
   */
  upload: {
    /** 最大文件大小（MB） */
    maxSize: number
    /** 允许的文件类型 */
    allowedTypes: string[]
  }
}

/**
 * 项目配置对象
 */
export const config: AppConfig = {
  // API 配置 - 支持多个 API 地址
  api: {
    main: {
      baseURL: import.meta.env.VITE_API_BASE_URL || '',
      timeout: 10000,
      enableLoading: true,
    },
    user: {
      baseURL: import.meta.env.VITE_API_USER_URL || '',
      timeout: 10000,
      enableLoading: true,
    },
    order: {
      baseURL: import.meta.env.VITE_API_ORDER_URL || '',
      timeout: 15000,
      enableLoading: true,
    },
    file: {
      baseURL: import.meta.env.VITE_API_FILE_URL || '',
      timeout: 30000,
      enableLoading: false,
    },
  },

  app: {
    systemName: import.meta.env.VITE_APP_TITLE || 'VuePlusTem',
    version: '1.0.0',
    defaultLayout: 'left-top-bottom',
    defaultTheme: 'light',
    defaultThemeColor: '#aa3bff',
    defaultBackgroundColor: '#F3F6FB',
    defaultLocale: 'zh-CN' as 'zh-CN' | 'zh-TW' | 'en-US',
    showLanguageSwitch: true,
    showThemeModeSwitch: true,
    showFullscreenSwitch: true,
    showBreadcrumbSwitch: true,
    showTagView: true,
    defaultTagViewStyle: 'default' as 'default' | 'chrome',
    showSidebarCollapseButton: true,
    showGlobalSearch: true,
    globalSearchStyle: 'icon' as 'icon' | 'input',
    showRefreshButton: true,
    showQuickNav: true,
    enableGuide: true,
    showWatermark: true,
  },

  routes: {
    loginPath: '/login',
    registerPath: '/register',
    homePath: '/home',
    notFoundPath: '/404',
    rootRedirect: '',
    whiteList: ['/', '/login', '/register', '/404'],
  },

  features: {
    enableProgressBar: true,
    enableRouteGuard: true,
    enableAutoRefreshToken: false,
    enableErrorReporting: false,
    debug: import.meta.env.VITE_DEBUG === 'true',
  },

  message: {
    maxCount: 3,
    duration: 3000,
  },

  pagination: {
    pageSize: 10,
    pageSizes: [10, 20, 50, 100],
  },

  upload: {
    maxSize: 10,
    allowedTypes: ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'],
  },
}

/**
 * 获取配置的便捷方法
 */
export function getConfig<K extends keyof AppConfig>(key: K): AppConfig[K] {
  return config[key]
}

/**
 * 获取指定 API 配置
 * @param apiName API 名称，默认为 'main'
 */
export function getApiConfig(apiName: string = 'main'): ApiConfig {
  const apiConfig = config.api[apiName]
  if (!apiConfig) {
    console.warn(`API 配置 "${apiName}" 不存在，使用默认配置`)
    return config.api.main
  }
  return apiConfig
}
