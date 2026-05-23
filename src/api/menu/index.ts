import { useUserStore } from '@/store/user'

/**
 * 菜单项数据结构（用于路由生成）
 */
export interface MenuItem {
  /** 菜单路径 */
  path: string
  /** 组件路径（用于动态导入） */
  component?: string
  /** 路由名称 */
  name?: string
  /** 重定向路径 */
  redirect?: string
  /** 菜单标题 */
  title: string
  /** 图标 */
  icon?: string
  /** 是否隐藏 */
  hidden?: boolean
  /** 权限标识 */
  permission?: string
  /** 子菜单 */
  children?: MenuItem[]
  /** 其他元数据 */
  meta?: Record<string, any>
}

/* ==================== 原有模拟数据（供非管理员角色使用） ==================== */

/**
 * 模拟菜单数据 - 管理员角色
 * 拥有所有菜单权限
 */
const adminMenus: MenuItem[] = [
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: 'views/Dashboard/index',
    title: '仪表盘',
    icon: 'Odometer',
    redirect: '/dashboard/analysis',
    children: [
      {
        path: '/dashboard/analysis',
        name: 'Analysis',
        component: 'views/Dashboard/Analysis/index',
        title: '分析页',
        icon: 'TrendCharts',
      },
      {
        path: '/dashboard/workplace',
        name: 'Workplace',
        component: 'views/Dashboard/Workplace/index',
        title: '工作台',
        icon: 'Monitor',
      },
    ],
  },
  {
    path: '/system',
    name: 'System',
    component: 'views/System/index',
    title: '系统管理',
    icon: 'Setting',
    children: [
      {
        path: '/system/user',
        name: 'User',
        component: 'views/System/User/index',
        title: '用户管理',
        icon: 'User',
      },
      {
        path: '/system/role',
        name: 'Role',
        component: 'views/System/Role/index',
        title: '角色管理',
        icon: 'UserFilled',
      },
      {
        path: '/system/menu',
        name: 'Menu',
        component: 'views/System/Menu/index',
        title: '菜单管理',
        icon: 'Menu',
      },
      {
        path: '/system/permission',
        name: 'Permission',
        component: 'views/System/Permission/index',
        title: '权限管理',
        icon: 'Lock',
      },
      {
        path: '/system/dept',
        name: 'Dept',
        component: 'views/System/Dept/index',
        title: '部门管理',
        icon: 'OfficeBuilding',
      },
      {
        path: '/system/log',
        name: 'Log',
        component: 'views/System/Log/index',
        title: '日志管理',
        icon: 'DocumentCopy',
        children: [
          {
            path: '/system/log/operation',
            name: 'OperationLog',
            component: 'views/System/Log/Operation/index',
            title: '操作日志',
            icon: 'DocumentChecked',
          },
          {
            path: '/system/log/login',
            name: 'LoginLog',
            component: 'views/System/Log/Login/index',
            title: '登录日志',
            icon: 'Document',
          },
        ],
      },
      {
        path: '/system/icon',
        name: 'Icon',
        component: 'views/System/Icon/index',
        title: '图标管理',
        icon: 'Picture',
      },
      {
        path: '/system/config',
        name: 'Config',
        component: 'views/System/Config/index',
        title: '配置管理',
        icon: 'Tools',
        children: [
          {
            path: '/system/config/basic',
            name: 'BasicConfig',
            component: 'views/System/Config/Basic/index',
            title: '基础配置',
            icon: 'SetUp',
            children: [
              {
                path: '/system/config/basic/web',
                name: 'WebConfig',
                component: 'views/System/Config/Basic/Web/index',
                title: '网站设置',
                icon: 'Monitor',
              },
              {
                path: '/system/config/basic/email',
                name: 'EmailConfig',
                component: 'views/System/Config/Basic/Email/index',
                title: '邮件设置',
                icon: 'Message',
              },
            ],
          },
          {
            path: '/system/config/system',
            name: 'SystemConfig',
            component: 'views/System/Config/System/index',
            title: '系统配置',
            icon: 'Setting',
          },
        ],
      },
    ],
  },
  {
    path: '/product',
    name: 'Product',
    component: 'views/Product/index',
    title: '商品管理',
    icon: 'ShoppingBag',
    children: [
      {
        path: '/product/list',
        name: 'ProductList',
        component: 'views/Product/List/index',
        title: '商品列表',
        icon: 'Goods',
      },
      {
        path: '/product/category',
        name: 'Category',
        component: 'views/Product/Category/index',
        title: '分类管理',
        icon: 'FolderOpened',
      },
      {
        path: '/product/brand',
        name: 'Brand',
        component: 'views/Product/Brand/index',
        title: '品牌管理',
        icon: 'Collection',
      },
    ],
  },
  {
    path: '/order',
    name: 'Order',
    component: 'views/Order/index',
    title: '订单管理',
    icon: 'Document',
    children: [
      {
        path: '/order/list',
        name: 'OrderList',
        component: 'views/Order/List/index',
        title: '订单列表',
        icon: 'Tickets',
      },
      {
        path: '/order/refund',
        name: 'Refund',
        component: 'views/Order/Refund/index',
        title: '退款管理',
        icon: 'RefreshLeft',
      },
    ],
  },
  {
    path: '/statistics',
    name: 'Statistics',
    component: 'views/Statistics/index',
    title: '数据统计',
    icon: 'DataAnalysis',
    children: [
      {
        path: '/statistics/sales',
        name: 'SalesStats',
        component: 'views/Statistics/Sales/index',
        title: '销售统计',
        icon: 'Histogram',
      },
      {
        path: '/statistics/user-stats',
        name: 'UserStats',
        component: 'views/Statistics/User/index',
        title: '用户统计',
        icon: 'PieChart',
      },
    ],
  },
  {
    path: '/component-test',
    name: 'ComponentTest',
    component: 'views/ComponentTest/index',
    title: '组件测试',
    icon: 'Grid',
    redirect: '/component-test/basic',
    children: [
      {
        path: '/component-test/basic',
        name: 'BasicTest',
        component: 'views/ComponentTest/Basic/index',
        title: '基础测试',
        icon: 'Cpu',
      },
      {
        path: '/component-test/permission-switch',
        name: 'PermissionSwitch',
        component: 'views/ComponentTest/PermissionSwitch/index',
        title: '权限切换',
        icon: 'Switch',
      },
      {
        path: '/component-test/permission-demo',
        name: 'PermissionDemo',
        component: 'views/ComponentTest/PermissionDemo/index',
        title: '权限控制',
        icon: 'Key',
      },
      {
        path: '/component-test/register-success',
        name: 'RegisterSuccess',
        component: 'views/ComponentTest/RegisterSuccess/index',
        title: '注册成功演示',
        icon: 'CircleCheck',
      },
      {
        path: '/component-test/watermark',
        name: 'WatermarkTest',
        component: 'views/ComponentTest/Watermark/index',
        title: '水印组件',
        icon: 'Stamp',
      },
    ],
  },
  {
    path: '/effects',
    name: 'Effects',
    component: 'views/Effects/index',
    title: '特效模块',
    icon: 'MagicStick',
    redirect: '/effects/fireworks',
    children: [
      {
        path: '/effects/fireworks',
        name: 'Fireworks',
        component: 'views/Effects/Fireworks/index',
        title: '礼花特效',
        icon: 'Star',
      },
      {
        path: '/effects/starfield',
        name: 'Starfield',
        component: 'views/Effects/Starfield/index',
        title: '星空特效',
        icon: 'Moon',
      },
    ],
  },
]

