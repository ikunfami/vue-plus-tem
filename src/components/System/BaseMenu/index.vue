<template>
  <div class="base-menu" :class="[mode, { collapsed: isCollapsed && mode === 'vertical' }]">
    <el-menu
      :default-active="activeMenu"
      :collapse="isCollapsed && mode === 'vertical'"
      :unique-opened="true"
      :mode="mode"
      @select="handleMenuSelect"
    >
      <MenuItem v-for="item in menuData" :key="item.path" :item="item" />
    </el-menu>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import MenuItem from '@/components/System/MenuItem/index.vue'
import { useAppStore } from '@/store'
import { useMenuStore } from '@/store/menu'

interface Props {
  mode?: 'vertical' | 'horizontal'
}

withDefaults(defineProps<Props>(), {
  mode: 'vertical',
})

const router = useRouter()
const route = useRoute()
const appStore = useAppStore()
const menuStore = useMenuStore()

// 是否折叠（仅垂直模式有效）
const isCollapsed = computed(() => appStore.sidebarCollapsed)

// 当前激活的菜单
const activeMenu = computed(() => route.path)

// 固定首页菜单（与固定路由对应，不写入动态菜单数据）
const homeMenu = {
  path: '/home',
  title: '首页',
  icon: 'HomeFilled',
}

// 从 store 获取菜单数据，并在最前面插入首页
const menuData = computed(() => {
  const list = menuStore.menuList
  if (list.length === 0) return []
  // 避免重复添加
  if (list[0].path === '/home') return list
  return [homeMenu, ...list]
})

// 处理菜单选择
const handleMenuSelect = (path: string) => {
  if (path !== route.path) {
    router.push(path)
  }
}
</script>

<style scoped lang="scss">
.base-menu {
  // 垂直模式样式
  &.vertical {
    height: 100%;
    overflow-y: auto;
    overflow-x: hidden;

    // 自定义滚动条样式
    &::-webkit-scrollbar {
      width: 6px;
    }

    &::-webkit-scrollbar-thumb {
      background: var(--border);
      border-radius: 3px;

      &:hover {
        background: var(--text-light);
      }
    }

    :deep(.el-menu) {
      border-right: none;
      background-color: transparent;
    }

    // 折叠时的样式调整
    &.collapsed {
      :deep(.el-sub-menu__title) {
        padding: 0 !important;
        justify-content: center;
      }
    }
  }

  // 水平模式样式
  &.horizontal {
    width: 100%;

    :deep(.el-menu) {
      width: 100%;
      border-bottom: none;
      background-color: transparent;
    }
  }
}
</style>
