<template>
  <div v-if="app.showTagView" class="tag-view-container" :class="[`style-${app.tagViewStyle}`]">
    <el-icon v-if="showArrow" class="arrow arrow-left" @click="scrollLeft">
      <ArrowLeft />
    </el-icon>

    <el-scrollbar ref="scrollbarRef" class="tag-view-scrollbar" @scroll="onScroll">
      <div ref="listRef" class="tag-view-list">
        <ContextMenu
          v-for="tag in tagViewStore.visitedViews"
          :key="tag.path"
          :items="getMenuItems(tag)"
        >
          <div
            :ref="(el) => setTagRef(el, tag.path)"
            class="tag-item"
            :class="{ active: isActive(tag) }"
            @click.middle="handleClose(tag)"
            @click.left="handleClick(tag)"
          >
            <span class="tag-title">{{ tag.title }}</span>
            <el-icon v-if="!tag.meta?.affix" class="tag-close" @click.stop="handleClose(tag)">
              <Close />
            </el-icon>
          </div>
        </ContextMenu>
      </div>
    </el-scrollbar>

    <el-icon v-if="showArrow" class="arrow arrow-right" @click="scrollRight">
      <ArrowRight />
    </el-icon>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, nextTick, onMounted, onUnmounted, inject } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAppStore } from '@/store'
import { useTagViewStore } from '@/store/tagView'
import { Close, ArrowLeft, ArrowRight } from '@element-plus/icons-vue'
import ContextMenu from '@/components/system/ContextMenu/index.vue'
import type { TagView } from '@/store/tagView'
import type { ContextMenuItem } from '@/components/system/ContextMenu/index.vue'

const route = useRoute()
const router = useRouter()
const app = useAppStore()
const tagViewStore = useTagViewStore()
const { t } = useI18n()

const scrollbarRef = ref<any>(null)
const listRef = ref<HTMLDivElement | null>(null)
const tagRefs = ref<Record<string, HTMLElement>>({})
const scrollLeftVal = ref(0)
const showArrow = ref(false)

function setTagRef(el: any, path: string) {
  if (el) tagRefs.value[path] = el
}

function onScroll({ scrollLeft }: { scrollLeft: number }) {
  scrollLeftVal.value = scrollLeft
}

function scrollTo(offset: number) {
  scrollbarRef.value?.setScrollLeft?.(offset)
}

function scrollLeft() {
  scrollTo(Math.max(0, scrollLeftVal.value - 200))
}

function scrollRight() {
  scrollTo(scrollLeftVal.value + 200)
}

/** 检测是否需要显示左右箭头 */
function checkOverflow() {
  nextTick(() => {
    const wrap = scrollbarRef.value?.$el?.querySelector('.el-scrollbar__wrap')
    const list = listRef.value
    if (!wrap || !list) return
    showArrow.value = list.scrollWidth > wrap.clientWidth
  })
}

/** 将激活的标签滚动到可视区域 */
function scrollToActiveTag() {
  nextTick(() => {
    const activeEl = tagRefs.value[route.path]
    const wrap = scrollbarRef.value?.$el?.querySelector('.el-scrollbar__wrap')
    if (!activeEl || !wrap) return

    const wrapWidth = wrap.clientWidth
    const activeLeft = activeEl.offsetLeft
    const activeWidth = activeEl.clientWidth

    if (activeLeft < scrollLeftVal.value) {
      scrollTo(activeLeft - 10)
    } else if (activeLeft + activeWidth > scrollLeftVal.value + wrapWidth) {
      scrollTo(activeLeft + activeWidth - wrapWidth + 10)
    }
  })
}

watch(() => tagViewStore.visitedViews.length, checkOverflow, { flush: 'post' })
watch(() => route.path, scrollToActiveTag, { flush: 'post' })

onMounted(() => {
  checkOverflow()
  scrollToActiveTag()
  window.addEventListener('resize', checkOverflow)
})

onUnmounted(() => {
  window.removeEventListener('resize', checkOverflow)
})

function isActive(tag: TagView) {
  return tag.path === route.path
}

function handleClick(tag: TagView) {
  if (tag.path === route.path) return
  router.push({ path: tag.fullPath, query: tag.query })
}

function handleClose(tag: TagView) {
  const index = tagViewStore.visitedViews.findIndex((v) => v.path === tag.path)
  tagViewStore.delView(tag)
  if (isActive(tag)) {
    const nextTag = tagViewStore.visitedViews[index] || tagViewStore.visitedViews[index - 1]
    if (nextTag) {
      router.push({ path: nextTag.fullPath, query: nextTag.query })
    } else {
      router.push('/home')
    }
  }
}

