<template>
  <div class="top-nav-bar">
    <!-- 左侧：面包屑 -->
    <div v-if="app.showBreadcrumbSwitch && app.layoutType === 'left-top-bottom'" class="nav-left">
      <el-breadcrumb separator="/">
        <el-breadcrumb-item v-for="item in breadcrumbs" :key="item.path" :to="item.to">
          {{ item.title }}
        </el-breadcrumb-item>
      </el-breadcrumb>
    </div>

    <!-- 右侧：功能按钮 -->
    <div class="nav-right">
      <!-- 全局搜索 -->
      <template v-if="app.showGlobalSearch">
        <!-- 图标按钮样式 -->
        <el-tooltip
          v-if="app.globalSearchStyle === 'icon'"
          content="搜索页面 (Ctrl+K)"
          placement="bottom"
        >
          <el-button text @click="openSearch">
            <el-icon><Search /></el-icon>
          </el-button>
        </el-tooltip>

        <!-- 输入框样式 -->
        <div v-else class="search-input-trigger" @click="openSearch">
          <el-icon :size="12"><Search /></el-icon>
          <span class="search-input-trigger-text">搜索页面</span>
          <span class="search-input-trigger-shortcut">Ctrl K</span>
        </div>
      </template>

      <!-- 文档链接 -->
      <el-tooltip :content="$t('navbar.doc')" placement="bottom">
        <el-button text @click="handleDoc">
          <el-icon><Document /></el-icon>
        </el-button>
      </el-tooltip>

      <!-- 全屏切换 -->
      <el-tooltip
        v-if="app.showFullscreenSwitch"
        :content="isFullscreen ? $t('navbar.exitFullscreen') : $t('navbar.fullscreen')"
        placement="bottom"
      >
        <el-button text @click="toggleFullscreen">
          <el-icon><component :is="isFullscreen ? Expand : FullScreen" /></el-icon>
        </el-button>
      </el-tooltip>

      <!-- 消息通知 -->
      <el-dropdown trigger="click">
        <el-badge :value="messageCount" :max="99">
          <el-button text>
            <el-icon><Bell /></el-icon>
          </el-button>
        </el-badge>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item v-for="msg in messages" :key="msg.id">
              <div class="message-item">
                <span class="message-title">{{ msg.title }}</span>
                <span class="message-time">{{ msg.time }}</span>
              </div>
            </el-dropdown-item>
            <el-dropdown-item divided>
              <el-button text type="primary" size="small">{{
                $t('navbar.viewAllMessage')
              }}</el-button>
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>

      <!-- 语言切换 -->
      <el-tooltip
        v-if="app.showLanguageSwitch"
        :content="$t('settings.language')"
        placement="bottom"
      >
        <el-dropdown trigger="click" @command="handleChangeLocale">
          <el-button text>
            <el-icon><Switch /></el-icon>
          </el-button>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="zh-CN" :class="{ active: app.locale === 'zh-CN' }"
                >简体中文</el-dropdown-item
              >
              <el-dropdown-item command="zh-TW" :class="{ active: app.locale === 'zh-TW' }"
                >繁體中文</el-dropdown-item
              >
              <el-dropdown-item command="en-US" :class="{ active: app.locale === 'en-US' }"
                >English</el-dropdown-item
              >
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </el-tooltip>

      <!-- 主题模式切换 -->
      <el-tooltip
        v-if="app.showThemeModeSwitch"
        :content="app.themeMode === 'dark' ? $t('navbar.lightMode') : $t('navbar.darkMode')"
        placement="bottom"
      >
        <el-button text @click="handleToggleTheme">
          <el-icon><component :is="app.themeMode === 'dark' ? Sunny : Moon" /></el-icon>
        </el-button>
      </el-tooltip>

      <!-- 用户信息 -->
      <el-dropdown trigger="click">
        <div class="user-info">
          <el-avatar
            :size="32"
            src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png"
          />
          <span class="username">Admin</span>
          <el-icon><ArrowDown /></el-icon>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item @click="router.push('/profile')">
              <el-icon><User /></el-icon>
              {{ $t('navbar.personalCenter') }}
            </el-dropdown-item>
            <el-dropdown-item @click="router.push('/profile/settings')">
              <el-icon><Setting /></el-icon>
              {{ $t('navbar.personalSettings') }}
            </el-dropdown-item>
            <el-dropdown-item @click="openSystemSettings">
              <el-icon><Tools /></el-icon>
              {{ $t('navbar.systemSettings') }}
            </el-dropdown-item>
            <el-dropdown-item divided @click="handleLogout">
              <el-icon><SwitchButton /></el-icon>
              {{ $t('navbar.logout') }}
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>

    <!-- 全局搜索弹窗 -->
    <div v-if="searchVisible" class="search-overlay" @click="closeSearch">
      <div class="search-modal" @click.stop>
        <div class="search-input-wrap">
          <el-icon :size="18"><Search /></el-icon>
          <input
            ref="searchInputRef"
            v-model="searchKeyword"
            type="text"
            placeholder="搜索页面"
            class="search-input"
            @keydown.up.prevent="handleSearchUp"
            @keydown.down.prevent="handleSearchDown"
            @keydown.enter.prevent="handleSearchEnter"
            @keydown.esc.prevent="closeSearch"
          />
          <span class="search-shortcut">Esc</span>
        </div>
        <div v-if="searchResults.length > 0" class="search-results">
          <div
            v-for="(item, index) in searchResults"
            :key="item.path"
            class="search-result-item"
            :class="{ active: searchActiveIndex === index }"
            @click="handleSearchClick(item)"
            @mouseenter="searchActiveIndex = index"
          >
            <el-icon v-if="item.icon" :size="16">
              <component :is="item.icon" />
            </el-icon>
            <span v-else class="result-icon-placeholder" />
            <span class="result-title">{{ item.title }}</span>
            <span class="result-path">{{ item.path }}</span>
          </div>
        </div>
        <div v-else-if="searchKeyword" class="search-empty">未找到匹配的页面</div>
        <div class="search-footer">
          <span><kbd>↑</kbd> <kbd>↓</kbd> 选择</span>
          <span><kbd>Enter</kbd> 跳转</span>
          <span><kbd>ESC</kbd> 关闭</span>
        </div>
      </div>
    </div>

    <!-- 系统设置侧边栏 -->
    <el-drawer v-model="settingsVisible" :title="$t('settings.title')" size="300px">
      <el-form label-position="top" class="settings-drawer-form">
        <!-- 外观设置 -->
        <div class="settings-group">
          <div class="settings-group-title">{{ $t('settings.themeMode') }}</div>
          <el-radio-group v-model="app.themeMode" size="small" style="width: 100%">
            <el-radio-button label="light">{{ $t('settings.light') }}</el-radio-button>
            <el-radio-button label="dark">{{ $t('settings.dark') }}</el-radio-button>
            <el-radio-button label="auto">{{ $t('settings.auto') }}</el-radio-button>
          </el-radio-group>
        </div>

        <div class="settings-group">
          <div class="settings-group-title">{{ $t('settings.themeColor') }}</div>
          <div class="settings-color-row">
            <el-color-picker v-model="app.themeColor" />
            <span class="color-value">{{ app.themeColor }}</span>
          </div>
        </div>

        <div class="settings-group">
          <div class="settings-group-title">{{ $t('settings.backgroundColor') }}</div>
          <div class="settings-color-row">
            <el-color-picker v-model="app.defaultBackgroundColor" />
            <span class="color-value">{{ app.defaultBackgroundColor }}</span>
          </div>
        </div>

        <el-divider />

        <!-- 布局与语言 -->
        <div class="settings-group">
          <div class="settings-group-title">{{ $t('settings.layoutType') }}</div>
          <el-select v-model="app.layoutType" style="width: 100%" @change="app.setLayoutType">
            <el-option :label="$t('settings.layoutLeftTopBottom')" value="left-top-bottom" />
            <el-option :label="$t('settings.layoutTopBottom')" value="top-bottom" />
            <el-option :label="$t('settings.layoutTopLeftRight')" value="top-left-right" />
          </el-select>
        </div>

        <div class="settings-group">
          <div class="settings-group-title">{{ $t('settings.tagViewStyle') }}</div>
          <el-select v-model="app.tagViewStyle" style="width: 100%">
            <el-option :label="$t('settings.tagViewStyleDefault')" value="default" />
            <el-option :label="$t('settings.tagViewStyleChrome')" value="chrome" />
          </el-select>
        </div>

        <div class="settings-group">
          <div class="settings-group-title">{{ $t('settings.language') }}</div>
          <el-select v-model="app.locale" style="width: 100%" @change="app.setLocaleType">
            <el-option label="简体中文" value="zh-CN" />
            <el-option label="繁體中文" value="zh-TW" />
            <el-option label="English" value="en-US" />
          </el-select>
        </div>

        <div v-if="app.showGlobalSearch" class="settings-group">
          <div class="settings-group-title">搜索框样式</div>
          <el-select v-model="app.globalSearchStyle" style="width: 100%">
            <el-option label="图标按钮" value="icon" />
            <el-option label="输入框" value="input" />
          </el-select>
        </div>

        <el-divider />

        <!-- 元素显示 -->
        <div class="settings-group">
          <div class="settings-group-title">界面元素</div>
          <div class="settings-switch-list">
            <div class="settings-switch-item">
              <span>{{ $t('settings.showLanguageSwitch') }}</span>
              <el-switch v-model="app.showLanguageSwitch" size="small" />
            </div>
            <div class="settings-switch-item">
              <span>{{ $t('settings.showThemeModeSwitch') }}</span>
              <el-switch v-model="app.showThemeModeSwitch" size="small" />
            </div>
            <div class="settings-switch-item">
              <span>{{ $t('settings.showBreadcrumbSwitch') }}</span>
              <el-tooltip
                :disabled="app.layoutType === 'left-top-bottom'"
                :content="$t('settings.breadcrumbOnlyLeftLayout')"
                placement="top"
              >
                <el-switch
                  v-model="app.showBreadcrumbSwitch"
                  :disabled="app.layoutType !== 'left-top-bottom'"
                  size="small"
                />
              </el-tooltip>
            </div>
            <div class="settings-switch-item">
              <span>{{ $t('settings.showTagView') }}</span>
              <el-switch v-model="app.showTagView" size="small" />
            </div>
            <div class="settings-switch-item">
              <span>{{ $t('settings.showSidebarCollapseButton') }}</span>
              <el-switch v-model="app.showSidebarCollapseButton" size="small" />
            </div>
            <div class="settings-switch-item">
              <span>显示全局搜索</span>
              <el-switch v-model="app.showGlobalSearch" size="small" />
            </div>
          </div>
        </div>

        <el-divider />

        <el-button type="danger" plain style="width: 100%" @click="handleReset">
          {{ $t('settings.resetConfig') }}
        </el-button>
      </el-form>
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
import { msgSuccess } from '@/utils/message'
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAppStore } from '@/store'
import { toggleTheme } from '@/utils/theme'
import {
  Document,
  Bell,
  ArrowDown,
  User,
  Setting,
  SwitchButton,
  Expand,
  FullScreen,
  Sunny,
  Moon,
  Tools,
  Switch,
  Search,
} from '@element-plus/icons-vue'
import { useUserStore } from '@/store/user'
import { ElMessageBox } from 'element-plus'

