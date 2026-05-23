/**
 * 菜单项数据结构（用于路由生成）
 */
export interface MenuItem {
  /** 菜单路径 */
  path: string
  /** 组件路径（用于动态导入） */
  component?: string
  /** 路由名称 */
  name?: string
  /** 重定向路径 */
  redirect?: string
  /** 菜单标题 */
  title: string
  /** 图标 */
  icon?: string
  /** 是否隐藏 */
  hidden?: boolean
  /** 权限标识 */
  permission?: string
  /** 子菜单 */
  children?: MenuItem[]
  /** 其他元数据 */
  meta?: Record<string, any>
}

/**
 * 系统菜单项（用于菜单管理页面）
 */
export interface SysMenu {
  id: number
  parentId: number | null
  title: string
  name: string
  path: string
  component?: string
  icon?: string
  sort: number
  status: 'active' | 'inactive'
  hidden: boolean
  keepAlive?: boolean
  permission?: string
  redirect?: string
  menuType: 'directory' | 'menu' | 'button'
  createTime: string
  children?: SysMenu[]
}
