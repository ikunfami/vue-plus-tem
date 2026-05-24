/**
 * 用户埋点工具
 * 记录用户页面访问行为，支持本地缓存 + 批量上报
 */

import { submitTrack } from '@/api'
import { config } from '@/config'
import type { TrackRecord } from '@/api'

/** localStorage key：待发送记录 */
const PENDING_KEY = 'vue_plus_track_pending'
/** localStorage key：当前页面记录 */
const CURRENT_KEY = 'vue_plus_track_current'

/**
 * 生成唯一ID
 */
function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

/**
 * 读取待发送记录
 */
function getPendingRecords(): TrackRecord[] {
  try {
    const data = localStorage.getItem(PENDING_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

/**
 * 保存待发送记录
 */
function savePendingRecords(records: TrackRecord[]) {
  localStorage.setItem(PENDING_KEY, JSON.stringify(records))
}

/**
 * 读取当前页面记录
 */
function getCurrentRecord(): TrackRecord | null {
  try {
    const data = localStorage.getItem(CURRENT_KEY)
    return data ? JSON.parse(data) : null
  } catch {
    return null
  }
}

/**
 * 保存当前页面记录
 */
function saveCurrentRecord(record: TrackRecord | null) {
  if (record) {
    localStorage.setItem(CURRENT_KEY, JSON.stringify(record))
  } else {
    localStorage.removeItem(CURRENT_KEY)
  }
}

/**
 * 发送埋点记录（批量）
 */
async function sendRecords(records: TrackRecord[]): Promise<boolean> {
  if (!records.length) return true
  try {
    await submitTrack({ records })
    if (import.meta.env.VITE_DEBUG === 'true') {
      records.forEach((r) => {
        if (r.event) {
          console.log('[Track:Event]', r.event, r.name, r.data)
        } else {
          console.log('[Track:Page]', r.path, r.title, r.duration + 'ms')
        }
      })
    }
    return true
  } catch (error) {
    console.error('[Track] send failed:', error)
    return false
  }
}

/**
 * 发送所有待发送记录
 */
export async function flushPending(): Promise<void> {
  const pending = getPendingRecords()
  if (!pending.length) return

  savePendingRecords([])

  const success = await sendRecords(pending)
  if (!success) {
    const existing = getPendingRecords()
    savePendingRecords([...existing, ...pending])
  }
}

/**
 * 记录页面进入
 * 页面切换时自动结算上一个页面
 * @param options 路径信息
 * @param title 页面标题
 * @param userId 用户ID（可选）
 */
export function trackEnter(
  options: { path: string; fullPath: string; query?: Record<string, unknown>; fromPath?: string },
  title: string,
  userId?: string | number
) {
  const current = getCurrentRecord()

  if (current) {
    current.leaveTime = Date.now()
    current.duration = current.leaveTime - current.enterTime
    const pending = getPendingRecords()
    pending.push(current)
    savePendingRecords(pending)
  }

  const newRecord: TrackRecord = {
    id: generateId(),
    path: options.path,
    fullPath: options.fullPath,
    query: options.query ? JSON.stringify(options.query) : undefined,
    fromPath: options.fromPath,
    title,
    enterTime: Date.now(),
    userId,
  }
  saveCurrentRecord(newRecord)

  // 异步发送 pending，不阻塞导航
  flushPending().catch(() => {})
}

/**
 * 结算当前页面并全部发送
 * 用于页面关闭前（beforeunload）
 */
export function trackLeaveAndFlush(): void {
  const current = getCurrentRecord()
  const pending = getPendingRecords()

  if (current) {
    current.leaveTime = Date.now()
    current.duration = current.leaveTime - current.enterTime
    pending.push(current)
    saveCurrentRecord(null)
  }

  if (!pending.length) return

  savePendingRecords([])

  const data = JSON.stringify({ records: pending })
  const baseURL = config.api.main.baseURL || ''
  const url = `${baseURL}/api/track/submit`

  // 优先使用 sendBeacon
  if (navigator.sendBeacon) {
    const blob = new Blob([data], { type: 'application/json' })
    const sent = navigator.sendBeacon(url, blob)
    if (sent) return
  }

  // sendBeacon 失败时使用同步 XHR 兜底
  try {
    const xhr = new XMLHttpRequest()
    xhr.open('POST', url, false)
    xhr.setRequestHeader('Content-Type', 'application/json')
    xhr.send(data)
  } catch {
    // 全部失败则保存回 pending，等待下次打开补发
    savePendingRecords(pending)
  }
}

/**
 * 记录点击事件埋点
 * @param options 事件信息
 */
export function trackEvent(options: {
  event: string
  name?: string
  target?: string
  data?: Record<string, unknown>
}) {
  const record: TrackRecord = {
    id: generateId(),
    event: options.event,
    name: options.name || options.event,
    target: options.target,
    path: window.location.pathname,
    fullPath: window.location.href,
    data: options.data ? JSON.stringify(options.data) : undefined,
    clickTime: Date.now(),
  }

  console.log('[Track:Event] trigger →', options.event, options.name || '', options.data || '')

  // 事件埋点直接发送，不缓存（因为通常数据量小、实时性要求高）
  sendRecords([record]).catch(() => {
    // 发送失败时放入 pending，后续由页面切换或关闭时统一发送
    const pending = getPendingRecords()
    pending.push(record)
    savePendingRecords(pending)
  })
}

/**
 * 初始化埋点系统
 * - 结算上次未完成的记录（用户直接关闭浏览器）
 * - 补发所有待发送记录
 * - 注册 beforeunload 监听
 * @param userId 当前用户ID
 */
export function initTracking(userId?: string | number) {
  const lastCurrent = getCurrentRecord()
  if (lastCurrent) {
    lastCurrent.leaveTime = Date.now()
    lastCurrent.duration = lastCurrent.leaveTime - lastCurrent.enterTime
    lastCurrent.userId = userId ?? lastCurrent.userId
    const pending = getPendingRecords()
    pending.push(lastCurrent)
    savePendingRecords(pending)
    saveCurrentRecord(null)
  }

  flushPending().catch(() => {})

  window.addEventListener('beforeunload', () => {
    trackLeaveAndFlush()
  })
}
