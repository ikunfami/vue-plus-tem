const adminMenus = [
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
        path: '/system/upload',
        name: 'Upload',
        component: 'views/System/Upload/index',
        title: '上传管理',
        icon: 'Upload',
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
      {
        path: '/component-test/track',
        name: 'TrackDemo',
        component: 'views/ComponentTest/TrackDemo/index',
        title: '埋点测试',
        icon: 'DataAnalysis',
      },
      {
        path: '/component-test/upload',
        name: 'UploadTest',
        component: 'views/ComponentTest/Upload/index',
        title: '上传测试',
        icon: 'UploadFilled',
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
  {
    path: '/api-docs',
    name: 'ApiDocs',
    component: 'views/ApiDocs/index',
    title: '接口文档',
    icon: 'Document',
    redirect: '/api-docs/user',
    children: [
      {
        path: '/api-docs/user',
        name: 'ApiDocsUser',
        component: 'views/ApiDocs/User/index',
        title: '用户模块',
        icon: 'User',
      },
      {
        path: '/api-docs/menu',
        name: 'ApiDocsMenu',
        component: 'views/ApiDocs/Menu/index',
        title: '菜单模块',
        icon: 'Menu',
      },
      {
        path: '/api-docs/permission',
        name: 'ApiDocsPermission',
        component: 'views/ApiDocs/Permission/index',
        title: '权限模块',
        icon: 'Lock',
      },
      {
        path: '/api-docs/role',
        name: 'ApiDocsRole',
        component: 'views/ApiDocs/Role/index',
        title: '角色模块',
        icon: 'UserFilled',
      },
      {
        path: '/api-docs/upload-key',
        name: 'ApiDocsUploadKey',
        component: 'views/ApiDocs/UploadKey/index',
        title: '上传Key模块',
        icon: 'Upload',
      },
      {
        path: '/api-docs/track',
        name: 'ApiDocsTrack',
        component: 'views/ApiDocs/Track/index',
        title: '埋点模块',
        icon: 'DataAnalysis',
      },
    ],
  },
]

const userMenus = [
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

const testMenus = [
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

/* ==================== 菜单管理状态与工具函数 ==================== */

function convertAdminMenus(menus, parentId = null, startId = 1) {
  let currentId = startId
  const result = []
  menus.forEach((m, index) => {
    const id = currentId++
    const menuType = m.children && m.children.length > 0 ? 'directory' : 'menu'
    const sysMenu = {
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

const { menus: initialSysMenus, nextId: initialNextId } = convertAdminMenus(adminMenus)
let sysMenuList = JSON.parse(JSON.stringify(initialSysMenus))
let sysMenuId = initialNextId

function flattenSysMenus(menus) {
  const result = []
  menus.forEach((m) => {
    result.push(m)
    if (m.children && m.children.length > 0) {
      result.push(...flattenSysMenus(m.children))
    }
  })
  return result
}

function buildSysMenuTree(flatList, parentId = null) {
  const nodes = flatList.filter((m) => m.parentId === parentId).sort((a, b) => a.sort - b.sort)
  return nodes.map((node) => {
    const children = buildSysMenuTree(flatList, node.id)
    if (children.length > 0) {
      return { ...node, children }
    }
    return { ...node }
  })
}

function sysMenusToMenuItems(sysMenus) {
  return sysMenus
    .filter((m) => m.status === 'active' && m.menuType !== 'button')
    .sort((a, b) => a.sort - b.sort)
    .map((m) => {
      const item = {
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

/* ==================== Mock 接口 ==================== */

export default [
  {
    url: '/api/menu/list',
    method: 'get',
    timeout: 300,
    response: ({ headers }) => {
      const token = (headers.authorization || '').replace('Bearer ', '')
      const match = token.match(/mock-token-(.+?)-\d+/)
      const username = match?.[1] || 'user'

      let menus
      if (username === 'admin') {
        menus = sysMenusToMenuItems(sysMenuList)
      } else if (username === 'test') {
        menus = testMenus
      } else {
        menus = userMenus
      }

      return {
        code: 200,
        message: 'success',
        data: menus,
      }
    },
  },
  {
    url: '/api/menu/tree',
    method: 'get',
    timeout: 300,
    response: ({ query }) => {
      let flatList = flattenSysMenus(sysMenuList)
      if (query?.title) {
        const k = query.title.toLowerCase()
        flatList = flatList.filter(
          (m) => m.title.toLowerCase().includes(k) || m.path.toLowerCase().includes(k)
        )
      }
      if (query?.status) {
        flatList = flatList.filter((m) => m.status === query.status)
      }
      const tree = buildSysMenuTree(flatList)
      return {
        code: 200,
        message: 'success',
        data: tree,
      }
    },
  },
  {
    url: '/api/menu/create',
    method: 'post',
    timeout: 300,
    response: ({ body }) => {
      const payload = { ...body, parentId: body.parentId ?? null }
      const newMenu = {
        ...payload,
        id: sysMenuId++,
        createTime: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
        children: undefined,
      }
      const flatList = flattenSysMenus(sysMenuList)
      flatList.push(newMenu)
      sysMenuList = buildSysMenuTree(flatList)
      return {
        code: 200,
        message: 'success',
        data: newMenu,
      }
    },
  },
  {
    url: '/api/menu/update',
    method: 'post',
    timeout: 300,
    response: ({ body }) => {
      const { id, ...data } = body
      const flatList = flattenSysMenus(sysMenuList)
      const target = flatList.find((m) => m.id === id)
      if (!target) {
        return {
          code: 404,
          message: '菜单不存在',
          data: null,
        }
      }
      const payload = { ...data, parentId: data.parentId ?? null }
      Object.assign(target, payload)
      sysMenuList = buildSysMenuTree(flatList)
      return {
        code: 200,
        message: 'success',
        data: target,
      }
    },
  },
  {
    url: '/api/menu/delete',
    method: 'post',
    timeout: 300,
    response: ({ body }) => {
      const { id } = body
      const flatList = flattenSysMenus(sysMenuList)
      const target = flatList.find((m) => m.id === id)
      if (!target) {
        return {
          code: 404,
          message: '菜单不存在',
          data: null,
        }
      }

      const idsToDelete = new Set([id])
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
      return {
        code: 200,
        message: 'success',
        data: null,
      }
    },
  },
]
