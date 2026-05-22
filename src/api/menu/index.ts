import { useUserStore } from '@/store/user'

/**
 * 菜单项数据结构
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
    // 管理员：所有权限
    menus = adminMenus
    console.log('Returning admin menus')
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
    }, 300) // 模拟 300ms 网络延迟
  })
}
