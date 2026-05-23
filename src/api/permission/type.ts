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
