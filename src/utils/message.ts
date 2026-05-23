import { ElMessage, type MessageHandler } from 'element-plus'
import { useAppStore } from '@/store'

/**
 * 消息队列，用于管理同时显示的消息数量
 */
const queue: MessageHandler[] = []

/**
 * 获取最大同时显示的消息数量（从 App Store 读取）
 */
function getMaxCount(): number {
  return useAppStore().message?.maxCount ?? 3
}

/**
 * 将消息处理器添加到队列中
 * 如果超过最大数量，则关闭最早的消息
 * @param handler - 消息处理器
 */
function push(handler: MessageHandler) {
  queue.push(handler)
  if (queue.length > getMaxCount()) {
    const old = queue.shift()
    old?.close()
  }
}

/**
 * 从队列中移除消息处理器
 * @param handler - 要移除的消息处理器
 */
function remove(handler: MessageHandler) {
  const idx = queue.indexOf(handler)
  if (idx > -1) queue.splice(idx, 1)
}

/**
 * 显示错误消息
 * @param message - 错误提示信息
 */
export function msgError(message: string) {
  const handler = ElMessage.error({
    message,
    onClose: () => remove(handler),
  })
  push(handler)
}

/**
 * 显示成功消息
 * @param message - 成功提示信息
 */
export function msgSuccess(message: string) {
  const handler = ElMessage.success({
    message,
    onClose: () => remove(handler),
  })
  push(handler)
}

/**
 * 显示警告消息
 * @param message - 警告提示信息
 */
export function msgWarning(message: string) {
  const handler = ElMessage.warning({
    message,
    onClose: () => remove(handler),
  })
  push(handler)
}
