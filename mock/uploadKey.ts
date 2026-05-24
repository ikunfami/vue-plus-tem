let mockUploadKeyId = 4

const mockUploadKeyList = [
  {
    id: 1,
    name: '通用图片上传',
    key: 'common_image',
    allowedTypes: ['image/jpeg', 'image/png', 'image/gif'],
    maxSize: 5,
    maxCount: 9,
    uploadUrl: '/api/upload/image',
    status: 'active',
    createTime: '2026-01-05 10:00:00',
    remark: '用于文章、评论等场景的图片上传',
  },
  {
    id: 2,
    name: '文档上传',
    key: 'document',
    allowedTypes: ['application/pdf', 'text/plain', 'application/json'],
    maxSize: 20,
    maxCount: 5,
    uploadUrl: '/api/upload/document',
    status: 'active',
    createTime: '2026-01-08 14:30:00',
    remark: '用于资料下载、文档管理等场景',
  },
  {
    id: 3,
    name: '头像上传',
    key: 'avatar',
    allowedTypes: ['image/jpeg', 'image/png'],
    maxSize: 2,
    maxCount: 1,
    uploadUrl: '/api/upload/avatar',
    status: 'active',
    createTime: '2026-01-10 09:15:00',
    remark: '用户头像上传，仅允许单张',
  },
]

export default [
  {
    url: '/api/upload-key/list',
    method: 'get',
    timeout: 300,
    response: ({ query }) => {
      let list = [...mockUploadKeyList]
      if (query?.keyword) {
        const k = query.keyword.toLowerCase()
        list = list.filter(
          (item) =>
            item.name.toLowerCase().includes(k) ||
            item.key.toLowerCase().includes(k) ||
            (item.remark && item.remark.toLowerCase().includes(k))
        )
      }
      if (query?.status) {
        list = list.filter((item) => item.status === query.status)
      }
      return {
        code: 200,
        message: 'success',
        data: { list, total: list.length },
      }
    },
  },
  {
    url: '/api/upload-key/create',
    method: 'post',
    timeout: 300,
    response: ({ body }) => {
      const item = {
        ...body,
        id: mockUploadKeyId++,
        createTime: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
      }
      mockUploadKeyList.push(item)
      return {
        code: 200,
        message: 'success',
        data: item,
      }
    },
  },
  {
    url: '/api/upload-key/update',
    method: 'post',
    timeout: 300,
    response: ({ body }) => {
      const { id, ...data } = body
      const idx = mockUploadKeyList.findIndex((item) => item.id === id)
      if (idx === -1) {
        return {
          code: 404,
          message: '上传Key不存在',
          data: null,
        }
      }
      mockUploadKeyList[idx] = { ...mockUploadKeyList[idx], ...data }
      return {
        code: 200,
        message: 'success',
        data: mockUploadKeyList[idx],
      }
    },
  },
  {
    url: '/api/upload-key/delete',
    method: 'post',
    timeout: 300,
    response: ({ body }) => {
      const { id } = body
      const idx = mockUploadKeyList.findIndex((item) => item.id === id)
      if (idx === -1) {
        return {
          code: 404,
          message: '上传Key不存在',
          data: null,
        }
      }
      mockUploadKeyList.splice(idx, 1)
      return {
        code: 200,
        message: 'success',
        data: null,
      }
    },
  },
  {
    url: '/api/upload-key/config',
    method: 'get',
    timeout: 200,
    response: ({ query }) => {
      const key = query?.key?.trim()
      const excludeId = query?.excludeId ? Number(query.excludeId) : undefined
      if (!key) {
        return {
          code: 400,
          message: 'Key标识不能为空',
          data: { valid: false, message: 'Key标识不能为空' },
        }
      }
      const item = mockUploadKeyList.find((i) => i.key === key)
      if (!item) {
        return {
          code: 200,
          message: 'success',
          data: { valid: false, message: 'Key不存在' },
        }
      }
      // 编辑时排除自身
      if (excludeId !== undefined && item.id === excludeId) {
        return {
          code: 200,
          message: 'success',
          data: { valid: false },
        }
      }
      if (item.status !== 'active') {
        return {
          code: 200,
          message: 'success',
          data: { valid: false, message: 'Key已禁用' },
        }
      }
      return {
        code: 200,
        message: 'success',
        data: {
          valid: true,
          config: {
            allowedTypes: item.allowedTypes,
            maxSize: item.maxSize,
            maxCount: item.maxCount,
            uploadUrl: item.uploadUrl,
          },
        },
      }
    },
  },
]