const { t } = useI18n()

const userStore = useUserStore()

const route = useRoute()
const router = useRouter()
const app = useAppStore()

// 面包屑列表
// 系统设置抽屉
const settingsVisible = ref(false)
const openSystemSettings = () => {
  settingsVisible.value = true
}

const handleReset = async () => {
  try {
    await ElMessageBox.confirm(t('navbar.resetConfirm'), t('navbar.resetTitle'), {
      confirmButtonText: t('navbar.resetBtn'),
      cancelButtonText: t('common.cancel'),
      type: 'warning',
    })
    app.resetConfig()
    msgSuccess(t('navbar.resetSuccess'))
  } catch {
    // 用户取消，不做处理
  }
}

const breadcrumbs = computed(() => {
  const matched = route.matched.filter((item) => item.meta?.title && item.path !== '/')
  const list = matched.map((item, index) => ({
    title: item.meta.title as string,
    path: item.path,
    to:
      index === matched.length - 1 || (item.children && item.children.length > 0)
        ? undefined
        : { path: item.path },
  }))

  // 当前不在首页时，自动在最前面插入首页
  if (list.length === 0 || list[0].path !== '/home') {
    list.unshift({
      title: t('common.home'),
      path: '/home',
      to: { path: '/home' },
    })
  }

  return list
})

