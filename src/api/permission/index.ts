/**
 * 权限管理 API
 */

export type PermissionType = 'catalog' | 'menu' | 'button' | 'api'

export interface PermissionItem {
  id: number
  name: string
  code: string
  type: PermissionType
  parentId: number | null
  sort: number
  description: string
  status: 'active' | 'inactive'
  createTime: string
  children?: PermissionItem[]
}

let mockPermissionId = 22

const mockPermissionList: PermissionItem[] = [
  {
    id: 1,
    name: '系统管理',
    code: 'system',
    type: 'catalog',
    parentId: null,
    sort: 1,
    description: '系统管理模块',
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
      {
        id: 6,
        name: '角色查看',
        code: 'role:view',
        type: 'button',
        parentId: 1,
        sort: 5,
        description: '查看角色列表',
        status: 'active',
        createTime: '2026-01-01 00:00:00',
      },
      {
        id: 7,
        name: '角色新增',
        code: 'role:create',
        type: 'button',
        parentId: 1,
        sort: 6,
        description: '新增角色',
        status: 'active',
        createTime: '2026-01-01 00:00:00',
      },
      {
        id: 8,
        name: '角色编辑',
        code: 'role:edit',
        type: 'button',
        parentId: 1,
        sort: 7,
        description: '编辑角色信息',
        status: 'active',
        createTime: '2026-01-01 00:00:00',
      },
      {
        id: 9,
        name: '角色删除',
        code: 'role:delete',
        type: 'button',
        parentId: 1,
        sort: 8,
        description: '删除角色',
        status: 'active',
        createTime: '2026-01-01 00:00:00',
      },
      {
        id: 10,
        name: '菜单管理',
        code: 'menu:manage',
        type: 'menu',
        parentId: 1,
        sort: 9,
        description: '管理系统菜单',
        status: 'active',
        createTime: '2026-01-01 00:00:00',
      },
      {
        id: 11,
        name: '权限管理',
        code: 'permission:manage',
        type: 'menu',
        parentId: 1,
        sort: 10,
        description: '管理系统权限',
        status: 'active',
        createTime: '2026-01-01 00:00:00',
      },
    ],
  },
  {
    id: 12,
    name: '商品管理',
    code: 'product',
    type: 'catalog',
    parentId: null,
    sort: 2,
    description: '商品管理模块',
    status: 'active',
    createTime: '2026-01-01 00:00:00',
    children: [
      {
        id: 13,
        name: '商品查看',
        code: 'product:view',
        type: 'button',
        parentId: 12,
        sort: 1,
        description: '查看商品列表',
        status: 'active',
        createTime: '2026-01-01 00:00:00',
      },
      {
        id: 14,
        name: '商品新增',
        code: 'product:create',
        type: 'button',
        parentId: 12,
        sort: 2,
        description: '新增商品',
        status: 'active',
        createTime: '2026-01-01 00:00:00',
      },
      {
        id: 15,
        name: '商品编辑',
        code: 'product:edit',
        type: 'button',
        parentId: 12,
        sort: 3,
        description: '编辑商品信息',
        status: 'active',
        createTime: '2026-01-01 00:00:00',
      },
      {
        id: 16,
        name: '商品删除',
        code: 'product:delete',
        type: 'button',
        parentId: 12,
        sort: 4,
        description: '删除商品',
        status: 'active',
        createTime: '2026-01-01 00:00:00',
      },
    ],
  },
  {
    id: 17,
    name: '订单管理',
    code: 'order',
    type: 'catalog',
    parentId: null,
    sort: 3,
    description: '订单管理模块',
    status: 'active',
    createTime: '2026-01-01 00:00:00',
    children: [
      {
        id: 18,
        name: '订单查看',
        code: 'order:view',
        type: 'button',
        parentId: 17,
        sort: 1,
        description: '查看订单列表',
        status: 'active',
        createTime: '2026-01-01 00:00:00',
      },
      {
        id: 19,
        name: '订单新增',
        code: 'order:create',
        type: 'button',
        parentId: 17,
        sort: 2,
        description: '新增订单',
        status: 'active',
        createTime: '2026-01-01 00:00:00',
      },
      {
        id: 20,
        name: '订单编辑',
        code: 'order:edit',
        type: 'button',
        parentId: 17,
        sort: 3,
        description: '编辑订单信息',
        status: 'active',
        createTime: '2026-01-01 00:00:00',
      },
      {
        id: 21,
        name: '订单删除',
        code: 'order:delete',
        type: 'button',
        parentId: 17,
        sort: 4,
        description: '删除订单',
        status: 'active',
        createTime: '2026-01-01 00:00:00',
      },
    ],
  },
]

