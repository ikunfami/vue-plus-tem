<template>
  <div class="profile-settings">
    <!-- 左侧菜单 -->
    <div class="settings-menu">
      <el-menu :default-active="activeMenu" @select="handleMenuSelect">
        <el-menu-item index="basic">
          <span>基本设置</span>
        </el-menu-item>
        <el-menu-item index="security">
          <span>安全设置</span>
        </el-menu-item>
        <el-menu-item index="personalization">
          <span>个性化</span>
        </el-menu-item>
        <el-menu-item index="binding">
          <span>账号绑定</span>
        </el-menu-item>
        <el-menu-item index="notification">
          <span>新消息通知</span>
        </el-menu-item>
      </el-menu>
    </div>

    <!-- 右侧内容 -->
    <div class="settings-content">
      <!-- 基本设置 -->
      <div v-show="activeMenu === 'basic'" class="settings-panel">
        <h3 class="panel-title">基本设置</h3>
        <div class="panel-body">
          <el-form label-position="top" :model="basicForm" class="basic-form">
            <el-form-item label="昵称">
              <el-input v-model="basicForm.nickname" placeholder="请输入您的昵称" />
            </el-form-item>
            <el-form-item label="个人简介">
              <el-input
                v-model="basicForm.bio"
                type="textarea"
                :rows="4"
                placeholder="请输入个人简介"
              />
            </el-form-item>
            <el-form-item label="邮箱">
              <el-input v-model="basicForm.email" placeholder="example@ant.design" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleUpdateBasic">更新基本信息</el-button>
            </el-form-item>
          </el-form>

          <div class="avatar-section">
            <el-avatar :size="120" :src="basicForm.avatar" />
            <el-upload
              class="avatar-uploader"
              action="#"
              :auto-upload="false"
              :show-file-list="false"
              :on-change="handleAvatarChange"
            >
            </el-upload>
          </div>
        </div>
      </div>

      <!-- 安全设置 -->
      <div v-show="activeMenu === 'security'" class="settings-panel">
        <h3 class="panel-title">安全设置</h3>
        <div class="security-list">
          <div class="security-item">
            <div class="security-info">
              <div class="security-title">账户密码</div>
              <div class="security-desc">当前密码强度：强</div>
            </div>
            <el-button text type="primary" @click="showPasswordDialog = true">修改</el-button>
          </div>
          <el-divider />
          <div class="security-item">
            <div class="security-info">
              <div class="security-title">密保手机</div>
              <div class="security-desc">已绑定手机：138****8888</div>
            </div>
            <el-button text type="primary">修改</el-button>
          </div>
          <el-divider />
          <div class="security-item">
            <div class="security-info">
              <div class="security-title">密保邮箱</div>
              <div class="security-desc">已绑定邮箱：ex***@example.com</div>
            </div>
            <el-button text type="primary">修改</el-button>
          </div>
          <el-divider />
          <div class="security-item">
            <div class="security-info">
              <div class="security-title">登录设备</div>
              <div class="security-desc">最近登录：2026-05-22 14:30 杭州市</div>
            </div>
            <el-button text type="primary" @click="router.push('/device-info')">查看</el-button>
          </div>
        </div>
      </div>

      <!-- 个性化 -->
      <div v-show="activeMenu === 'personalization'" class="settings-panel">
        <h3 class="panel-title">个性化</h3>
        <div class="personalization-list">
          <!-- 主题与色彩 -->
          <div class="personalization-group-title">主题与色彩</div>
          <div class="personalization-item">
            <div class="personalization-info">
              <div class="personalization-title">主题模式</div>
              <div class="personalization-desc">切换亮色、暗夜或跟随系统</div>
            </div>
            <el-radio-group v-model="app.themeMode" size="small" @change="app.setThemeMode">
              <el-radio-button label="light">亮色</el-radio-button>
              <el-radio-button label="dark">暗夜</el-radio-button>
              <el-radio-button label="auto">跟随系统</el-radio-button>
            </el-radio-group>
          </div>
          <el-divider />
          <div class="personalization-item">
            <div class="personalization-info">
              <div class="personalization-title">主题色</div>
              <div class="personalization-desc">自定义系统主题颜色</div>
            </div>
            <el-color-picker v-model="app.themeColor" />
          </div>
          <el-divider />
          <div class="personalization-item">
            <div class="personalization-info">
              <div class="personalization-title">背景色</div>
              <div class="personalization-desc">亮色模式下内容区背景颜色</div>
            </div>
            <el-color-picker v-model="app.defaultBackgroundColor" />
          </div>

          <!-- 布局 -->
          <div class="personalization-group-title" style="margin-top: 24px">布局</div>
          <div class="personalization-item">
            <div class="personalization-info">
              <div class="personalization-title">布局类型</div>
              <div class="personalization-desc">切换系统整体布局风格</div>
            </div>
            <el-select v-model="app.layoutType" style="width: 160px" @change="app.setLayoutType">
              <el-option label="左侧菜单布局" value="left-top-bottom" />
              <el-option label="顶部菜单布局" value="top-bottom" />
              <el-option label="混合菜单布局" value="top-left-right" />
            </el-select>
          </div>
          <el-divider />
          <div class="personalization-item">
            <div class="personalization-info">
              <div class="personalization-title">标签栏风格</div>
              <div class="personalization-desc">切换标签栏展示风格</div>
            </div>
            <el-select v-model="app.tagViewStyle" style="width: 160px">
              <el-option label="默认风格" value="default" />
              <el-option label="Chrome 风格" value="chrome" />
            </el-select>
          </div>

          <!-- 界面元素 -->
          <div class="personalization-group-title" style="margin-top: 24px">界面元素</div>
          <div class="personalization-item">
            <div class="personalization-info">
              <div class="personalization-title">显示语言切换</div>
              <div class="personalization-desc">控制顶部是否显示语言切换按钮</div>
            </div>
            <el-switch v-model="app.showLanguageSwitch" />
          </div>
          <el-divider />
          <div class="personalization-item">
            <div class="personalization-info">
              <div class="personalization-title">显示主题切换</div>
              <div class="personalization-desc">控制顶部是否显示主题模式切换按钮</div>
            </div>
            <el-switch v-model="app.showThemeModeSwitch" />
          </div>
          <el-divider />
          <div class="personalization-item">
            <div class="personalization-info">
              <div class="personalization-title">显示全屏切换</div>
              <div class="personalization-desc">控制顶部是否显示全屏切换按钮</div>
            </div>
            <el-switch v-model="app.showFullscreenSwitch" />
          </div>
          <el-divider />
          <div class="personalization-item">
            <div class="personalization-info">
              <div class="personalization-title">显示面包屑</div>
              <div class="personalization-desc">控制是否显示顶部面包屑导航</div>
            </div>
            <el-tooltip
              :disabled="app.layoutType === 'left-top-bottom'"
              :content="$t('settings.breadcrumbOnlyLeftLayout')"
              placement="top"
            >
              <el-switch
                v-model="app.showBreadcrumbSwitch"
                :disabled="app.layoutType !== 'left-top-bottom'"
              />
            </el-tooltip>
          </div>
          <el-divider />
          <div class="personalization-item">
            <div class="personalization-info">
              <div class="personalization-title">显示多标签栏</div>
              <div class="personalization-desc">控制是否显示多标签栏</div>
            </div>
            <el-switch v-model="app.showTagView" />
          </div>
          <el-divider />
          <div class="personalization-item">
            <div class="personalization-info">
              <div class="personalization-title">显示侧边栏折叠按钮</div>
              <div class="personalization-desc">控制左下角是否显示折叠侧边栏按钮</div>
            </div>
            <el-switch v-model="app.showSidebarCollapseButton" />
          </div>
          <el-divider />
          <div class="personalization-item">
            <div class="personalization-info">
              <div class="personalization-title">显示全局搜索</div>
              <div class="personalization-desc">控制顶部是否显示全局搜索入口</div>
            </div>
            <el-switch v-model="app.showGlobalSearch" />
          </div>
          <el-divider />
          <div class="personalization-item">
            <div class="personalization-info">
              <div class="personalization-title">显示刷新按钮</div>
              <div class="personalization-desc">控制顶部是否显示页面刷新按钮</div>
            </div>
            <el-switch v-model="app.showRefreshButton" />
          </div>
          <el-divider />
          <div class="personalization-item">
            <div class="personalization-info">
              <div class="personalization-title">显示快捷导航</div>
              <div class="personalization-desc">控制顶部是否显示快捷导航入口</div>
            </div>
            <el-switch v-model="app.showQuickNav" />
          </div>
          <el-divider v-if="app.showGlobalSearch" />
          <div v-if="app.showGlobalSearch" class="personalization-item">
            <div class="personalization-info">
              <div class="personalization-title">搜索框样式</div>
              <div class="personalization-desc">切换全局搜索的展示样式</div>
            </div>
            <el-select v-model="app.globalSearchStyle" style="width: 160px">
              <el-option label="图标按钮" value="icon" />
              <el-option label="输入框" value="input" />
            </el-select>
          </div>

          <!-- 语言 -->
          <div class="personalization-group-title" style="margin-top: 24px">语言</div>
          <div class="personalization-item">
            <div class="personalization-info">
              <div class="personalization-title">显示语言</div>
              <div class="personalization-desc">切换系统显示语言</div>
            </div>
            <el-select v-model="app.locale" style="width: 160px" @change="app.setLocaleType">
              <el-option label="简体中文" value="zh-CN" />
              <el-option label="繁體中文" value="zh-TW" />
              <el-option label="English" value="en-US" />
            </el-select>
          </div>

          <el-divider style="margin-top: 24px" />
          <el-button type="danger" plain style="width: 100%" @click="handleResetPersonalization">
            恢复默认
          </el-button>
        </div>
      </div>

      <!-- 账号绑定 -->
      <div v-show="activeMenu === 'binding'" class="settings-panel">
        <h3 class="panel-title">账号绑定</h3>
        <div class="binding-list">
          <div class="binding-item">
            <div class="binding-icon">
              <el-icon :size="40" color="#1890ff"><Iphone /></el-icon>
            </div>
            <div class="binding-info">
              <div class="binding-title">绑定手机</div>
              <div class="binding-desc">已绑定：138****8888</div>
            </div>
            <el-button text type="primary">更换</el-button>
          </div>
          <el-divider />
          <div class="binding-item">
            <div class="binding-icon">
              <el-icon :size="40" color="#52c41a"><Message /></el-icon>
            </div>
            <div class="binding-info">
              <div class="binding-title">绑定邮箱</div>
              <div class="binding-desc">已绑定：example@ant.design</div>
            </div>
            <el-button text type="primary">更换</el-button>
          </div>
          <el-divider />
          <div class="binding-item">
            <div class="binding-icon">
              <el-icon :size="40" color="#faad14"><ChatDotRound /></el-icon>
            </div>
            <div class="binding-info">
              <div class="binding-title">绑定微信</div>
              <div class="binding-desc">未绑定</div>
            </div>
            <el-button text type="primary">绑定</el-button>
          </div>
          <el-divider />
          <div class="binding-item">
            <div class="binding-icon">
              <el-icon :size="40" color="#eb2f96"><Platform /></el-icon>
            </div>
            <div class="binding-info">
              <div class="binding-title">绑定 GitHub</div>
              <div class="binding-desc">未绑定</div>
            </div>
            <el-button text type="primary">绑定</el-button>
          </div>
        </div>
      </div>

      <!-- 新消息通知 -->
      <div v-show="activeMenu === 'notification'" class="settings-panel">
        <h3 class="panel-title">新消息通知</h3>
        <div class="notification-list">
          <div class="notification-item">
            <div class="notification-info">
              <div class="notification-title">系统消息</div>
              <div class="notification-desc">接收系统更新、维护等通知</div>
            </div>
            <el-switch v-model="notificationForm.system" />
          </div>
          <el-divider />
          <div class="notification-item">
            <div class="notification-info">
              <div class="notification-title">账户安全</div>
              <div class="notification-desc">接收登录异常、密码修改等安全提醒</div>
            </div>
            <el-switch v-model="notificationForm.security" />
          </div>
          <el-divider />
          <div class="notification-item">
            <div class="notification-info">
              <div class="notification-title">待办事项</div>
              <div class="notification-desc">接收任务分配、审批等提醒</div>
            </div>
            <el-switch v-model="notificationForm.todo" />
          </div>
          <el-divider />
          <div class="notification-item">
            <div class="notification-info">
              <div class="notification-title">邮件通知</div>
              <div class="notification-desc">通过邮件接收重要通知</div>
            </div>
            <el-switch v-model="notificationForm.email" />
          </div>
        </div>
      </div>
    </div>

    <!-- 修改密码弹窗 -->
    <el-dialog
      v-model="showPasswordDialog"
      title="修改密码"
      width="420px"
      :close-on-click-modal="false"
    >
      <el-form label-position="top" :model="passwordForm" :rules="passwordRules">
        <el-form-item label="当前密码" prop="oldPassword">
          <el-input
            v-model="passwordForm.oldPassword"
            type="password"
            show-password
            placeholder="请输入当前密码"
          />
        </el-form-item>
        <el-form-item label="新密码" prop="newPassword">
          <el-input
            v-model="passwordForm.newPassword"
            type="password"
            show-password
            placeholder="请输入新密码"
          />
        </el-form-item>
        <el-form-item label="确认新密码" prop="confirmPassword">
          <el-input
            v-model="passwordForm.confirmPassword"
            type="password"
            show-password
            placeholder="请再次输入新密码"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showPasswordDialog = false">取消</el-button>
        <el-button type="primary" @click="handleUpdatePassword">确认修改</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { msgError, msgSuccess } from '@/utils/message'
