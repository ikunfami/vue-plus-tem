<template>
  <div class="nav-right">
    <!-- 全局搜索 -->
    <template v-if="app.showGlobalSearch">
      <!-- 图标按钮样式 -->
      <el-tooltip
        v-if="app.globalSearchStyle === 'icon'"
        content="搜索页面 (Ctrl+K)"
        placement="bottom"
      >
        <el-button text @click="emit('open-search')">
          <el-icon><Search /></el-icon>
        </el-button>
      </el-tooltip>

      <!-- 输入框样式 -->
      <div v-else class="search-input-trigger" @click="emit('open-search')">
        <el-icon :size="12"><Search /></el-icon>
        <span class="search-input-trigger-text">搜索页面</span>
        <span class="search-input-trigger-shortcut">Ctrl K</span>
      </div>
    </template>

    <!-- 刷新页面 -->
    <el-tooltip v-if="app.showRefreshButton" content="刷新页面" placement="bottom">
      <el-button text @click="handleRefresh">
        <el-icon><Refresh /></el-icon>
      </el-button>
    </el-tooltip>

    <!-- 快捷导航 -->
    <el-tooltip v-if="app.showQuickNav" content="快捷导航" placement="bottom">
      <el-button text @click="quickNavVisible = true">
        <el-icon><Star /></el-icon>
      </el-button>
    </el-tooltip>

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
    <el-tooltip v-if="app.showLanguageSwitch" :content="$t('settings.language')" placement="bottom">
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

  <SettingsDrawer v-model:visible="settingsVisible" />
  <QuickNavDialog v-model:visible="quickNavVisible" />
</template>

<script setup lang="ts">
import { msgSuccess } from '@/utils/message'
import { useI18n } from 'vue-i18n'
import { useAppStore } from '@/store'
import { useUserStore } from '@/store/user'
import { toggleTheme } from '@/utils/theme'
import { ElMessageBox } from 'element-plus'
import SettingsDrawer from './SettingsDrawer.vue'
import QuickNavDialog from './QuickNavDialog.vue'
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
  Refresh,
  Star,
} from '@element-plus/icons-vue'

const { t } = useI18n()
const router = useRouter()
const app = useAppStore()
const userStore = useUserStore()

const emit = defineEmits<{
  'open-search': []
}>()

// 刷新页面
const refreshPage = inject<() => void>('refreshPage')
const handleRefresh = () => {
  refreshPage?.()
}

// 快捷导航弹窗
const quickNavVisible = ref(false)

// 系统设置抽屉
const settingsVisible = ref(false)
const openSystemSettings = () => {
  settingsVisible.value = true
}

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
    await ElMessageBox.confirm(t('navbar.logoutConfirm'), t('common.tip'), {
      confirmButtonText: t('common.confirm'),
      cancelButtonText: t('common.cancel'),
      type: 'warning',
    })
    userStore.logout()
    msgSuccess(t('navbar.logoutSuccess'))
  } catch (error) {
    if (error !== 'cancel') {
      console.error('退出登录失败:', error)
    }
  }
}

// 切换语言
const handleChangeLocale = (lang: string) => {
  app.setLocaleType(lang as any)
}
</script>

<style scoped lang="scss">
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
</style>
