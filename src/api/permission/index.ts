import { get, post } from '@/utils/http'
export * from './type'
import type { PermissionItem } from './type'

/**
 * 获取权限树
 */
export function getPermissionTree(): Promise<PermissionItem[]> {
  return get<{ code: number; message: string; data: PermissionItem[] }>({
    url: '/permission/tree',
  }).then((res) => res.data)
}

/**
 * 获取权限列表（平铺）
 */
export function getPermissionList(params?: {
  keyword?: string
  type?: string
  status?: string
}): Promise<{ list: PermissionItem[]; total: number }> {
  return get<{ code: number; message: string; data: { list: PermissionItem[]; total: number } }>({
    url: '/permission/list',
    config: { params },
  }).then((res) => res.data)
}

/**
 * 获取权限父级选项（目录和菜单）
 */
export function getPermissionParentOptions(): Promise<{ id: number; name: string }[]> {
  return get<{ code: number; message: string; data: { id: number; name: string }[] }>({
    url: '/permission/parent-options',
  }).then((res) => res.data)
}

/**
 * 新增权限
 */
export function createPermission(
  data: Omit<PermissionItem, 'id' | 'createTime'>
): Promise<PermissionItem> {
  return post<{ code: number; message: string; data: PermissionItem }>({
    url: '/permission/create',
    data,
  }).then((res) => res.data)
}

/**
 * 更新权限
 */
export function updatePermission(
  id: number,
  data: Partial<Omit<PermissionItem, 'id' | 'createTime'>>
): Promise<PermissionItem> {
  return post<{ code: number; message: string; data: PermissionItem }>({
    url: '/permission/update',
    data: { id, ...data },
  }).then((res) => res.data)
}

/**
 * 删除权限
 */
export function deletePermission(id: number): Promise<void> {
  return post<{ code: number; message: string }>({
    url: '/permission/delete',
    data: { id },
  }).then(() => undefined)
}