import { ref, reactive } from 'vue'
import { Upload, Iphone, Message, ChatDotRound, Platform } from '@element-plus/icons-vue'
import { useAppStore } from '@/store'
import { ElMessageBox } from 'element-plus'

const app = useAppStore()
const router = useRouter()

const activeMenu = ref('basic')

const handleMenuSelect = (index: string) => {
  activeMenu.value = index
}

// 基本设置表单
const basicForm = reactive({
  nickname: '天野远子',
  bio: '海纳百川，有容乃大',
  email: 'example@ant.design',
  avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
})

const handleUpdateBasic = () => {
  msgSuccess('基本信息更新成功')
}

const handleAvatarChange = (file: any) => {
  const url = URL.createObjectURL(file.raw)
  basicForm.avatar = url
  msgSuccess('头像上传成功')
}

// 密码弹窗
const showPasswordDialog = ref(false)
const passwordForm = reactive({
  oldPassword: '',
  newPassword: '',
  confirmPassword: '',
})

const passwordRules = {
  oldPassword: [{ required: true, message: '请输入当前密码', trigger: 'blur' }],
  newPassword: [{ required: true, message: '请输入新密码', trigger: 'blur' }],
  confirmPassword: [{ required: true, message: '请确认新密码', trigger: 'blur' }],
}

