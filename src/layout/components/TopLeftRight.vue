<script setup lang="ts">
import * as icons from '@element-plus/icons-vue'
import { useI18n } from 'vue-i18n'
import { useMenuStore } from '@/store/menu'
import { useAppStore } from '@/store/app'
import type { MenuItem } from '@/api/menu'
import TopNavBar from '@/components/system/TopNavBar/index.vue'

const route = useRoute()
const router = useRouter()
const app = useAppStore()
const menuStore = useMenuStore()
const { t } = useI18n()

const iconMap = icons as Record<string, unknown>

// 中文标题 -> i18n key 映射
const titleMap: Record<string, string> = {
  首页: 'common.home',
  仪表盘: 'menu.dashboard',
  分析页: 'menu.analysis',
  工作台: 'menu.workplace',
  系统管理: 'menu.system',
  用户管理: 'menu.user',
  角色管理: 'menu.role',
  菜单管理: 'menu.menu',
  权限管理: 'menu.permission',
  部门管理: 'menu.dept',
  日志管理: 'menu.log',
  操作日志: 'menu.operationLog',
  登录日志: 'menu.loginLog',
  配置管理: 'menu.config',
  基础配置: 'menu.basicConfig',
  网站设置: 'menu.webConfig',
  邮件设置: 'menu.emailConfig',
  商品管理: 'menu.product',
  商品列表: 'menu.productList',
  分类管理: 'menu.category',
  品牌管理: 'menu.brand',
  订单管理: 'menu.order',
  订单列表: 'menu.orderList',
  退款管理: 'menu.refund',
  数据统计: 'menu.statistics',
  销售统计: 'menu.salesStats',
  用户统计: 'menu.userStats',
  组件测试: 'menu.componentTest',
  基础测试: 'menu.basicTest',
}

function translateTitle(title: string) {
  const key = titleMap[title]
  return key ? t(key) : title
}

// 首页菜单
const homeMenu: MenuItem = {
  path: '/home',
  title: '首页',
  icon: 'HomeFilled',
}

// 一级菜单数据（顶部水平菜单）
const firstLevelMenus = computed(() => {
  const list = menuStore.menuList
  if (list.length === 0) return [homeMenu]
  if (list[0]?.path === '/home') return list
  return [homeMenu, ...list]
})

// 当前激活的一级菜单路径
const activeFirstLevel = computed(() => {
  const path = route.path
  if (path === '/home') return '/home'
  for (const menu of firstLevelMenus.value) {
    if (menu.path !== '/home' && (path.startsWith(menu.path + '/') || path === menu.path)) {
      return menu.path
    }
  }
  return ''
})

// 当前一级菜单
const currentFirstLevelMenu = computed(() => {
  return firstLevelMenus.value.find((m) => m.path === activeFirstLevel.value)
})

// 二级菜单数据（左侧垂直菜单）
const secondLevelMenus = computed(() => {
  const menu = currentFirstLevelMenu.value
  if (!menu) return []
  if (menu.children && menu.children.length > 0) return menu.children
  // 如果当前菜单没有子级，就把自身显示在左侧
  return [menu]
})

// 一级菜单点击
const handleFirstLevelSelect = (path: string) => {
  const menu = firstLevelMenus.value.find((m) => m.path === path)
  if (!menu) return
  if (path === '/home') {
    router.push('/home')
    return
  }
  if (menu.redirect) {
    router.push(menu.redirect)
  } else if (menu.children && menu.children.length > 0) {
    router.push(menu.children[0].path)
  } else {
    router.push(path)
  }
}

// 二级菜单点击
const handleSecondLevelSelect = (path: string) => {
  if (path !== route.path) {
    router.push(path)
  }
}
</script>

<template>
  <div class="layout-tlr">
    <!-- 顶部：logo + 一级菜单 + nav-right -->
    <header class="topbar">
      <div class="topbar-left">
        <div class="logo">
          <span class="logo-icon">V</span>
          <span class="logo-text">{{ app.systemName }}</span>
        </div>
        <div class="top-menu">
          <el-menu
            mode="horizontal"
            :default-active="activeFirstLevel"
            @select="handleFirstLevelSelect"
          >
            <el-menu-item v-for="item in firstLevelMenus" :key="item.path" :index="item.path">
              <el-icon v-if="item.icon">
                <component :is="iconMap[item.icon]" />
              </el-icon>
              <span>{{ translateTitle(item.title) }}</span>
            </el-menu-item>
          </el-menu>
        </div>
      </div>
      <TopNavBar :show-breadcrumb="false" class="top-nav-right" />
    </header>

    <!-- 下面：左侧二级菜单 + 右侧内容 -->
    <div class="body">
      <aside class="sidebar" :class="{ collapsed: app.sidebarCollapsed }">
        <div class="submenu-wrap">
          <el-menu
            mode="vertical"
            :default-active="route.path"
            :collapse="app.sidebarCollapsed"
            :unique-opened="true"
            @select="handleSecondLevelSelect"
          >
            <MenuItem v-for="item in secondLevelMenus" :key="item.path" :item="item" />
          </el-menu>
        </div>
        <button class="toggle" @click="app.toggleSidebar">
          <span>{{ app.sidebarCollapsed ? '→' : '←' }}</span>
        </button>
      </aside>
      <main class="content">
        <slot />
      </main>
    </div>
  </div>
</template>

<style scoped lang="scss">
.layout-tlr {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
}

.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 60px;
  padding: 0 20px;
  border-bottom: 1px solid var(--border);
  background: var(--panel-bg);
  gap: 20px;
}

.topbar-left {
  display: flex;
  align-items: center;
  gap: 20px;
  flex: 1;
  min-width: 0;
  height: 100%;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
  color: var(--text-h);
  flex-shrink: 0;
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
}

.top-menu {
  flex: 1;
  min-width: 0;
  height: 100%;
  overflow: visible;

  :deep(.el-menu) {
    width: 100%;
    border-bottom: none;
    background-color: transparent;
  }
}

.top-nav-right {
  width: 300px;
}

.body {
  display: flex;
  flex: 1;
  min-height: 0;
}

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

.submenu-wrap {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;

  :deep(.el-menu) {
    border-right: none;
    background-color: transparent;
  }
}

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

.content {
  flex: 1;
  padding: 20px;
  overflow: auto;
  min-width: 0;
}
</style>
