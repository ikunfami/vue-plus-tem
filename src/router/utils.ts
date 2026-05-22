import type { RouteRecordRaw } from 'vue-router'
import type { MenuItem } from '@/api/menu'

/**
 * 使用 Vite 的 import.meta.glob 预加载所有视图组件
 * 键格式如：/src/views/Dashboard/index.vue
 */
const viewModules = import.meta.glob('@/views/**/*.vue')

/**
 * 构建从 "views/xxx/xxx" 到导入函数的映射
 */
const viewModuleMap: Record<string, () => Promise<any>> = {}
Object.keys(viewModules).forEach((key) => {
  // 将 /src/views/xxx.vue 或 @/views/xxx.vue 转换为 views/xxx
  const normalized = key
    .replace(/^\/src\//, '')
    .replace(/^@\//, '')
    .replace(/\.vue$/, '')
  viewModuleMap[normalized] = viewModules[key] as () => Promise<any>
})

/**
 * 动态导入组件
 * @param componentPath 组件路径字符串，如 "views/Dashboard/index"
 * @returns 组件或 undefined
 */
function loadComponent(componentPath?: string) {
  if (!componentPath) return undefined

  const path = componentPath.replace(/^\//, '')
  const importer = viewModuleMap[path]
  if (importer) {
    return importer
  }

  console.warn(`Component not found: ${componentPath}`)
  return undefined
}

/**
 * 将后端菜单数据转换为 Vue Router 路由配置
 * @param menuList 后端返回的菜单列表
 * @returns Vue Router 路由配置数组
 */
export function generateRoutes(menuList: MenuItem[]): RouteRecordRaw[] {
  const routes: RouteRecordRaw[] = []

  menuList.forEach((menu) => {
    const route: RouteRecordRaw = {
      path: menu.path,
      name: menu.name || menu.path,
      redirect: menu.redirect,
      meta: {
        title: menu.title,
        icon: menu.icon,
        hidden: menu.hidden,
        permission: menu.permission,
        ...menu.meta,
      },
    }

    // 如果有组件路径，加载组件
    if (menu.component) {
      route.component = loadComponent(menu.component)
    }

    // 递归处理子菜单
    if (menu.children && menu.children.length > 0) {
      route.children = generateRoutes(menu.children)
    }

    routes.push(route)
  })

  return routes
}