const handleUpdatePassword = () => {
  if (passwordForm.newPassword !== passwordForm.confirmPassword) {
    msgError('两次输入的密码不一致')
    return
  }
  msgSuccess('密码修改成功')
  showPasswordDialog.value = false
  passwordForm.oldPassword = ''
  passwordForm.newPassword = ''
  passwordForm.confirmPassword = ''
}

// 通知设置
const notificationForm = reactive({
  system: true,
  security: true,
  todo: true,
  email: false,
})

// 恢复个性化默认配置
const handleResetPersonalization = async () => {
  try {
    await ElMessageBox.confirm(
      '确定要还原到系统初始化配置吗？当前的主题、布局等设置将被重置。',
      '重置确认',
      {
        confirmButtonText: '确定重置',
        cancelButtonText: '取消',
        type: 'warning',
      }
    )
    app.resetConfig()
    msgSuccess('已还原到系统初始化配置')
  } catch {
    // 用户取消
  }
}
</script>

<style scoped lang="scss">
.profile-settings {
  display: flex;
  gap: 0;
  background: var(--panel-bg);
  border-radius: 8px;
  border: 1px solid var(--border);
  overflow: hidden;
  height: 100%;

  @media (max-width: 768px) {
    flex-direction: column;
  }
}

.settings-menu {
  width: 220px;
  flex-shrink: 0;
  border-right: 1px solid var(--border);
  padding: 12px 0;

  @media (max-width: 768px) {
    width: 100%;
    border-right: none;
    border-bottom: 1px solid var(--border);
  }

  :deep(.el-menu) {
    border-right: none;
    background: transparent;
  }

  :deep(.el-menu-item) {
    height: 44px;
    line-height: 44px;
    font-size: 14px;
    color: var(--text);

    &.is-active {
      color: var(--accent);
      background: color-mix(in srgb, var(--accent) 8%, transparent);
      border-right: 3px solid var(--accent);
    }

    &:hover {
      background: var(--accent-bg);
    }
  }
}

