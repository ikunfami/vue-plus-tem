<template>
  <div ref="wrapperRef" class="context-menu-wrapper" @contextmenu.prevent="handleContextMenu">
    <slot />

    <Teleport to="body">
      <Transition name="context-menu-fade">
        <div v-show="visible" ref="menuRef" class="context-menu" :style="menuStyle" @click.stop>
          <ul class="context-menu-list">
            <li
              v-for="(item, index) in items"
              :key="index"
              class="context-menu-item"
              :class="{
                disabled: item.disabled,
                divided: item.divided,
              }"
              @click="handleItemClick(item)"
            >
              <el-icon v-if="item.icon" class="context-menu-icon">
                <component :is="item.icon" />
              </el-icon>
              <span class="context-menu-label">{{ item.label }}</span>
            </li>
          </ul>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick } from 'vue'

export interface ContextMenuItem {
  /** 菜单项文本 */
  label: string
  /** 图标组件 */
  icon?: string | unknown
  /** 是否禁用 */
  disabled?: boolean
  /** 是否在上方显示分割线 */
  divided?: boolean
  /** 点击回调 */
  handler?: () => void
}

interface Props {
  /** 菜单项列表 */
  items: ContextMenuItem[]
}

defineProps<Props>()

const visible = ref(false)
const menuX = ref(0)
const menuY = ref(0)
const menuRef = ref<HTMLElement | null>(null)
const wrapperRef = ref<HTMLElement | null>(null)

const menuStyle = computed(() => ({
  left: `${menuX.value}px`,
  top: `${menuY.value}px`,
}))

function handleContextMenu(e: MouseEvent) {
  menuX.value = e.clientX
  menuY.value = e.clientY
  visible.value = true
}

function handleItemClick(item: ContextMenuItem) {
  if (item.disabled) return
  item.handler?.()
  visible.value = false
}

function handleMouseDown(e: MouseEvent) {
  const menuEl = menuRef.value
  const wrapperEl = wrapperRef.value
  // 如果点击目标在菜单内部或触发区域内部，不关闭
  if (menuEl?.contains(e.target as Node) || wrapperEl?.contains(e.target as Node)) {
    return
  }
  visible.value = false
}

// 边界检测：防止菜单超出视口
watch(visible, async (val) => {
  if (val) {
    document.addEventListener('mousedown', handleMouseDown)
    await nextTick()
    const menuEl = menuRef.value
    if (menuEl) {
      const rect = menuEl.getBoundingClientRect()
      const winW = window.innerWidth
      const winH = window.innerHeight
      if (menuX.value + rect.width > winW) {
        menuX.value = winW - rect.width - 8
      }
      if (menuY.value + rect.height > winH) {
        menuY.value = winH - rect.height - 8
      }
    }
  } else {
    document.removeEventListener('mousedown', handleMouseDown)
  }
})
</script>

<style scoped lang="scss">
.context-menu-wrapper {
  display: inline-block;
}

.context-menu {
  position: fixed;
  z-index: 3000;
  min-width: 140px;
  padding: 4px 0;
  background: var(--panel-bg);
  border: 1px solid var(--border);
  border-radius: 6px;
  box-shadow: 0 4px 16px var(--shadow);
  user-select: none;
}

.context-menu-list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.context-menu-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  font-size: 13px;
  color: var(--text);
  cursor: pointer;
  transition:
    background 0.2s,
    color 0.2s;

  &:hover:not(.disabled) {
    background: var(--accent-bg);
    color: var(--accent);
  }

  &.disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  &.divided {
    border-top: 1px solid var(--border);
    margin-top: 4px;
    padding-top: 8px;
  }
}

.context-menu-icon {
  font-size: 14px;
  flex-shrink: 0;
}

.context-menu-label {
  white-space: nowrap;
}

/* 动画 */
.context-menu-fade-enter-active,
.context-menu-fade-leave-active {
  transition:
    opacity 0.15s ease,
    transform 0.15s ease;
}

.context-menu-fade-enter-from,
.context-menu-fade-leave-to {
  opacity: 0;
  transform: scale(0.96);
}
</style>
