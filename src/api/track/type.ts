/**
 * 埋点记录项
 */
export interface TrackRecord {
  /** 唯一标识 */
  id: string
  /** 事件标识（事件埋点时使用） */
  event?: string
  /** 事件名称/描述 */
  name?: string
  /** 路由路径（如 /user/list） */
  path?: string
  /** 完整路径（含查询参数，如 /user/list?page=1） */
  fullPath?: string
  /** 查询参数 JSON 字符串 */
  query?: string
  /** 来源页面路径 */
  fromPath?: string
  /** 页面标题 */
  title?: string
  /** 目标元素标签 */
  target?: string
  /** 附加数据 JSON 字符串 */
  data?: string
  /** 进入时间戳（页面访问） */
  enterTime?: number
  /** 离开时间戳 */
  leaveTime?: number
  /** 停留时长（ms） */
  duration?: number
  /** 点击时间戳（事件埋点） */
  clickTime?: number
  /** 用户ID */
  userId?: string | number
}

/**
 * 提交埋点参数
 */
export interface SubmitTrackParams {
  records: TrackRecord[]
}

/**
 * 事件埋点指令配置
 */
export interface TrackEventConfig {
  /** 事件标识（必填） */
  event: string
  /** 事件名称/描述 */
  name?: string
  /** 附加数据 */
  data?: Record<string, unknown>
}
