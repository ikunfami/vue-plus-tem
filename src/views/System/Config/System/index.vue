<template>
  <div class="page-container">
    <h2 class="page-title">系统配置</h2>

    <el-form label-position="top" class="config-form">
      <!-- App 配置 -->
      <el-card class="config-card">
        <template #header>
          <span>应用配置</span>
        </template>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="系统名称">
              <el-input v-model="app.systemName" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="版本号">
              <el-input v-model="app.version" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="默认布局">
              <el-select v-model="app.layoutType" style="width: 100%" @change="app.setLayoutType">
                <el-option label="左侧菜单布局" value="left-top-bottom" />
                <el-option label="顶部菜单布局" value="top-bottom" />
                <el-option label="混合菜单布局" value="top-left-right" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="默认语言">
              <el-select v-model="app.locale" style="width: 100%" @change="app.setLocaleType">
                <el-option label="简体中文" value="zh-CN" />
                <el-option label="繁體中文" value="zh-TW" />
                <el-option label="English" value="en-US" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="默认主题">
              <el-radio-group v-model="app.themeMode" @change="app.setThemeMode">
                <el-radio-button label="light">亮色</el-radio-button>
                <el-radio-button label="dark">暗色</el-radio-button>
                <el-radio-button label="auto">跟随系统</el-radio-button>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="标签栏风格">
              <el-select
                v-model="app.tagViewStyle"
                style="width: 100%"
                @change="app.setTagViewStyle"
              >
                <el-option label="默认风格" value="default" />
                <el-option label="Chrome 风格" value="chrome" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="主题色">
              <el-color-picker v-model="app.themeColor" @change="app.setThemeColor" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="背景色（亮色模式）">
              <el-color-picker v-model="app.defaultBackgroundColor" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-divider />
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="显示语言切换">
              <el-switch v-model="app.showLanguageSwitch" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="显示主题切换">
              <el-switch v-model="app.showThemeModeSwitch" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="显示全屏切换">
              <el-switch v-model="app.showFullscreenSwitch" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="显示面包屑">
              <el-tooltip
                :disabled="app.layoutType === 'left-top-bottom'"
                content="仅在左侧菜单布局下可用"
                placement="top"
              >
                <el-switch
                  v-model="app.showBreadcrumbSwitch"
                  :disabled="app.layoutType !== 'left-top-bottom'"
                />
              </el-tooltip>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="显示多标签栏">
              <el-switch v-model="app.showTagView" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="显示侧边栏折叠按钮">
              <el-switch v-model="app.showSidebarCollapseButton" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="显示全局搜索">
              <el-switch v-model="app.showGlobalSearch" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="显示刷新按钮">
              <el-switch v-model="app.showRefreshButton" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="显示快捷导航">
              <el-switch v-model="app.showQuickNav" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="显示全局水印">
              <el-switch v-model="app.showWatermark" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col v-if="app.showGlobalSearch" :span="8">
            <el-form-item label="搜索框样式">
              <el-select v-model="app.globalSearchStyle" style="width: 100%">
                <el-option label="图标按钮" value="icon" />
                <el-option label="输入框" value="input" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
      </el-card>

      <!-- Features 配置 -->
      <el-card class="config-card">
        <template #header>
          <span>功能开关</span>
        </template>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="启用页面进度条">
              <el-switch v-model="app.features.enableProgressBar" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="启用路由守卫">
              <el-switch v-model="app.features.enableRouteGuard" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="自动刷新 Token">
              <el-switch v-model="app.features.enableAutoRefreshToken" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="启用错误上报">
              <el-switch v-model="app.features.enableErrorReporting" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="调试模式">
              <el-switch v-model="app.features.debug" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-card>

      <!-- Message 配置 -->
      <el-card class="config-card">
        <template #header>
          <span>消息提示配置</span>
        </template>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="最大同时显示数量">
              <el-input-number
                v-model="app.message.maxCount"
                :min="1"
                :max="10"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="默认显示时长（毫秒）">
              <el-input-number
                v-model="app.message.duration"
                :min="0"
                :step="500"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-card>

      <!-- Pagination 配置 -->
      <el-card class="config-card">
        <template #header>
          <span>分页配置</span>
        </template>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="默认每页条数">
              <el-input-number
                v-model="app.pagination.pageSize"
                :min="1"
                :max="100"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="可选每页条数">
              <el-select
                v-model="app.pagination.pageSizes"
                multiple
                allow-create
                filterable
                default-first-option
                style="width: 100%"
              >
                <el-option
                  v-for="size in [10, 20, 50, 100, 200]"
                  :key="size"
                  :label="size"
                  :value="size"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
      </el-card>

      <!-- Upload 配置 -->
      <el-card class="config-card">
        <template #header>
          <span>文件上传配置</span>
        </template>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="最大文件大小（MB）">
              <el-input-number
                v-model="app.upload.maxSize"
                :min="1"
                :max="100"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="允许的文件类型">
              <el-select
                v-model="app.upload.allowedTypes"
                multiple
                allow-create
                filterable
                default-first-option
                style="width: 100%"
              >
                <el-option label="image/jpeg" value="image/jpeg" />
                <el-option label="image/png" value="image/png" />
                <el-option label="image/gif" value="image/gif" />
                <el-option label="application/pdf" value="application/pdf" />
                <el-option label="text/plain" value="text/plain" />
                <el-option label="application/json" value="application/json" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
      </el-card>

      <div class="form-actions">
        <el-button type="primary" @click="handleSave">保存配置</el-button>
        <el-button @click="handleReset">恢复默认</el-button>
      </div>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { msgSuccess } from '@/utils/message'
import { ElMessageBox } from 'element-plus'
import { useAppStore } from '@/store'

const app = useAppStore()

function handleSave() {
  // TODO: 实际项目中可在此调用 API 将配置同步到后端
  msgSuccess('配置已保存')
}

async function handleReset() {
  try {
    await ElMessageBox.confirm('确定恢复默认配置吗？', '提示', { type: 'warning' })
    app.resetConfig()
    msgSuccess('默认配置已恢复')
  } catch {
    // 取消
  }
}
</script>

<style scoped lang="scss">
.page-container {
  padding: 20px;
}

.page-title {
  margin: 0 0 20px;
  font-size: 20px;
  font-weight: 500;
  color: var(--text-h);
}

.config-form {
  max-width: 960px;
}

.config-card {
  margin-bottom: 20px;

  :deep(.el-card__header) {
    font-weight: 500;
    color: var(--text-h);
  }
}

.form-actions {
  display: flex;
  gap: 12px;
  padding: 12px 0;
}
</style>
