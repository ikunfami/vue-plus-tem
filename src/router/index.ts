import { createRouter, createWebHistory } from 'vue-router'
import { constantRoutes } from './routes'
import { setupRouterGuard } from './guard'

/**
 * 创建路由器实例
 * 初始只加载本地静态路由，动态路由在登录后通过守卫添加
 */
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: constantRoutes, // 只包含本地静态路由
})

// 设置路由守卫（包含动态路由加载逻辑）
setupRouterGuard(router)

export default router
