let mockPermissionId = 21

const mockPermissionList = [
  {
    id: 1,
    name: '用户管理',
    code: 'user:manage',
    type: 'catalog',
    parentId: null,
    sort: 1,
    description: '用户管理模块权限',
    status: 'active',
    createTime: '2026-01-01 00:00:00',
    children: [
      {
        id: 2,
        name: '用户查看',
        code: 'user:view',
        type: 'button',
        parentId: 1,
        sort: 1,
        description: '查看用户列表',
        status: 'active',
        createTime: '2026-01-01 00:00:00',
      },
      {
        id: 3,
        name: '用户新增',
        code: 'user:create',
        type: 'button',
        parentId: 1,
        sort: 2,
        description: '新增用户',
        status: 'active',
        createTime: '2026-01-01 00:00:00',
      },
      {
        id: 4,
        name: '用户编辑',
        code: 'user:edit',
        type: 'button',
        parentId: 1,
        sort: 3,
        description: '编辑用户信息',
        status: 'active',
        createTime: '2026-01-01 00:00:00',
      },
      {
        id: 5,
        name: '用户删除',
        code: 'user:delete',
        type: 'button',
        parentId: 1,
        sort: 4,
        description: '删除用户',
        status: 'active',
        createTime: '2026-01-01 00:00:00',
      },
    ],
  },
  {
    id: 6,
    name: '菜单管理',
    code: 'menu:manage',
    type: 'catalog',
    parentId: null,
    sort: 2,
    description: '菜单管理模块权限',
    status: 'active',
    createTime: '2026-01-01 00:00:00',
    children: [
      {
        id: 7,
        name: '菜单查看',
        code: 'menu:view',
        type: 'button',
        parentId: 6,
        sort: 1,
        description: '查看菜单列表',
        status: 'active',
        createTime: '2026-01-01 00:00:00',
      },
      {
        id: 8,
        name: '菜单新增',
        code: 'menu:create',
        type: 'button',
        parentId: 6,
        sort: 2,
        description: '新增菜单',
        status: 'active',
        createTime: '2026-01-01 00:00:00',
      },
      {
        id: 9,
        name: '菜单编辑',
        code: 'menu:edit',
        type: 'button',
        parentId: 6,
        sort: 3,
        description: '编辑菜单信息',
        status: 'active',
        createTime: '2026-01-01 00:00:00',
      },
      {
        id: 10,
        name: '菜单删除',
        code: 'menu:delete',
        type: 'button',
        parentId: 6,
        sort: 4,
        description: '删除菜单',
        status: 'active',
        createTime: '2026-01-01 00:00:00',
      },
    ],
  },
  {
    id: 11,
    name: '组件测试',
    code: 'component:manage',
    type: 'catalog',
    parentId: null,
    sort: 3,
    description: '组件测试模块权限',
    status: 'active',
    createTime: '2026-01-01 00:00:00',
    children: [
      {
        id: 12,
        name: '组件查看',
        code: 'component:view',
        type: 'button',
        parentId: 11,
        sort: 1,
        description: '查看组件测试页面',
        status: 'active',
        createTime: '2026-01-01 00:00:00',
      },
      {
        id: 13,
        name: '组件操作',
        code: 'component:operate',
        type: 'button',
        parentId: 11,
        sort: 2,
        description: '操作组件测试功能',
        status: 'active',
        createTime: '2026-01-01 00:00:00',
      },
    ],
  },
  {
    id: 14,
    name: '权限管理',
    code: 'permission:manage',
    type: 'catalog',
    parentId: null,
    sort: 4,
    description: '权限管理模块权限',
    status: 'active',
    createTime: '2026-01-01 00:00:00',
    children: [
      {
        id: 15,
        name: '权限查看',
        code: 'permission:view',
        type: 'button',
        parentId: 14,
        sort: 1,
        description: '查看权限列表',
        status: 'active',
        createTime: '2026-01-01 00:00:00',
      },
      {
        id: 16,
        name: '权限新增',
        code: 'permission:create',
        type: 'button',
        parentId: 14,
        sort: 2,
        description: '新增权限',
        status: 'active',
        createTime: '2026-01-01 00:00:00',
      },
      {
        id: 17,
        name: '权限编辑',
        code: 'permission:edit',
        type: 'button',
        parentId: 14,
        sort: 3,
        description: '编辑权限信息',
        status: 'active',
        createTime: '2026-01-01 00:00:00',
      },
      {
        id: 18,
        name: '权限删除',
        code: 'permission:delete',
        type: 'button',
        parentId: 14,
        sort: 4,
        description: '删除权限',
        status: 'active',
        createTime: '2026-01-01 00:00:00',
      },
    ],
  },
]