function getMenuItems(tag: TagView): ContextMenuItem[] {
  const items: ContextMenuItem[] = [
    { label: t('settings.refreshPage'), handler: () => refreshTag(tag) },
  ]
  if (!tag.meta?.affix) {
    items.push({ label: t('settings.closeTag'), handler: () => handleClose(tag) })
  }
  items.push(
    { label: t('settings.closeOthersTags'), handler: () => tagViewStore.delOthersViews(tag) },
    { label: t('settings.closeAllTags'), handler: () => closeAllTags() }
  )
  return items
}

const refreshPage = inject<() => void>('refreshPage')

function refreshTag(tag: TagView) {
  if (isActive(tag)) {
    refreshPage?.()
  } else {
    router.push({ path: tag.fullPath, query: tag.query }).then(() => {
      setTimeout(() => refreshPage?.(), 0)
    })
  }
}

function closeAllTags() {
  tagViewStore.delAllViews()
  const affixTags = tagViewStore.visitedViews.filter((v) => v.meta?.affix)
  if (affixTags.length) {
    router.push({ path: affixTags[0].fullPath, query: affixTags[0].query })
  } else {
    router.push('/home')
  }
}
</script>

<style scoped lang="scss">
// ==================== 公共样式 ====================
.tag-view-container {
  display: flex;
  align-items: center;
  height: 40px;
  padding: 0 12px;
  background: var(--panel-bg);
  border-bottom: 1px solid var(--border);
  box-shadow: 0 1px 4px var(--shadow);
}

.tag-view-scrollbar {
  flex: 1;
  min-width: 0;
}

.arrow {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: var(--text-light);
  cursor: pointer;
  border-radius: 4px;
  transition: all 0.2s;

  &:hover {
    color: var(--accent);
    background: var(--accent-bg);
  }
}

.tag-view-list {
  display: flex;
  align-items: center;
  white-space: nowrap;
  padding: 4px 0;
}

.tag-title {
  max-width: 120px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

// ==================== 默认风格 ====================
.style-default {
  .tag-view-list {
    gap: 6px;
  }

  .tag-item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 28px;
    padding: 0 10px;
    font-size: 13px;
    color: var(--text);
    background: var(--bg);
    border: 1px solid var(--border);
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.2s;
    user-select: none;

    &:hover {
      background: var(--accent-bg);
      border-color: var(--accent);
    }

    &.active {
      background: var(--accent);
      border-color: var(--accent);
      color: #fff;

      .tag-close {
        color: #fff;
        opacity: 1;
        &:hover {
          color: #fff;
          background: rgba(255, 255, 255, 0.2);
        }
      }
    }
  }

  .tag-close {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    font-size: 12px;
    color: var(--text-light);
    transition: all 0.2s;

    &:hover {
      color: var(--text);
      background: var(--border);
    }
  }
}

// ==================== Chrome 风格 ====================
.style-chrome {
  height: 38px;
  padding: 0 8px;
  background: var(--panel-bg);
  border-bottom: 1px solid var(--border);
  box-shadow: none;

  .tag-view-list {
    gap: 0;
    padding: 6px 0 0;
    align-items: flex-end;
  }

  .tag-item {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 32px;
    padding: 0 14px;
    padding-right: 8px;
    font-size: 13px;
    color: var(--text-light);
    background: transparent;
    border: none;
    border-radius: 8px 8px 0 0;
    cursor: pointer;
    transition: color 0.2s;
    user-select: none;
    margin: 0 4px;

    &:hover {
      color: var(--text);

      .tag-close {
        opacity: 1;
      }
    }

    &.active {
      background: var(--bg);
      color: var(--accent);
      z-index: 2;

      // 左侧下角内凹弧度
      &::before {
        content: '';
        position: absolute;
        bottom: 0;
        left: -8px;
        width: 8px;
        height: 8px;
        border-bottom-right-radius: 8px;
        box-shadow: 2px 2px 0 var(--bg);
      }

      // 右侧下角内凹弧度
      &::after {
        content: '';
        position: absolute;
        bottom: 0;
        right: -8px;
        width: 8px;
        height: 8px;
        border-bottom-left-radius: 8px;
        box-shadow: -2px 2px 0 var(--bg);
      }

      .tag-close {
        opacity: 1;
        color: var(--accent);
      }
    }
  }

  .tag-close {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    font-size: 12px;
    color: var(--text-light);
    opacity: 0;
    transition: all 0.2s;

    &:hover {
      color: var(--text);
      background: var(--border);
    }
  }
}
</style>
