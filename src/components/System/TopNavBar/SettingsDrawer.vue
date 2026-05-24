<template>
  <el-drawer v-model="drawerVisible" :title="$t('settings.title')" size="300px">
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
          <div class="settings-switch-item">
            <span>显示刷新按钮</span>
            <el-switch v-model="app.showRefreshButton" size="small" />
          </div>
          <div class="settings-switch-item">
            <span>显示快捷导航</span>
            <el-switch v-model="app.showQuickNav" size="small" />
          </div>
        </div>
      </div>

      <el-divider />

      <el-button type="danger" plain style="width: 100%" @click="handleReset">
        {{ $t('settings.resetConfig') }}
      </el-button>
    </el-form>
  </el-drawer>
</template>

<script setup lang="ts">
import { msgSuccess } from '@/utils/message'
import { useI18n } from 'vue-i18n'
import { useAppStore } from '@/store'
import { ElMessageBox } from 'element-plus'

const props = defineProps<{
  visible: boolean
}>()

const emit = defineEmits<{
  'update:visible': [value: boolean]
}>()

const { t } = useI18n()
const app = useAppStore()

const drawerVisible = computed({
  get: () => props.visible,
  set: (val) => emit('update:visible', val),
})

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
</script>

<style scoped lang="scss">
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
</style>
