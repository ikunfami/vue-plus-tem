/**
 * 事件埋点指令 v-track
 *
 * 使用方式：
 * 1. 字符串简写（事件标识）：
 *    <button v-track="'login'">登录</button>
 *
 * 2. 对象形式（完整配置）：
 *    <button v-track="{ event: 'login', name: '登录按钮', data: { type: 'wechat' } }">登录</button>
 *
 * 3. 自定义触发事件（默认 click）：
 *    <div v-track:mouseenter="'hover_banner'">Banner</div>
 *
 * 4. 修饰符：
 *    <button v-track.once="'submit'">只触发一次</button>
 */

import type { App, DirectiveBinding, ObjectDirective } from 'vue'
import { nextTick } from 'vue'
import { trackEvent } from '@/utils/track'

/**
 * 解析指令绑定值
 */
function parseConfig(
  value: unknown
): { event: string; name?: string; data?: Record<string, unknown> } | null {
  if (typeof value === 'string') {
    return { event: value }
  }
  if (value && typeof value === 'object') {
    const obj = value as Record<string, unknown>
    if (typeof obj.event === 'string') {
      return {
        event: obj.event,
        name: typeof obj.name === 'string' ? obj.name : undefined,
        data:
          obj.data && typeof obj.data === 'object'
            ? (obj.data as Record<string, unknown>)
            : undefined,
      }
    }
  }
  console.warn('[v-track] 绑定值格式错误，期望 string 或 { event: string }')
  return null
}

/**
 * 获取指令绑定的实际 DOM 元素
 * Vue 组件上使用时，返回组件的根 DOM 元素
 */
function getEl(el: HTMLElement): HTMLElement {
  // 如果 el 不是 HTMLElement（比如是组件实例），尝试取 $el
  if (!(el instanceof HTMLElement)) {
    const comp = el as unknown as { $el?: HTMLElement }
    if (comp.$el instanceof HTMLElement) {
      return comp.$el
    }
  }
  return el
}

// 用一个 WeakMap 存储每个元素的事件处理器，方便卸载时清理
const handlerMap = new WeakMap<HTMLElement, { event: string; handler: EventListener }>()

const vTrack: ObjectDirective<HTMLElement> = {
  async mounted(el, binding) {
    await nextTick()
    const targetEl = getEl(el)
    const triggerEvent = binding.arg || 'click'
    const config = parseConfig(binding.value)
    if (!config) return

    const modifiers = binding.modifiers

    const handler = (e: Event) => {
      if (modifiers.stop) {
        e.stopPropagation()
      }
      if (modifiers.prevent) {
        e.preventDefault()
      }

      trackEvent({
        event: config.event,
        name: config.name || config.event,
        target: targetEl.tagName.toLowerCase(),
        data: config.data,
      })

      if (modifiers.once) {
        targetEl.removeEventListener(triggerEvent, handler)
        handlerMap.delete(targetEl)
      }
    }

    targetEl.addEventListener(triggerEvent, handler, {
      capture: modifiers.capture,
      passive: modifiers.passive,
    })
    handlerMap.set(targetEl, { event: triggerEvent, handler })
  },

  async updated(el, binding) {
    await nextTick()
    const targetEl = getEl(el)
    const oldInfo = handlerMap.get(targetEl)
    const triggerEvent = binding.arg || 'click'

    if (oldInfo) {
      targetEl.removeEventListener(oldInfo.event, oldInfo.handler)
    }

    const config = parseConfig(binding.value)
    if (!config) return

    const modifiers = binding.modifiers

    const handler = (e: Event) => {
      if (modifiers.stop) {
        e.stopPropagation()
      }
      if (modifiers.prevent) {
        e.preventDefault()
      }

      trackEvent({
        event: config.event,
        name: config.name || config.event,
        target: targetEl.tagName.toLowerCase(),
        data: config.data,
      })

      if (modifiers.once) {
        targetEl.removeEventListener(triggerEvent, handler)
        handlerMap.delete(targetEl)
      }
    }

    targetEl.addEventListener(triggerEvent, handler, {
      capture: modifiers.capture,
      passive: modifiers.passive,
    })
    handlerMap.set(targetEl, { event: triggerEvent, handler })
  },

  unmounted(el) {
    const targetEl = getEl(el)
    const info = handlerMap.get(targetEl)
    if (info) {
      targetEl.removeEventListener(info.event, info.handler)
      handlerMap.delete(targetEl)
    }
  },
}

export default vTrack

export function install(app: App) {
  app.directive('track', vTrack)
}
