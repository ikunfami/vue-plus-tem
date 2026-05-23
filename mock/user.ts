let mockUserId = 6

const mockUserList = [
  {
    id: 1,
    username: 'admin',
    nickname: '管理员',
    email: 'admin@example.com',
    phone: '13800138000',
    role: 'admin',
    status: 'active',
    createTime: '2026-01-15 09:30:00',
  },
  {
    id: 2,
    username: 'zhangsan',
    nickname: '张三',
    email: 'zhangsan@example.com',
    phone: '13800138001',
    role: 'user',
    status: 'active',
    createTime: '2026-02-10 14:20:00',
  },
  {
    id: 3,
    username: 'lisi',
    nickname: '李四',
    email: 'lisi@example.com',
    phone: '13800138002',
    role: 'user',
    status: 'inactive',
    createTime: '2026-03-05 11:00:00',
  },
  {
    id: 4,
    username: 'wangwu',
    nickname: '王五',
    email: 'wangwu@example.com',
    phone: '13800138003',
    role: 'test',
    status: 'active',
    createTime: '2026-04-12 16:45:00',
  },
  {
    id: 5,
    username: 'zhaoliu',
    nickname: '赵六',
    email: 'zhaoliu@example.com',
    phone: '13800138004',
    role: 'user',
    status: 'active',
    createTime: '2026-05-01 08:15:00',
  },
]

export default [
  {
    url: '/api/auth/login',
    method: 'post',
    timeout: 300,
    response: ({ body }) => {
      const { username } = body
      return {
        code: 200,
        message: 'success',
        data: {
          token: `mock-token-${username}-${Date.now()}`,
        },
      }
    },
  },
  {
    url: '/api/auth/info',
    method: 'get',
    timeout: 300,
    response: ({ headers }) => {
      const token = (headers.authorization || '').replace('Bearer ', '')
      const match = token.match(/mock-token-(.+?)-\d+/)
      const username = match?.[1] || 'user'
      const roles = username === 'admin' ? ['admin'] : username === 'test' ? ['test'] : ['user']

      return {
        code: 200,
        message: 'success',
        data: {
          id: username === 'admin' ? 1 : 2,
          username,
          nickname: username === 'admin' ? '管理员' : username === 'test' ? '测试用户' : username,
          avatar: '',
          email: `${username}@example.com`,
          phone: '',
          roles,
          permissions: roles.includes('admin') ? ['*'] : [],
        },
      }
    },
  },
  {
    url: '/api/user/list',
    method: 'get',
    timeout: 300,
    response: ({ query }) => {
      let list = [...mockUserList]
      if (query?.keyword) {
        const k = query.keyword.toLowerCase()
        list = list.filter(
          (u) =>
            u.username.toLowerCase().includes(k) ||
            u.nickname.includes(k) ||
            u.email.toLowerCase().includes(k)
        )
      }
      if (query?.role) {
        list = list.filter((u) => u.role === query.role)
      }
      if (query?.status) {
        list = list.filter((u) => u.status === query.status)
      }
      const total = list.length
      const page = Number(query?.page) || 1
      const pageSize = Number(query?.pageSize) || 10
      const start = (page - 1) * pageSize
      list = list.slice(start, start + pageSize)
      return {
        code: 200,
        message: 'success',
        data: { list, total },
      }
    },
  },
  {
    url: '/api/user/create',
    method: 'post',
    timeout: 300,
    response: ({ body }) => {
      const user = {
        ...body,
        id: mockUserId++,
        createTime: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
      }
      mockUserList.unshift(user)
      return {
        code: 200,
        message: 'success',
        data: user,
      }
    },
  },
  {
    url: '/api/user/update',
    method: 'post',
    timeout: 300,
    response: ({ body }) => {
      const { id, ...data } = body
      const idx = mockUserList.findIndex((u) => u.id === id)
      if (idx === -1) {
        return {
          code: 404,
          message: '用户不存在',
          data: null,
        }
      }
      mockUserList[idx] = { ...mockUserList[idx], ...data }
      return {
        code: 200,
        message: 'success',
        data: mockUserList[idx],
      }
    },
  },
  {
    url: '/api/user/delete',
    method: 'post',
    timeout: 300,
    response: ({ body }) => {
      const { id } = body
      const idx = mockUserList.findIndex((u) => u.id === id)
      if (idx === -1) {
        return {
          code: 404,
          message: '用户不存在',
          data: null,
        }
      }
      mockUserList.splice(idx, 1)
      return {
        code: 200,
        message: 'success',
        data: null,
      }
    },
  },
]