.settings-content {
  flex: 1;
  padding: 24px 32px;
  min-width: 0;
  overflow-y: auto;
}

.settings-panel {
  .panel-title {
    font-size: 20px;
    font-weight: 500;
    color: var(--text-h);
    margin: 0 0 24px;
  }

  .panel-body {
    display: flex;
    gap: 40px;

    @media (max-width: 768px) {
      flex-direction: column-reverse;
      align-items: center;
    }
  }
}

.basic-form {
  flex: 1;
  min-width: 0;

  :deep(.el-form-item__label) {
    color: var(--text-h);
    font-weight: 500;
  }
}

.avatar-section {
  position: relative;
  width: 120px;
  flex-shrink: 0;

  .el-avatar {
    border: 2px solid var(--border);
  }

  .avatar-upload-btn {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: var(--bg);
    border: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: var(--text);
    transition: all 0.2s;

    &:hover {
      color: var(--accent);
      border-color: var(--accent);
    }
  }
}

// 安全设置
.security-list {
  max-width: 600px;
}

.security-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0;

  .security-title {
    font-size: 15px;
    color: var(--text-h);
    margin-bottom: 4px;
  }

  .security-desc {
    font-size: 13px;
    color: var(--text-light);
  }
}

// 个性化
.personalization-list {
  max-width: 600px;
}

.personalization-group-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-h);
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--border);
}

.personalization-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 0;

  .personalization-title {
    font-size: 15px;
    color: var(--text-h);
    margin-bottom: 4px;
  }

  .personalization-desc {
    font-size: 13px;
    color: var(--text-light);
  }
}

// 账号绑定
.binding-list {
  max-width: 600px;
}

.binding-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 0;

  .binding-info {
    flex: 1;
    min-width: 0;
  }

  .binding-title {
    font-size: 15px;
    color: var(--text-h);
    margin-bottom: 4px;
  }

  .binding-desc {
    font-size: 13px;
    color: var(--text-light);
  }
}

// 通知
.notification-list {
  max-width: 600px;
}

.notification-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0;

  .notification-title {
    font-size: 15px;
    color: var(--text-h);
    margin-bottom: 4px;
  }

  .notification-desc {
    font-size: 13px;
    color: var(--text-light);
  }
}
</style>