/**
 * 模拟菜单数据 - 普通用户角色
 * 只能查看商品和订单，不能管理系统
 */
const userMenus: MenuItem[] = [
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: 'views/Dashboard/index',
    title: '仪表盘',
    icon: 'Odometer',
    redirect: '/dashboard/workplace',
    children: [
      {
        path: '/dashboard/workplace',
        name: 'Workplace',
        component: 'views/Dashboard/Workplace/index',
        title: '工作台',
        icon: 'Monitor',
      },
    ],
  },
  {
    path: '/product',
    name: 'Product',
    component: 'views/Product/index',
    title: '商品管理',
    icon: 'ShoppingBag',
    children: [
      {
        path: '/product/list',
        name: 'ProductList',
        component: 'views/Product/List/index',
        title: '商品列表',
        icon: 'Goods',
      },
      {
        path: '/product/category',
        name: 'Category',
        component: 'views/Product/Category/index',
        title: '分类管理',
        icon: 'FolderOpened',
      },
    ],
  },
  {
    path: '/order',
    name: 'Order',
    component: 'views/Order/index',
    title: '订单管理',
    icon: 'Document',
    children: [
      {
        path: '/order/list',
        name: 'OrderList',
        component: 'views/Order/List/index',
        title: '订单列表',
        icon: 'Tickets',
      },
    ],
  },
]

