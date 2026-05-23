let mockRoleId = 4

const mockRoleList = [
  {
    id: 1,
    name: '管理员',
    code: 'admin',
    description: '拥有系统所有权限，可进行所有操作',
    permissions: ['user:manage', 'menu:manage', 'permission:manage', 'component:manage'],
    status: 'active',
    createTime: '2026-01-10 08:00:00',
  },
  {
    id: 2,
    name: '普通用户',
    code: 'user',
    description: '普通用户，仅拥有查看和部分操作权限',
    permissions: ['user:view', 'menu:view', 'component:view', 'permission:view'],
    status: 'active',
    createTime: '2026-01-15 10:30:00',
  },
  {
    id: 3,
    name: '测试用户',
    code: 'test',
    description: '测试专用角色，权限受限',
    permissions: ['user:view', 'component:view'],
    status: 'active',
    createTime: '2026-02-20 14:00:00',
  },
]

export default [
  {
    url: '/api/role/list',
    method: 'get',
    timeout: 300,
    response: ({ query }) => {
      let list = [...mockRoleList]
      if (query?.keyword) {
        const k = query.keyword.toLowerCase()
        list = list.filter(
          (r) => r.name.toLowerCase().includes(k) || r.code.toLowerCase().includes(k)
        )
      }
      if (query?.status) {
        list = list.filter((r) => r.status === query.status)
      }
      return {
        code: 200,
        message: 'success',
        data: { list, total: list.length },
      }
    },
  },
  {
    url: '/api/role/create',
    method: 'post',
    timeout: 300,
    response: ({ body }) => {
      const role = {
        ...body,
        id: mockRoleId++,
        createTime: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
      }
      mockRoleList.unshift(role)
      return {
        code: 200,
        message: 'success',
        data: role,
      }
    },
  },
  {
    url: '/api/role/update',
    method: 'post',
    timeout: 300,
    response: ({ body }) => {
      const { id, ...data } = body
      const idx = mockRoleList.findIndex((r) => r.id === id)
      if (idx === -1) {
        return {
          code: 404,
          message: '角色不存在',
          data: null,
        }
      }
      mockRoleList[idx] = { ...mockRoleList[idx], ...data }
      return {
        code: 200,
        message: 'success',
        data: mockRoleList[idx],
      }
    },
  },
  {
    url: '/api/role/delete',
    method: 'post',
    timeout: 300,
    response: ({ body }) => {
      const { id } = body
      const idx = mockRoleList.findIndex((r) => r.id === id)
      if (idx === -1) {
        return {
          code: 404,
          message: '角色不存在',
          data: null,
        }
      }
      mockRoleList.splice(idx, 1)
      return {
        code: 200,
        message: 'success',
        data: null,
      }
    },
  },
]