function flatten(list) {
  const result = []
  list.forEach((item) => {
    const { children, ...rest } = item
    result.push(rest)
    if (children && children.length > 0) {
      result.push(...flatten(children))
    }
  })
  return result
}

function buildTree(list) {
  const map = {}
  const roots = []
  list.forEach((item) => {
    map[item.id] = { ...item, children: [] }
  })
  Object.values(map).forEach((item) => {
    if (item.parentId && map[item.parentId]) {
      if (!map[item.parentId].children) map[item.parentId].children = []
      map[item.parentId].children.push(item)
    } else {
      roots.push(item)
    }
  })
  return roots.sort((a, b) => a.sort - b.sort)
}

function cascadeDelete(id) {
  const idsToDelete = new Set([id])
  let changed = true
  const flatList = flatten(mockPermissionList)
  while (changed) {
    changed = false
    flatList.forEach((item) => {
      if (item.parentId != null && idsToDelete.has(item.parentId) && !idsToDelete.has(item.id)) {
        idsToDelete.add(item.id)
        changed = true
      }
    })
  }
  const remaining = flatList.filter((item) => !idsToDelete.has(item.id))
  // 重建 mockPermissionList
  const newTree = buildTree(remaining)
  mockPermissionList.length = 0
  newTree.forEach((item) => mockPermissionList.push(item))
}

export default [
  {
    url: '/api/permission/tree',
    method: 'get',
    timeout: 300,
    response: () => {
      return {
        code: 200,
        message: 'success',
        data: JSON.parse(JSON.stringify(mockPermissionList)),
      }
    },
  },
  {
    url: '/api/permission/list',
    method: 'get',
    timeout: 300,
    response: ({ query }) => {
      let list = flatten(mockPermissionList)
      if (query?.keyword) {
        const k = query.keyword.toLowerCase()
        list = list.filter(
          (p) => p.name.toLowerCase().includes(k) || p.code.toLowerCase().includes(k)
        )
      }
      if (query?.type) {
        list = list.filter((p) => p.type === query.type)
      }
      if (query?.status) {
        list = list.filter((p) => p.status === query.status)
      }
      return {
        code: 200,
        message: 'success',
        data: { list, total: list.length },
      }
    },
  },
  {
    url: '/api/permission/parent-options',
    method: 'get',
    timeout: 200,
    response: () => {
      const list = flatten(mockPermissionList).filter(
        (p) => p.type === 'catalog' || p.type === 'menu'
      )
      return {
        code: 200,
        message: 'success',
        data: list.map((p) => ({ id: p.id, name: p.name })),
      }
    },
  },
  {
    url: '/api/permission/create',
    method: 'post',
    timeout: 300,
    response: ({ body }) => {
      const item = {
        ...body,
        id: mockPermissionId++,
        createTime: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
      }
      const flatList = flatten(mockPermissionList)
      flatList.push(item)
      const newTree = buildTree(flatList)
      mockPermissionList.length = 0
      newTree.forEach((n) => mockPermissionList.push(n))
      return {
        code: 200,
        message: 'success',
        data: item,
      }
    },
  },
  {
    url: '/api/permission/update',
    method: 'post',
    timeout: 300,
    response: ({ body }) => {
      const { id, ...data } = body
      const flatList = flatten(mockPermissionList)
      const idx = flatList.findIndex((p) => p.id === id)
      if (idx === -1) {
        return {
          code: 404,
          message: '权限不存在',
          data: null,
        }
      }
      flatList[idx] = { ...flatList[idx], ...data }
      const newTree = buildTree(flatList)
      mockPermissionList.length = 0
      newTree.forEach((n) => mockPermissionList.push(n))
      return {
        code: 200,
        message: 'success',
        data: flatList[idx],
      }
    },
  },
  {
    url: '/api/permission/delete',
    method: 'post',
    timeout: 300,
    response: ({ body }) => {
      const { id } = body
      const flatList = flatten(mockPermissionList)
      const target = flatList.find((p) => p.id === id)
      if (!target) {
        return {
          code: 404,
          message: '权限不存在',
          data: null,
        }
      }
      cascadeDelete(id)
      return {
        code: 200,
        message: 'success',
        data: null,
      }
    },
  },
]