/**
 * 模拟菜单数据 - 测试用户角色
 * 只能查看部分功能，用于测试
 */
const testMenus: MenuItem[] = [
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: 'views/Dashboard/index',
    title: '仪表盘',
    icon: 'Odometer',
    redirect: '/dashboard/workplace',
    children: [
      {
        path: '/dashboard/workplace',
        name: 'Workplace',
        component: 'views/Dashboard/Workplace/index',
        title: '工作台',
        icon: 'Monitor',
      },
    ],
  },
  {
    path: '/product',
    name: 'Product',
    component: 'views/Product/index',
    title: '商品管理',
    icon: 'ShoppingBag',
    children: [
      {
        path: '/product/list',
        name: 'ProductList',
        component: 'views/Product/List/index',
        title: '商品列表',
        icon: 'Goods',
      },
    ],
  },
]

/* ==================== 菜单管理（SysMenu）扩展 ==================== */

/**
 * 系统菜单项（用于菜单管理页面）
 */
export interface SysMenu {
  id: number
  parentId: number | null
  title: string
  name: string
  path: string
  component?: string
  icon?: string
  sort: number
  status: 'active' | 'inactive'
  hidden: boolean
  keepAlive?: boolean
  permission?: string
  redirect?: string
  menuType: 'directory' | 'menu' | 'button'
  createTime: string
  children?: SysMenu[]
}

/**
 * 将原有 MenuItem 转换为 SysMenu（初始化用）
 */
function convertAdminMenus(
  menus: MenuItem[],
  parentId: number | null = null,
  startId = 1
): { menus: SysMenu[]; nextId: number } {
  let currentId = startId
  const result: SysMenu[] = []
  menus.forEach((m, index) => {
    const id = currentId++
    const menuType: SysMenu['menuType'] = m.children && m.children.length > 0 ? 'directory' : 'menu'
    const sysMenu: SysMenu = {
      id,
      parentId,
      title: m.title,
      name: m.name || '',
      path: m.path,
      component: m.component,
      icon: m.icon,
      sort: index + 1,
      status: 'active',
      hidden: !!m.hidden,
      keepAlive: false,
      permission: m.permission,
      redirect: m.redirect,
      menuType,
      createTime: '2026-01-10 08:00:00',
    }
    if (m.children && m.children.length > 0) {
      const childRes = convertAdminMenus(m.children, id, currentId)
      sysMenu.children = childRes.menus
      currentId = childRes.nextId
    }
    result.push(sysMenu)
  })
  return { menus: result, nextId: currentId }
}

/** 初始化 sysMenuList（深拷贝，避免污染原始 adminMenus） */
const { menus: initialSysMenus, nextId: initialNextId } = convertAdminMenus(adminMenus)
let sysMenuList: SysMenu[] = JSON.parse(JSON.stringify(initialSysMenus))
let sysMenuId = initialNextId

/**
 * 将 SysMenu 转换为 MenuItem（供动态路由使用）
 * 过滤掉禁用状态和按钮类型
 */
function sysMenusToMenuItems(sysMenus: SysMenu[]): MenuItem[] {
  return sysMenus
    .filter((m) => m.status === 'active' && m.menuType !== 'button')
    .sort((a, b) => a.sort - b.sort)
    .map((m) => {
      const item: MenuItem = {
        path: m.path,
        component: m.component,
        name: m.name || undefined,
        redirect: m.redirect,
        title: m.title,
        icon: m.icon,
        hidden: m.hidden,
        permission: m.permission,
        meta: { keepAlive: m.keepAlive },
      }
      if (m.children && m.children.length > 0) {
        item.children = sysMenusToMenuItems(m.children)
      }
      return item
    })
}

/**
 * 扁平化树形菜单
 */
function flattenSysMenus(menus: SysMenu[]): SysMenu[] {
  const result: SysMenu[] = []
  menus.forEach((m) => {
    result.push(m)
    if (m.children && m.children.length > 0) {
      result.push(...flattenSysMenus(m.children))
    }
  })
  return result
}

