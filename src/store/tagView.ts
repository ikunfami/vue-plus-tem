import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { RouteLocationNormalized } from 'vue-router'

export interface TagView {
  name: string
  path: string
  title: string
  fullPath: string
  query?: Record<string, any>
  meta?: Record<string, any>
}

export const useTagViewStore = defineStore(
  'tagView',
  () => {
    // 已访问的标签列表
    const visitedViews = ref<TagView[]>([])
    // 缓存的视图列表（keep-alive）
    const cachedViews = ref<string[]>([])

    // 添加视图
    function addView(view: RouteLocationNormalized) {
      if (view.meta?.noTag) return
      const { name, path, meta, fullPath, query } = view
      const title = (meta?.title as string) || name || path
      const tag: TagView = {
        name: (name as string) || path,
        path,
        title,
        fullPath,
        query: { ...query },
        meta: { ...meta },
      }
      // 如果已存在则更新，否则添加
      const index = visitedViews.value.findIndex((v) => v.path === path)
      if (index >= 0) {
        visitedViews.value.splice(index, 1, tag)
      } else {
        visitedViews.value.push(tag)
      }

      // 确保首页始终放在第一位
      const homeIndex = visitedViews.value.findIndex((v) => v.path === '/home')
      if (homeIndex > 0) {
        const [homeTag] = visitedViews.value.splice(homeIndex, 1)
        visitedViews.value.unshift(homeTag)
      }
      // 添加到缓存
      if (name && !cachedViews.value.includes(name as string)) {
        if (!view.meta?.noCache) {
          cachedViews.value.push(name as string)
        }
      }
    }

    // 删除指定视图
    function delView(view: TagView) {
      const index = visitedViews.value.findIndex((v) => v.path === view.path)
      if (index >= 0) {
        visitedViews.value.splice(index, 1)
      }
      if (view.name) {
        const cacheIndex = cachedViews.value.indexOf(view.name)
        if (cacheIndex >= 0) {
          cachedViews.value.splice(cacheIndex, 1)
        }
      }
    }

    // 删除其他视图
    function delOthersViews(view: TagView) {
      visitedViews.value = visitedViews.value.filter((v) => {
        return v.path === view.path || v.meta?.affix
      })
      cachedViews.value = cachedViews.value.filter((name) => {
        return (
          name === view.name || visitedViews.value.some((v) => v.name === name && v.meta?.affix)
        )
      })
    }

    // 删除所有视图
    function delAllViews() {
      const affixTags = visitedViews.value.filter((v) => v.meta?.affix)
      visitedViews.value = affixTags
      cachedViews.value = affixTags.map((v) => v.name).filter(Boolean) as string[]
    }

    // 更新当前激活的标签（处理动态标题等）
    function updateVisitedView(view: RouteLocationNormalized) {
      const index = visitedViews.value.findIndex((v) => v.path === view.path)
      if (index >= 0) {
        const title = (view.meta?.title as string) || view.name || view.path
        visitedViews.value[index] = {
          ...visitedViews.value[index],
          title,
          fullPath: view.fullPath,
          query: { ...view.query },
          meta: { ...view.meta },
        }
      }
    }

    return {
      visitedViews,
      cachedViews,
      addView,
      delView,
      delOthersViews,
      delAllViews,
      updateVisitedView,
    }
  },
  {
    persist: true,
  }
)