// 全屏状态
const isFullscreen = ref(false)

// 消息数量
const messageCount = ref(3)

// 消息列表
const messages = ref([
  { id: 1, title: '系统更新通知', time: '10分钟前' },
  { id: 2, title: '新的待办事项', time: '30分钟前' },
  { id: 3, title: '会议提醒', time: '1小时前' },
])

// 处理文档链接
const handleDoc = () => {
  window.open('https://element-plus.org/zh-CN/', '_blank')
}

// 切换全屏
const toggleFullscreen = async () => {
  if (!document.fullscreenElement) {
    await document.documentElement.requestFullscreen()
    isFullscreen.value = true
  } else {
    await document.exitFullscreen()
    isFullscreen.value = false
  }
}

// 监听全屏变化
document.addEventListener('fullscreenchange', () => {
  isFullscreen.value = !!document.fullscreenElement
})

// 切换主题
const handleToggleTheme = (e: MouseEvent) => {
  toggleTheme(e)
}

// 处理退出登录
const handleLogout = async () => {
  try {
    // 1. 显示确认对话框
    await ElMessageBox.confirm(t('navbar.logoutConfirm'), t('common.tip'), {
      confirmButtonText: t('common.confirm'),
      cancelButtonText: t('common.cancel'),
      type: 'warning',
    })

    // 2. 调用 store 的 logout 方法
    userStore.logout()

    // 3. 显示成功提示
    msgSuccess(t('navbar.logoutSuccess'))

    // 4. 跳转到登录页（logout 方法内部已处理）
  } catch (error) {
    // 用户取消操作，不做任何处理
    if (error !== 'cancel') {
      console.error('退出登录失败:', error)
    }
  }
}

