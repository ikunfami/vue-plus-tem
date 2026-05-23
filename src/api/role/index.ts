/**
 * 角色管理 API
 */

export interface RoleItem {
  id: number
  name: string
  code: string
  description: string
  permissions: string[]
  status: 'active' | 'inactive'
  createTime: string
}

let mockRoleId = 4

const mockRoleList: RoleItem[] = [
  {
    id: 1,
    name: '管理员',
    code: 'admin',
    description: '拥有系统所有权限，可进行所有操作',
    permissions: ['user:manage', 'role:manage', 'menu:manage', 'system:config'],
    status: 'active',
    createTime: '2026-01-10 08:00:00',
  },
  {
    id: 2,
    name: '普通用户',
    code: 'user',
    description: '普通用户，仅拥有查看和部分操作权限',
    permissions: ['user:view', 'product:view', 'order:view'],
    status: 'active',
    createTime: '2026-01-15 10:30:00',
  },
  {
    id: 3,
    name: '测试用户',
    code: 'test',
    description: '测试专用角色，权限受限',
    permissions: ['user:view'],
    status: 'active',
    createTime: '2026-02-20 14:00:00',
  },
]

export const permissionOptions = [
  { label: '用户管理', value: 'user:manage' },
  { label: '角色管理', value: 'role:manage' },
  { label: '菜单管理', value: 'menu:manage' },
  { label: '部门管理', value: 'dept:manage' },
  { label: '系统配置', value: 'system:config' },
  { label: '商品管理', value: 'product:manage' },
  { label: '订单管理', value: 'order:manage' },
  { label: '数据统计', value: 'statistics:view' },
  { label: '日志查看', value: 'log:view' },
]

/**
 * 获取角色列表
 */
export function getRoleList(params?: {
  keyword?: string
  status?: string
}): Promise<{ list: RoleItem[]; total: number }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let list = [...mockRoleList]
      if (params?.keyword) {
        const k = params.keyword.toLowerCase()
        list = list.filter(
          (r) => r.name.toLowerCase().includes(k) || r.code.toLowerCase().includes(k)
        )
      }
      if (params?.status) {
        list = list.filter((r) => r.status === params.status)
      }
      resolve({ list, total: list.length })
    }, 300)
  })
}

/**
 * 新增角色
 */
export function createRole(data: Omit<RoleItem, 'id' | 'createTime'>): Promise<RoleItem> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const role: RoleItem = {
        ...data,
        id: mockRoleId++,
        createTime: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
      }
      mockRoleList.unshift(role)
      resolve(role)
    }, 300)
  })
}

/**
 * 更新角色
 */
export function updateRole(
  id: number,
  data: Partial<Omit<RoleItem, 'id' | 'createTime'>>
): Promise<RoleItem> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const idx = mockRoleList.findIndex((r) => r.id === id)
      if (idx === -1) return reject(new Error('角色不存在'))
      mockRoleList[idx] = { ...mockRoleList[idx], ...data }
      resolve(mockRoleList[idx])
    }, 300)
  })
}

/**
 * 删除角色
 */
export function deleteRole(id: number): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const idx = mockRoleList.findIndex((r) => r.id === id)
      if (idx === -1) return reject(new Error('角色不存在'))
      mockRoleList.splice(idx, 1)
      resolve()
    }, 300)
  })
}
