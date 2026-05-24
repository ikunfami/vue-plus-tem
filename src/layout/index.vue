<script setup lang="ts">
import { computed, ref, provide, nextTick, onMounted } from 'vue'
import { useAppStore } from '@/store'
import { useTagViewStore } from '@/store/tagView'
import LeftTopBottom from './components/LeftTopBottom.vue'
import TopBottom from './components/TopBottom.vue'
import TopLeftRight from './components/TopLeftRight.vue'
import { useOnboarding } from '@/components/OnboardingGuide/useOnboarding'

const app = useAppStore()
const tagViewStore = useTagViewStore()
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
</script>

<template>
  <component :is="currentLayout">
    <router-view v-if="isRouterShow" v-slot="{ Component, route }">
      <keep-alive :include="tagViewStore.cachedViews">
        <component :is="Component" :key="route.path" />
      </keep-alive>
    </router-view>
  </component>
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
</style>