// 切换语言
const handleChangeLocale = (lang: string) => {
  app.setLocaleType(lang as any)
}

// ==================== 全局搜索 ====================
interface SearchRouteItem {
  title: string
  path: string
  icon?: string
}

const searchVisible = ref(false)
const searchKeyword = ref('')
const searchActiveIndex = ref(0)
const searchInputRef = ref<HTMLInputElement>()

// 收集所有可搜索路由（过滤隐藏路由和无标题路由）
const allSearchRoutes = computed<SearchRouteItem[]>(() => {
  const routes = router.getRoutes()
  const list: SearchRouteItem[] = []
  routes.forEach((r) => {
    if (
      r.meta?.title &&
      r.meta?.hidden !== true &&
      r.path !== '/' &&
      !r.path.includes(':pathMatch')
    ) {
      list.push({
        title: r.meta.title as string,
        path: r.path,
        icon: (r.meta.icon as string) || undefined,
      })
    }
  })
  // 按路径去重
  const map = new Map<string, SearchRouteItem>()
  list.forEach((item) => {
    if (!map.has(item.path)) {
      map.set(item.path, item)
    }
  })
  return Array.from(map.values())
})

const searchResults = computed(() => {
  if (!searchKeyword.value.trim()) return allSearchRoutes.value
  const k = searchKeyword.value.toLowerCase()
  return allSearchRoutes.value.filter(
    (item) => item.title.toLowerCase().includes(k) || item.path.toLowerCase().includes(k)
  )
})

watch(searchResults, () => {
  searchActiveIndex.value = 0
})

const openSearch = () => {
  searchVisible.value = true
  searchKeyword.value = ''
  searchActiveIndex.value = 0
  nextTick(() => {
    searchInputRef.value?.focus()
  })
}

const closeSearch = () => {
  searchVisible.value = false
}

const handleSearchUp = () => {
  if (searchActiveIndex.value > 0) {
    searchActiveIndex.value--
  } else {
    searchActiveIndex.value = searchResults.value.length - 1
  }
}

const handleSearchDown = () => {
  if (searchActiveIndex.value < searchResults.value.length - 1) {
    searchActiveIndex.value++
  } else {
    searchActiveIndex.value = 0
  }
}

const handleSearchEnter = () => {
  const item = searchResults.value[searchActiveIndex.value]
  if (item) {
    router.push(item.path)
    closeSearch()
  }
}

const handleSearchClick = (item: SearchRouteItem) => {
  router.push(item.path)
  closeSearch()
}

// 全局快捷键 Ctrl+K / Cmd+K
const handleGlobalKeyDown = (e: KeyboardEvent) => {
  if (!app.showGlobalSearch) return
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault()
    openSearch()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleGlobalKeyDown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleGlobalKeyDown)
})
</script>

<style scoped lang="scss">
.top-nav-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  padding: 0 20px;
  width: 100%;
}

