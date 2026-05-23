<template>
  <div class="page-container">
    <h2 class="page-title">图标管理</h2>

    <!-- 自定义图标 -->
    <el-card class="icon-card">
      <template #header>
        <div class="card-header">
          <span>自定义图标</span>
          <el-upload
            action="#"
            :auto-upload="false"
            :show-file-list="false"
            :on-change="handleUploadIcon"
            accept=".svg,image/svg+xml,image/png,image/jpeg,image/jpg"
          >
            <el-button type="primary" :icon="Upload">上传图标</el-button>
          </el-upload>
        </div>
      </template>
      <div v-if="customIconStore.customIcons.length > 0" class="icon-grid">
        <div
          v-for="icon in customIconStore.customIcons"
          :key="icon.name"
          class="icon-item custom-icon-item"
          :class="{ active: copiedName === icon.name }"
          @click="copyName(icon.name)"
        >
          <!-- eslint-disable-next-line vue/no-v-html -->
          <div class="custom-icon-preview" v-html="icon.svg" />
          <span class="icon-name" :title="icon.name">{{ icon.name }}</span>
          <el-button
            class="edit-btn"
            type="primary"
            link
            :icon="Edit"
            @click.stop="openRenameDialog(icon.name)"
          />
          <el-button
            class="delete-btn"
            type="danger"
            link
            :icon="Delete"
            @click.stop="removeCustomIcon(icon.name)"
          />
        </div>
      </div>
      <el-empty v-else description="暂无自定义图标，点击上方按钮上传">
        <el-upload
          action="#"
          :auto-upload="false"
          :show-file-list="false"
          :on-change="handleUploadIcon"
          accept=".svg,image/svg+xml,image/png,image/jpeg,image/jpg"
        >
          <el-button type="primary" :icon="Upload">上传图标</el-button>
        </el-upload>
      </el-empty>
    </el-card>

    <!-- 图标选择器演示 -->
    <el-card class="icon-card">
      <template #header>
        <span>图标选择器（IconSelect）</span>
      </template>
      <div class="icon-select-demo">
        <div class="demo-item">
          <span class="demo-label">选择图标：</span>
          <IconSelect v-model="selectedIcon" />
        </div>
        <div v-if="selectedIcon" class="demo-preview">
          <span class="demo-label">已选图标：</span>
          <el-icon :size="32">
            <component :is="selectedIcon" />
          </el-icon>
          <el-tag type="info" style="margin-left: 8px">{{ selectedIcon }}</el-tag>
        </div>
      </div>
    </el-card>

    <!-- Element Plus 图标 -->
    <el-card class="icon-card">
      <template #header>
        <div class="card-header">
          <span>Element Plus 图标</span>
          <el-input
            v-model="searchQuery"
            placeholder="搜索图标名称"
            clearable
            :prefix-icon="Search"
            style="width: 220px"
          />
        </div>
      </template>
      <div class="icon-grid">
        <div
          v-for="name in filteredElementIcons"
          :key="name"
          class="icon-item"
          :class="{ active: copiedName === name }"
          @click="copyName(name)"
        >
          <el-icon :size="24">
            <component :is="elementIconsMap[name]" />
          </el-icon>
          <span class="icon-name" :title="name">{{ name }}</span>
        </div>
      </div>
      <el-empty v-if="filteredElementIcons.length === 0" description="未找到匹配的图标" />
    </el-card>

    <!-- 编辑图标名称弹窗 -->
    <el-dialog
      v-model="editDialogVisible"
      title="更改图标名称"
      width="400px"
      :close-on-click-modal="false"
    >
      <el-form label-position="top">
        <el-form-item label="新名称">
          <el-input v-model="editForm.name" placeholder="请输入新名称" clearable />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="editDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmRename">确认</el-button>
      </template>
    </el-dialog>

    <!-- 上传图标名称弹窗 -->
    <el-dialog
      v-model="uploadDialogVisible"
      title="上传自定义图标"
      width="400px"
      :close-on-click-modal="false"
    >
      <el-form label-position="top">
        <el-form-item label="图标名称">
          <el-input v-model="uploadForm.name" placeholder="请输入图标名称，如 my-logo" clearable />
        </el-form-item>
        <el-form-item label="文件名">
          <el-tag type="info">{{ uploadForm.fileName }}</el-tag>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="uploadDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmUpload">确认上传</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { msgSuccess, msgWarning } from '@/utils/message'
import * as elementIcons from '@element-plus/icons-vue'
import { ref, computed } from 'vue'
import { Search, Upload, Delete, Edit } from '@element-plus/icons-vue'

import IconSelect from '@/components/system/IconSelect/index.vue'
import { useCustomIconStore } from '@/store'

const elementIconsMap = elementIcons as Record<string, unknown>
const allIconNames = Object.keys(elementIcons).filter((name) => name !== 'default')

const searchQuery = ref('')
const copiedName = ref('')

