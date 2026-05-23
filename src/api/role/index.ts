import { get, post } from '@/utils/http'
export * from './type'
import type { RoleItem } from './type'

export const permissionOptions = [
  { label: '用户管理', value: 'user:manage' },
  { label: '用户查看', value: 'user:view' },
  { label: '用户新增', value: 'user:create' },
  { label: '用户编辑', value: 'user:edit' },
  { label: '用户删除', value: 'user:delete' },
  { label: '菜单管理', value: 'menu:manage' },
  { label: '菜单查看', value: 'menu:view' },
  { label: '菜单新增', value: 'menu:create' },
  { label: '菜单编辑', value: 'menu:edit' },
  { label: '菜单删除', value: 'menu:delete' },
  { label: '组件测试', value: 'component:manage' },
  { label: '组件查看', value: 'component:view' },
  { label: '组件操作', value: 'component:operate' },
  { label: '权限管理', value: 'permission:manage' },
  { label: '权限查看', value: 'permission:view' },
  { label: '权限新增', value: 'permission:create' },
  { label: '权限编辑', value: 'permission:edit' },
  { label: '权限删除', value: 'permission:delete' },
]

/**
 * 获取角色列表
 */
export function getRoleList(params?: {
  keyword?: string
  status?: string
}): Promise<{ list: RoleItem[]; total: number }> {
  return get<{ code: number; message: string; data: { list: RoleItem[]; total: number } }>({
    url: '/role/list',
    config: { params },
  }).then((res) => res.data)
}

/**
 * 新增角色
 */
export function createRole(data: Omit<RoleItem, 'id' | 'createTime'>): Promise<RoleItem> {
  return post<{ code: number; message: string; data: RoleItem }>({
    url: '/role/create',
    data,
  }).then((res) => res.data)
}

/**
 * 更新角色
 */
export function updateRole(
  id: number,
  data: Partial<Omit<RoleItem, 'id' | 'createTime'>>
): Promise<RoleItem> {
  return post<{ code: number; message: string; data: RoleItem }>({
    url: '/role/update',
    data: { id, ...data },
  }).then((res) => res.data)
}

/**
 * 删除角色
 */
export function deleteRole(id: number): Promise<void> {
  return post<{ code: number; message: string }>({
    url: '/role/delete',
    data: { id },
  }).then(() => undefined)
}