.nav-left {
  display: flex;
  align-items: center;
  min-width: 0;

  :deep(.el-breadcrumb) {
    font-size: 14px;
  }
}

.nav-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  margin-left: auto;

  .el-button {
    padding: 8px;

    &:hover {
      background: var(--accent-bg);
      color: var(--accent);
    }
  }
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 8px;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: var(--accent-bg);
  }

  .username {
    font-size: 14px;
    color: var(--text);
  }
}

.message-item {
  display: flex;
  flex-direction: column;
  gap: 4px;

  .message-title {
    font-size: 14px;
    color: var(--text);
  }

  .message-time {
    font-size: 12px;
    color: var(--text-light);
  }
}

.settings-drawer-form {
  .settings-group {
    margin-bottom: 16px;

    &:last-child {
      margin-bottom: 0;
    }
  }

  .settings-group-title {
    font-size: 13px;
    font-weight: 500;
    color: var(--text-h);
    margin-bottom: 8px;
  }

  .settings-color-row {
    display: flex;
    align-items: center;
    gap: 12px;

    .color-value {
      font-size: 13px;
      color: var(--text-light);
      font-family: monospace;
    }
  }

  .settings-switch-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .settings-switch-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 13px;
    color: var(--text);
  }

  :deep(.el-divider) {
    margin: 12px 0;
  }

  :deep(.el-radio-group) {
    display: flex;

    .el-radio-button {
      flex: 1;

      &__inner {
        width: 100%;
        text-align: center;
        padding: 5px 0;
      }
    }
  }
}

/* ==================== 全局搜索弹窗 ==================== */
.search-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.45);
  backdrop-filter: blur(2px);
  z-index: 2000;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 120px;
}

.search-modal {
  width: 560px;
  max-width: 90vw;
  background: var(--panel-bg);
  border-radius: 12px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.search-input-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px 20px;
  border-bottom: 1px solid var(--border);

  .el-icon {
    color: var(--text-light);
    flex-shrink: 0;
  }
}

.search-input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-size: 16px;
  color: var(--text-h);
  min-width: 0;

  &::placeholder {
    color: var(--text-light);
  }
}

.search-shortcut {
  font-size: 12px;
  color: var(--text-light);
  background: var(--bg);
  padding: 2px 8px;
  border-radius: 4px;
  border: 1px solid var(--border);
  flex-shrink: 0;
}

.search-results {
  max-height: 320px;
  overflow-y: auto;
  padding: 8px;
}

.search-result-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.15s;
  color: var(--text);

  .el-icon {
    color: var(--text-light);
    flex-shrink: 0;
  }

  .result-icon-placeholder {
    width: 16px;
    flex-shrink: 0;
  }

  .result-title {
    flex: 1;
    font-size: 14px;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .result-path {
    font-size: 12px;
    color: var(--text-light);
    flex-shrink: 0;
  }

  &:hover,
  &.active {
    background: color-mix(in srgb, var(--accent) 8%, transparent);

    .el-icon {
      color: var(--accent);
    }

    .result-title {
      color: var(--accent);
    }
  }
}

.search-empty {
  padding: 24px;
  text-align: center;
  font-size: 14px;
  color: var(--text-light);
}

.search-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 10px 16px;
  border-top: 1px solid var(--border);
  font-size: 12px;
  color: var(--text-light);

  kbd {
    display: inline-block;
    padding: 2px 6px;
    border-radius: 4px;
    background: var(--bg);
    border: 1px solid var(--border);
    font-family: inherit;
    font-size: 11px;
    line-height: 1;
  }
}

/* 搜索输入框触发器 */
.search-input-trigger {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 4px;
  background: var(--bg);
  border: 1px solid var(--border);
  cursor: pointer;
  transition: all 0.2s;
  font-size: 12px;
  color: var(--text-light);
  min-width: 130px;
  height: 28px;
  box-sizing: border-box;

  .search-input-trigger-text {
    flex: 1;
    white-space: nowrap;
  }

  .search-input-trigger-shortcut {
    font-size: 10px;
    padding: 0 3px;
    border-radius: 2px;
    background: transparent;
    border: none;
    color: var(--text-light);
    white-space: nowrap;
    transform: scale(0.9);
  }

  &:hover {
    border-color: var(--accent);
    color: var(--accent);
  }
}

/* 设置面板中的选择项 */
.settings-select-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
  color: var(--text);
  margin-top: 10px;
}
</style>
