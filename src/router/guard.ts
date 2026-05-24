import type { Router, RouteLocationNormalized } from 'vue-router'
import { useUserStore } from '@/store/user'
import { useMenuStore } from '@/store/menu'
import { useTagViewStore } from '@/store/tagView'
import { getMenuList } from '@/api'
import { generateRoutes } from './utils'
import { notFoundRoute } from './routes'
import { start, done } from '@/utils/progress'
import { config } from '@/config'
import { useAppStore } from '@/store'
import { trackEnter, initTracking } from '@/utils/track'

/**
 * 标记是否已经添加过动态路由
 */
let hasAddedDynamicRoutes = false

/**
 * 检查路由是否在白名单中
 * @param path 路由路径
 */
function isInWhiteList(path: string): boolean {
  return config.routes.whiteList.some((whitePath) => {
    // 支持精确匹配和通配符匹配
    if (whitePath === path) return true
    // 支持前缀匹配（如 /login/*）
    if (whitePath.endsWith('/*')) {
      const prefix = whitePath.slice(0, -2)
      return path.startsWith(prefix)
    }
    return false
  })
}

/**
 * 设置路由守卫
 * @param router Vue Router 实例
 */
export function setupRouterGuard(router: Router) {
  // 根据配置决定是否启用进度条
  // 注意：useAppStore 必须在 setupRouterGuard 内部调用，不能在模块级别调用
  // 否则在 main.ts 中 app.use(pinia) 之前就会被执行
  const appStore = useAppStore()

  // 初始化埋点系统（补发上次未发送的记录）
  const userStore = useUserStore()
  initTracking(userStore.userInfo?.id)
  if (appStore.features.enableProgressBar) {
    router.beforeEach(() => {
      start()
    })

    router.afterEach(() => {
      done()
    })
  }

  // 全局前置守卫
  router.beforeEach(async (to: RouteLocationNormalized, from, next) => {
    const userStore = useUserStore()
    const menuStore = useMenuStore()
    const hasToken = !!userStore.token

    // 0. 根路径 / 的特殊处理（配置化）
    if (to.path === '/') {
      const rootRedirect = config.routes.rootRedirect
      if (rootRedirect) {
        next({ path: rootRedirect, replace: true })
        return
      }
      // 未配置重定向时：已登录用户进系统首页，未登录用户显示 Gateway
      if (hasToken) {
        next({ path: config.routes.homePath, replace: true })
        return
      }
      next()
      return
    }

    // 1. 如果在白名单中，直接放行
    if (isInWhiteList(to.path)) {
      // 如果已登录且访问登录页，重定向到首页
      if (hasToken && to.path === config.routes.loginPath) {
        next({ path: config.routes.homePath, replace: true })
      } else {
        next()
      }
      return
    }

    // 2. 如果未登录，重定向到登录页
    if (!hasToken) {
      next({
        path: config.routes.loginPath,
        query: { redirect: to.fullPath }, // 保存目标路由，登录后跳转
      })
      return
    }

    // 3. 如果已登录但未添加动态路由，则获取并添加动态路由
    if (!hasAddedDynamicRoutes) {
      try {
        // 1. 从后端获取菜单数据
        const { data } = await getMenuList()

        // 2. 将菜单数据保存到 store ✅
        menuStore.setMenuList(data || [])

        // 3. 将菜单数据转换为路由配置
        const dynamicRoutes = generateRoutes(data || [])

        // 4. 添加动态路由
        dynamicRoutes.forEach((route) => {
          router.addRoute(route)
        })

        // 5. 添加 404 路由（必须最后添加）
        router.addRoute(notFoundRoute)

        // 6. 标记已添加
        hasAddedDynamicRoutes = true

        // 7. 重新导航到目标路由（因为添加了新路由）
        next({ ...to, replace: true })
      } catch (error) {
        console.error('Failed to load dynamic routes:', error)
        // 出错时清除 token 并跳转到登录页
        userStore.logout()
        next({
          path: config.routes.loginPath,
          query: { redirect: to.fullPath },
        })
      }
    } else {
      next()
    }
  })

  // 全局后置守卫
  router.afterEach((to, from) => {
    // 设置页面标题
    if (to.meta?.title) {
      document.title = `${to.meta.title} - ${config.app.systemName}`
    }
    // 添加标签视图
    const tagViewStore = useTagViewStore()

    // 如果标签列表中还没有首页，自动添加首页
    const homePath = config.routes.homePath
    if (!tagViewStore.visitedViews.some((v) => v.path === homePath)) {
      const homeRoute = router.resolve(homePath)
      tagViewStore.addView(homeRoute as unknown as RouteLocationNormalized)
    }

    tagViewStore.addView(to)
    tagViewStore.updateVisitedView(to)

    // 记录页面访问埋点
    const userStore = useUserStore()
    trackEnter(
      {
        path: to.path,
        fullPath: to.fullPath,
        query: to.query,
        fromPath: from?.fullPath,
      },
      (to.meta?.title as string) || document.title,
      userStore.userInfo?.id
    )
  })
}

/**
 * 重置动态路由状态
 * 用于退出登录时清除动态路由
 */
export function resetDynamicRoutes() {
  hasAddedDynamicRoutes = false
  // 清空菜单 store
  const menuStore = useMenuStore()
  menuStore.clearMenuList()
}
