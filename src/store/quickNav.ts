import { defineStore } from 'pinia'
import type { MenuItem } from '@/api'

export interface QuickNavItem {
  path: string
  title: string
  icon?: string
}

export const useQuickNavStore = defineStore(
  'quickNav',
  () => {
    /** 已添加的快捷入口 */
    const list = ref<QuickNavItem[]>([])

    /** 添加 */
    function add(item: QuickNavItem) {
      if (list.value.some((n) => n.path === item.path)) return
      list.value.push(item)
    }

    /** 移除 */
    function remove(path: string) {
      const idx = list.value.findIndex((n) => n.path === path)
      if (idx > -1) list.value.splice(idx, 1)
    }

    /** 排序 */
    function reorder(newList: QuickNavItem[]) {
      list.value = newList
    }

    /** 清空 */
    function clear() {
      list.value = []
    }

    /** 是否已添加 */
    function has(path: string) {
      return list.value.some((n) => n.path === path)
    }

    return {
      list,
      add,
      remove,
      reorder,
      clear,
      has,
    }
  },
  {
    persist: true,
  }
)
