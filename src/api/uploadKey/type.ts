/**
 * 上传Key类型定义
 */

export interface UploadKeyItem {
  /** ID */
  id: number
  /** Key名称 */
  name: string
  /** Key标识 */
  key: string
  /** 允许的文件类型 */
  allowedTypes: string[]
  /** 最大文件大小（MB） */
  maxSize: number
  /** 最大上传数量 */
  maxCount: number
  /** 上传地址 */
  uploadUrl: string
  /** 状态：active-启用 inactive-禁用 */
  status: 'active' | 'inactive'
  /** 创建时间 */
  createTime: string
  /** 备注 */
  remark?: string
}
