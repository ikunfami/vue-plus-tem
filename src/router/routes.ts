import type { RouteRecordRaw } from 'vue-router'
import { config } from '@/config'
import Home from '@/views/Home/index.vue'
import Login from '@/views/Login/index.vue'
import Register from '@/views/Register/index.vue'
import Gateway from '@/views/Gateway/index.vue'
import Profile from '@/views/Profile/index.vue'
import ProfileSettings from '@/views/Profile/Settings/index.vue'
import DeviceInfo from '@/views/DeviceInfo/index.vue'
import NotFound from '@/views/404/index.vue'

// 设置组件 name，供 keep-alive 的 include 匹配
;(Home as any).name = 'Home'
;(Login as any).name = 'Login'
;(Register as any).name = 'Register'
;(Gateway as any).name = 'Gateway'
;(Profile as any).name = 'Profile'
;(ProfileSettings as any).name = 'ProfileSettings'
;(DeviceInfo as any).name = 'DeviceInfo'
;(NotFound as any).name = 'NotFoundPage'

/**
 * 本地静态路由配置
 * 这些路由在应用启动时就已经确定，不需要从后端获取
 */
export const constantRoutes: RouteRecordRaw[] = [
  {
    path: config.routes.loginPath,
    name: 'Login',
    component: Login,
    meta: {
      title: '登录',
      hidden: true,
      noTag: true,
    },
  },
  {
    path: config.routes.registerPath,
    name: 'Register',
    component: Register,
    meta: {
      title: '注册',
      hidden: true,
      noTag: true,
    },
  },
  {
    path: '/',
    name: 'Gateway',
    component: Gateway,
    meta: {
      title: '门户',
      hidden: true,
      noTag: true,
    },
  },
  {
    path: config.routes.homePath,
    name: 'Home',
    component: Home,
    meta: {
      title: '首页',
      icon: 'HomeFilled',
    },
  },
  {
    path: '/profile',
    name: 'Profile',
    component: Profile,
    meta: {
      title: '个人中心',
      hidden: true,
    },
  },
  {
    path: '/profile/settings',
    name: 'ProfileSettings',
    component: ProfileSettings,
    meta: {
      title: '个人设置',
      hidden: true,
    },
  },
  {
    path: '/device-info',
    name: 'DeviceInfo',
    component: DeviceInfo,
    meta: {
      title: '设备信息',
      hidden: true,
    },
  },
  {
    path: config.routes.notFoundPath,
    name: 'NotFoundPage',
    component: NotFound,
    meta: {
      title: '404',
      hidden: true,
      noTag: true,
    },
  },
]

/**
 * 404 页面路由（必须放在最后）
 * 捕获所有未匹配的路径并重定向到 /404
 */
export const notFoundRoute: RouteRecordRaw = {
  path: '/:pathMatch(.*)*',
  name: 'NotFound',
  redirect: config.routes.notFoundPath,
}