function flatten(list: PermissionItem[]): PermissionItem[] {
  const result: PermissionItem[] = []
  list.forEach((item) => {
    const { children, ...rest } = item
    result.push(rest)
    if (children && children.length > 0) {
      result.push(...flatten(children))
    }
  })
  return result
}

function buildTree(list: PermissionItem[]): PermissionItem[] {
  const map: Record<number, PermissionItem> = {}
  const roots: PermissionItem[] = []
  list.forEach((item) => {
    map[item.id] = { ...item, children: [] }
  })
  Object.values(map).forEach((item) => {
    if (item.parentId && map[item.parentId]) {
      if (!map[item.parentId].children) map[item.parentId].children = []
      map[item.parentId].children!.push(item)
    } else {
      roots.push(item)
    }
  })
  return roots.sort((a, b) => a.sort - b.sort)
}

/**
 * 获取权限树
 */
export function getPermissionTree(): Promise<PermissionItem[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(JSON.parse(JSON.stringify(mockPermissionList)))
    }, 300)
  })
}

/**
 * 获取权限列表（平铺）
 */
export function getPermissionList(params?: {
  keyword?: string
  type?: string
  status?: string
}): Promise<{ list: PermissionItem[]; total: number }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let list = flatten(mockPermissionList)
      if (params?.keyword) {
        const k = params.keyword.toLowerCase()
        list = list.filter(
          (p) => p.name.toLowerCase().includes(k) || p.code.toLowerCase().includes(k)
        )
      }
      if (params?.type) {
        list = list.filter((p) => p.type === params.type)
      }
      if (params?.status) {
        list = list.filter((p) => p.status === params.status)
      }
      resolve({ list, total: list.length })
    }, 300)
  })
}

/**
 * 获取权限父级选项（目录和菜单）
 */
export function getPermissionParentOptions(): Promise<{ id: number; name: string }[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const list = flatten(mockPermissionList).filter(
        (p) => p.type === 'catalog' || p.type === 'menu'
      )
      resolve(list.map((p) => ({ id: p.id, name: p.name })))
    }, 200)
  })
}

/**
 * 新增权限
 */
export function createPermission(
  data: Omit<PermissionItem, 'id' | 'createTime'>
): Promise<PermissionItem> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const item: PermissionItem = {
        ...data,
        id: mockPermissionId++,
        createTime: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
      }
      mockPermissionList.push(item)
      if (item.parentId) {
        const parent = mockPermissionList.find((p) => p.id === item.parentId)
        if (parent) {
          if (!parent.children) parent.children = []
          parent.children.push(item)
        }
      }
      resolve(item)
    }, 300)
  })
}

/**
 * 更新权限
 */
export function updatePermission(
  id: number,
  data: Partial<Omit<PermissionItem, 'id' | 'createTime'>>
): Promise<PermissionItem> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const flatList = flatten(mockPermissionList)
      const idx = flatList.findIndex((p) => p.id === id)
      if (idx === -1) return reject(new Error('权限不存在'))
      // 简化处理：直接修改平铺数据
      flatList[idx] = { ...flatList[idx], ...data }
      resolve(flatList[idx])
    }, 300)
  })
}

/**
 * 删除权限
 */
export function deletePermission(id: number): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const idx = mockPermissionList.findIndex((p) => p.id === id)
      if (idx !== -1) {
        mockPermissionList.splice(idx, 1)
        return resolve()
      }
      // 在子节点中查找
      for (const parent of mockPermissionList) {
        if (parent.children) {
          const cIdx = parent.children.findIndex((c) => c.id === id)
          if (cIdx !== -1) {
            parent.children.splice(cIdx, 1)
            return resolve()
          }
        }
      }
      reject(new Error('权限不存在'))
    }, 300)
  })
}
