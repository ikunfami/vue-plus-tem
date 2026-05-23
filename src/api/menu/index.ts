import { get, post } from '@/utils/http'
export * from './type'
import type { MenuItem, SysMenu } from './type'

/* ==================== 动态路由菜单接口 ==================== */

/**
 * 从后端获取动态路由/菜单数据
 * @returns 菜单树数据
 */
export function getMenuList(): Promise<{ data: MenuItem[] }> {
  return get<{ code: number; message: string; data: MenuItem[] }>({
    url: '/menu/list',
  }).then((res) => ({ data: res.data }))
}

/* ==================== 菜单管理 CRUD 接口 ==================== */

/**
 * 获取菜单树（用于菜单管理页面）
 */
export function getMenuTree(params?: { title?: string; status?: string }): Promise<SysMenu[]> {
  return get<{ code: number; message: string; data: SysMenu[] }>({
    url: '/menu/tree',
    config: { params },
  }).then((res) => res.data)
}

/**
 * 新增菜单
 */
export function createMenu(
  data: Omit<SysMenu, 'id' | 'createTime' | 'children'>
): Promise<SysMenu> {
  return post<{ code: number; message: string; data: SysMenu }>({
    url: '/menu/create',
    data,
  }).then((res) => res.data)
}

/**
 * 更新菜单
 */
export function updateMenu(
  id: number,
  data: Partial<Omit<SysMenu, 'id' | 'createTime' | 'children'>>
): Promise<SysMenu> {
  return post<{ code: number; message: string; data: SysMenu }>({
    url: '/menu/update',
    data: { id, ...data },
  }).then((res) => res.data)
}

/**
 * 删除菜单（级联删除子菜单）
 */
export function deleteMenu(id: number): Promise<void> {
  return post<{ code: number; message: string }>({
    url: '/menu/delete',
    data: { id },
  }).then(() => undefined)
}