/**
 * 根据扁平列表重建树
 */
function buildSysMenuTree(flatList: SysMenu[], parentId: number | null = null): SysMenu[] {
  const nodes = flatList.filter((m) => m.parentId === parentId).sort((a, b) => a.sort - b.sort)
  return nodes.map((node) => {
    const children = buildSysMenuTree(flatList, node.id)
    if (children.length > 0) {
      return { ...node, children }
    }
    return { ...node }
  })
}

/* ==================== 原有接口（动态路由用） ==================== */

/**
 * 从后端获取动态路由/菜单数据（模拟）
 * 根据当前登录用户的角色返回不同的菜单数据
 * @returns 菜单树数据
 */
export function getMenuList() {
  // 获取当前用户信息
  const userStore = useUserStore()
  const roles = userStore.userInfo.roles || []

  console.log('Current user roles:', roles)

  // 根据角色返回对应的菜单数据
  let menus: MenuItem[] = []

  if (roles.includes('admin')) {
    // 管理员：从可维护的 sysMenuList 实时转换
    menus = sysMenusToMenuItems(sysMenuList)
    console.log('Returning admin menus from sysMenuList')
  } else if (roles.includes('user')) {
    // 普通用户：有限权限
    menus = userMenus
    console.log('Returning user menus')
  } else if (roles.includes('test')) {
    // 测试用户：最小权限
    menus = testMenus
    console.log('Returning test menus')
  } else {
    // 默认返回空菜单
    menus = []
    console.warn('No matching role found, returning empty menus')
  }

  // 模拟异步请求延迟
  return new Promise<{ data: MenuItem[] }>((resolve) => {
    setTimeout(() => {
      resolve({ data: menus })
    }, 300)
  })
}

/* ==================== 菜单管理 CRUD 接口 ==================== */

/**
 * 获取菜单树（用于菜单管理页面）
 */
export function getMenuTree(params?: { title?: string; status?: string }): Promise<SysMenu[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let flatList = flattenSysMenus(sysMenuList)
      if (params?.title) {
        const k = params.title.toLowerCase()
        flatList = flatList.filter(
          (m) => m.title.toLowerCase().includes(k) || m.path.toLowerCase().includes(k)
        )
      }
      if (params?.status) {
        flatList = flatList.filter((m) => m.status === params.status)
      }
      const tree = buildSysMenuTree(flatList)
      resolve(tree)
    }, 300)
  })
}

/**
 * 新增菜单
 */
export function createMenu(
  data: Omit<SysMenu, 'id' | 'createTime' | 'children'>
): Promise<SysMenu> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const payload = { ...data, parentId: data.parentId ?? null }
      const newMenu: SysMenu = {
        ...payload,
        id: sysMenuId++,
        createTime: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
        children: undefined,
      }
      const flatList = flattenSysMenus(sysMenuList)
      flatList.push(newMenu)
      sysMenuList = buildSysMenuTree(flatList)
      resolve(newMenu)
    }, 300)
  })
}

/**
 * 更新菜单
 */
export function updateMenu(
  id: number,
  data: Partial<Omit<SysMenu, 'id' | 'createTime' | 'children'>>
): Promise<SysMenu> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const flatList = flattenSysMenus(sysMenuList)
      const target = flatList.find((m) => m.id === id)
      if (!target) return reject(new Error('菜单不存在'))
      const payload = { ...data, parentId: data.parentId ?? null }
      Object.assign(target, payload)
      sysMenuList = buildSysMenuTree(flatList)
      resolve(target)
    }, 300)
  })
}

/**
 * 删除菜单（级联删除子菜单）
 */
export function deleteMenu(id: number): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const flatList = flattenSysMenus(sysMenuList)
      const target = flatList.find((m) => m.id === id)
      if (!target) return reject(new Error('菜单不存在'))

      // 收集所有要删除的节点 id（包含子孙）
      const idsToDelete = new Set<number>([id])
      let changed = true
      while (changed) {
        changed = false
        flatList.forEach((m) => {
          if (m.parentId != null && idsToDelete.has(m.parentId) && !idsToDelete.has(m.id)) {
            idsToDelete.add(m.id)
            changed = true
          }
        })
      }

      const remaining = flatList.filter((m) => !idsToDelete.has(m.id))
      sysMenuList = buildSysMenuTree(remaining)
      resolve()
    }, 300)
  })
}