const filteredElementIcons = computed(() => {
  if (!searchQuery.value) return allIconNames
  const k = searchQuery.value.toLowerCase()
  return allIconNames.filter((name) => name.toLowerCase().includes(k))
})

const copyName = (name: string) => {
  navigator.clipboard.writeText(name).then(() => {
    copiedName.value = name
    msgSuccess(`已复制：${name}`)
    setTimeout(() => (copiedName.value = ''), 1500)
  })
}

// 自定义图标管理
const customIconStore = useCustomIconStore()

const uploadDialogVisible = ref(false)
const uploadForm = reactive({
  name: '',
  fileName: '',
  raw: null as File | null,
})

const handleUploadIcon = async (file: any) => {
  const raw = file.raw as File
  if (!raw) return

  const ext = raw.name.split('.').pop()?.toLowerCase()
  if (!['svg', 'png', 'jpg', 'jpeg'].includes(ext || '')) {
    msgWarning('仅支持 SVG、PNG、JPG 格式')
    return
  }

  uploadForm.fileName = raw.name
  uploadForm.raw = raw
  // 默认填充文件名（不含扩展名）
  const baseName = raw.name.replace(/\.[^/.]+$/, '')
  uploadForm.name = `custom-${baseName}`
  uploadDialogVisible.value = true
}

const confirmUpload = () => {
  if (!uploadForm.name.trim()) {
    msgWarning('请输入图标名称')
    return
  }
  if (!uploadForm.raw) return

  const finalName = uploadForm.name.trim()
  if (customIconStore.customIcons.some((i) => i.name === finalName)) {
    msgWarning(`图标 "${finalName}" 已存在`)
    return
  }

  const raw = uploadForm.raw
  const ext = raw.name.split('.').pop()?.toLowerCase()

  const reader = new FileReader()
  reader.onload = () => {
    let svg: string
    if (ext === 'svg') {
      svg = reader.result as string
    } else {
      const dataUrl = reader.result as string
      svg = `<img src="${dataUrl}" style="width:24px;height:24px;object-fit:contain;" />`
    }
    const newIcon = {
      name: finalName,
      svg,
      createTime: new Date().toLocaleString('zh-CN'),
    }
    customIconStore.addIcon(newIcon)
    msgSuccess('上传成功')
    uploadDialogVisible.value = false
    uploadForm.name = ''
    uploadForm.fileName = ''
    uploadForm.raw = null
  }

  if (ext === 'svg') {
    reader.readAsText(raw)
  } else {
    reader.readAsDataURL(raw)
  }
}

const removeCustomIcon = (name: string) => {
  customIconStore.removeIcon(name)
  msgSuccess('已删除')
}

const editDialogVisible = ref(false)
const editForm = reactive({
  oldName: '',
  name: '',
})

const openRenameDialog = (name: string) => {
  editForm.oldName = name
  editForm.name = name
  editDialogVisible.value = true
}

const confirmRename = () => {
  if (!editForm.name.trim()) {
    msgWarning('请输入图标名称')
    return
  }
  const newName = editForm.name.trim()
  if (newName === editForm.oldName) {
    editDialogVisible.value = false
    return
  }
  if (customIconStore.customIcons.some((i) => i.name === newName)) {
    msgWarning(`图标 "${newName}" 已存在`)
    return
  }
  customIconStore.updateName(editForm.oldName, newName)
  msgSuccess('名称已更新')
  editDialogVisible.value = false
}

const selectedIcon = ref('')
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

.icon-card {
  margin-bottom: 20px;

  :deep(.el-card__header) {
    font-weight: 500;
    color: var(--text-h);
  }
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.icon-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
  gap: 12px;
}

.icon-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px 8px;
  border-radius: 8px;
  border: 1px solid var(--border);
  cursor: pointer;
  transition: all 0.2s;
  background: var(--panel-bg);
  position: relative;

  &:hover {
    border-color: var(--accent);
    box-shadow: 0 0 0 2px color-mix(in srgb, var(--accent) 15%, transparent);
  }

  &.active {
    border-color: var(--accent);
    background: color-mix(in srgb, var(--accent) 8%, transparent);
  }

  .el-icon {
    color: var(--text-h);
  }
}

.icon-name {
  font-size: 12px;
  color: var(--text-light);
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.custom-icon-item {
  .custom-icon-preview {
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;

    :deep(svg) {
      width: 24px;
      height: 24px;
    }
  }

  .edit-btn {
    position: absolute;
    top: 4px;
    left: 4px;
    opacity: 0;
    transition: opacity 0.2s;
  }

  .delete-btn {
    position: absolute;
    top: 4px;
    right: 4px;
    opacity: 0;
    transition: opacity 0.2s;
  }

  &:hover .edit-btn,
  &:hover .delete-btn {
    opacity: 1;
  }
}

.icon-select-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;

  .demo-item {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .demo-label {
    font-size: 14px;
    color: var(--text);
    flex-shrink: 0;
  }

  .demo-preview {
    display: flex;
    align-items: center;
    gap: 8px;
  }
}
</style>
