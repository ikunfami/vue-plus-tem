import { get, post } from '@/utils/http'
export * from './type'
import type { UploadKeyItem } from './type'

/**
 * 获取上传Key列表
 */
export function getUploadKeyList(params?: {
  keyword?: string
  status?: string
}): Promise<{ list: UploadKeyItem[]; total: number }> {
  return get<{ code: number; message: string; data: { list: UploadKeyItem[]; total: number } }>({
    url: '/upload-key/list',
    config: { params },
  }).then((res) => res.data)
}

/**
 * 新增上传Key
 */
export function createUploadKey(
  data: Omit<UploadKeyItem, 'id' | 'createTime'>
): Promise<UploadKeyItem> {
  return post<{ code: number; message: string; data: UploadKeyItem }>({
    url: '/upload-key/create',
    data,
  }).then((res) => res.data)
}

/**
 * 更新上传Key
 */
export function updateUploadKey(
  id: number,
  data: Partial<Omit<UploadKeyItem, 'id' | 'createTime'>>
): Promise<UploadKeyItem> {
  return post<{ code: number; message: string; data: UploadKeyItem }>({
    url: '/upload-key/update',
    data: { id, ...data },
  }).then((res) => res.data)
}

/**
 * 删除上传Key
 */
export function deleteUploadKey(id: number): Promise<void> {
  return post<{ code: number; message: string }>({
    url: '/upload-key/delete',
    data: { id },
  }).then(() => undefined)
}

/**
 * 根据上传Key获取上传需求配置
 * @param key 上传Key标识
 * @param excludeId 排除的ID（编辑时排除自身）
 * @returns valid=true 时返回 config（allowedTypes/maxSize/maxCount）
 */
export function getUploadKeyConfig(
  key: string,
  excludeId?: number
): Promise<{
  valid: boolean
  config?: { allowedTypes: string[]; maxSize: number; maxCount: number }
  message?: string
}> {
  return get<{
    code: number
    message: string
    data: {
      valid: boolean
      config?: { allowedTypes: string[]; maxSize: number; maxCount: number }
      message?: string
    }
  }>({
    url: '/upload-key/config',
    config: { params: { key, excludeId } },
  }).then((res) => res.data)
}
