<script setup lang="ts">
import { computed, ref, provide, nextTick, onMounted, watch } from 'vue'
import { useAppStore } from '@/store'
import { useTagViewStore } from '@/store/tagView'
import { useUserStore } from '@/store/user'
import { drawTextWatermark } from '@/utils/watermark'
import LeftTopBottom from './components/LeftTopBottom.vue'
import TopBottom from './components/TopBottom.vue'
import TopLeftRight from './components/TopLeftRight.vue'
import { useOnboarding } from '@/components/OnboardingGuide/useOnboarding'

const app = useAppStore()
const tagViewStore = useTagViewStore()
const userStore = useUserStore()
const { startGuide } = useOnboarding()

onMounted(() => {
  startGuide()
})

const layoutMap = {
  'left-top-bottom': LeftTopBottom,
  'top-bottom': TopBottom,
  'top-left-right': TopLeftRight,
}

const currentLayout = computed(() => {
  return layoutMap[app.layoutType] || LeftTopBottom
})

// 页面刷新
const isRouterShow = ref(true)
const refreshPage = () => {
  isRouterShow.value = false
  nextTick(() => {
    isRouterShow.value = true
  })
}
provide('refreshPage', refreshPage)

// ========== 全局水印 ==========
const watermarkBg = ref('')

/** 替换水印文字中的占位符 */
const resolvedWatermarkText = computed(() => {
  const raw = '{username}'
  return raw.replace(/\{username\}/g, userStore.userInfo.username || '未知用户')
})

function renderGlobalWatermark() {
  if (!app.showWatermark || !userStore.isLoggedIn) {
    watermarkBg.value = ''
    return
  }
  const isDark = document.documentElement.classList.contains('dark')
  watermarkBg.value = drawTextWatermark({
    text: resolvedWatermarkText.value,
    fontSize: 14,
    color: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)',
    rotate: -30,
    gapX: 180,
    gapY: 120,
    opacity: 1,
  })
}

watch(
  () => [app.showWatermark, userStore.isLoggedIn, resolvedWatermarkText.value, app.themeMode],
  renderGlobalWatermark,
  { immediate: true }
)
</script>

<template>
  <component :is="currentLayout">
    <router-view v-if="isRouterShow" v-slot="{ Component, route }">
      <keep-alive :include="tagViewStore.cachedViews">
        <component :is="Component" :key="route.path" />
      </keep-alive>
    </router-view>
  </component>

  <!-- 全局水印层 -->
  <div
    v-if="watermarkBg"
    class="global-watermark"
    :style="{
      backgroundImage: `url(${watermarkBg})`,
      zIndex: 9999,
    }"
  />
</template>

<style lang="scss">
// ===== 布局根元素公共基础 =====
.layout-ltb,
.layout-tb,
.layout-tlr {
  height: 100%;
  overflow: hidden;
}

// ===== Logo 公共样式 =====
.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
  color: var(--text-h);
  flex-shrink: 0;
  height: 60px;
  justify-content: center;
}

.logo-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: var(--accent);
  color: #fff;
  font-size: 16px;
  flex-shrink: 0;
}

// ===== 侧边栏公共样式 =====
.sidebar {
  width: 220px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  border-right: 1px solid var(--border);
  background: var(--panel-bg);
  transition: width 0.3s ease;

  &.collapsed {
    width: 64px;
  }
}

// ===== 折叠按钮公共样式 =====
.toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 44px;
  border: none;
  border-top: 1px solid var(--border);
  background: transparent;
  color: var(--text);
  cursor: pointer;
  font-size: 14px;
  transition: color 0.2s;

  &:hover {
    color: var(--accent);
  }
}

// ===== 内容区公共样式 =====
.content {
  flex: 1;
  padding: 20px;
  overflow: auto;
  min-width: 0;
}

// ===== 全局水印层 =====
.global-watermark {
  position: fixed;
  inset: 0;
  pointer-events: none;
  background-repeat: repeat;
}
</style>
