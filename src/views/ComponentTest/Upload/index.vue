<template>
  <div class="page-container">
    <h2 class="page-title">上传测试</h2>
    <p class="page-desc">
      演示如何通过 <code>getUploadKeyConfig(key)</code> 接口获取上传需求配置，并应用到上传组件中。
    </p>

    <el-row :gutter="20">
      <!-- 配置获取 -->
      <el-col :xs="24" :lg="10">
        <el-card class="demo-card">
          <template #header>
            <span>获取上传配置</span>
          </template>
          <el-form label-position="top">
            <el-form-item label="上传Key标识">
              <el-input v-model="inputKey" placeholder="请输入Key标识，如：common_image" clearable>
                <template #append>
                  <el-button :icon="Search" @click="handleLoadConfig">获取配置</el-button>
                </template>
              </el-input>
            </el-form-item>
          </el-form>

          <el-divider />

          <div v-if="configResult" class="config-result">
            <el-result
              v-if="configResult.valid"
              icon="success"
              title="配置获取成功"
              :sub-title="`Key：${inputKey}`"
            >
              <template #extra>
                <el-descriptions :column="1" border size="small">
                  <el-descriptions-item label="允许类型">
                    <el-tag
                      v-for="t in configResult.config.allowedTypes"
                      :key="t"
                      size="small"
                      style="margin-right: 4px"
                    >
                      {{ t }}
                    </el-tag>
                  </el-descriptions-item>
                  <el-descriptions-item label="最大大小">
                    {{ configResult.config.maxSize }} MB
                  </el-descriptions-item>
                  <el-descriptions-item label="最大数量">
                    {{ configResult.config.maxCount }}
                  </el-descriptions-item>
                  <el-descriptions-item label="上传地址">
                    {{ configResult.config.uploadUrl || '-' }}
                  </el-descriptions-item>
                </el-descriptions>
              </template>
            </el-result>

            <el-result v-else icon="error" title="配置获取失败" :sub-title="configResult.message" />
          </div>

          <el-empty v-else description="请先输入Key标识并获取配置" />
        </el-card>
      </el-col>

      <!-- 上传演示 -->
      <el-col :xs="24" :lg="14">
        <el-card class="demo-card">
          <template #header>
            <span>受控上传组件</span>
          </template>

          <el-alert
            v-if="!configResult?.valid"
            title="当前未获取到有效配置，上传组件将使用默认限制"
            type="info"
            :closable="false"
            style="margin-bottom: 16px"
          />

          <el-alert
            v-else
            :title="`当前限制：最多 ${activeConfig.maxCount} 个文件，单个不超过 ${activeConfig.maxSize}MB，仅限 ${activeConfig.allowedTypes.join('、')}`"
            type="success"
            :closable="false"
            style="margin-bottom: 16px"
          />

          <el-upload
            drag
            action="#"
            :auto-upload="false"
            :accept="acceptTypes"
            :limit="activeConfig.maxCount"
            :on-exceed="handleExceed"
            :before-upload="beforeUpload"
            :file-list="fileList"
          >
            <el-icon class="el-icon--upload"><UploadFilled /></el-icon>
            <div class="el-upload__text">拖拽文件到此处或 <em>点击上传</em></div>
            <template #tip>
              <div class="el-upload__tip">
                {{ tipText }}
              </div>
            </template>
          </el-upload>
        </el-card>
      </el-col>
    </el-row>

    <!-- 预设Key快捷选择 -->
    <el-card class="demo-card" style="margin-top: 20px">
      <template #header>
        <span>预设Key快捷测试</span>
      </template>
      <el-space>
        <el-check-tag
          v-for="item in presetKeys"
          :key="item.key"
          :checked="inputKey === item.key"
          @change="
            () => {
              inputKey = item.key
              handleLoadConfig()
            }
          "
        >
          {{ item.name }}（{{ item.key }}）
        </el-check-tag>
      </el-space>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Search, UploadFilled } from '@element-plus/icons-vue'
import { getUploadKeyConfig } from '@/api'
import { msgError } from '@/utils/message'

const inputKey = ref('')
const configResult = ref<{
  valid: boolean
  config?: { allowedTypes: string[]; maxSize: number; maxCount: number }
  message?: string
} | null>(null)

const presetKeys = [
  { key: 'common_image', name: '通用图片上传' },
  { key: 'document', name: '文档上传' },
  { key: 'avatar', name: '头像上传' },
]

const activeConfig = computed(() => {
  if (configResult.value?.valid) {
    return configResult.value.config!
  }
  return {
    allowedTypes: ['*'],
    maxSize: 10,
    maxCount: 5,
    uploadUrl: '',
  }
})

const acceptTypes = computed(() => {
  if (configResult.value?.valid) {
    return configResult.value.config!.allowedTypes.join(',')
  }
  return '*'
})

const tipText = computed(() => {
  const cfg = activeConfig.value
  const typeTip = cfg.allowedTypes.includes('*') ? '任意类型' : cfg.allowedTypes.join('、')
  return `限制：${cfg.maxCount}个文件以内，单个不超过 ${cfg.maxSize}MB，类型：${typeTip}`
})

const fileList = ref<any[]>([])

const handleLoadConfig = async () => {
  if (!inputKey.value.trim()) {
    msgError('请输入Key标识')
    return
  }
  try {
    const res = await getUploadKeyConfig(inputKey.value.trim())
    configResult.value = res
  } catch {
    configResult.value = { valid: false, message: '请求失败' }
  }
}

const handleExceed = () => {
  msgError(`最多只能上传 ${activeConfig.value.maxCount} 个文件`)
}

const beforeUpload = (rawFile: File) => {
  const cfg = activeConfig.value

  // 大小校验
  const fileSizeMB = rawFile.size / 1024 / 1024
  if (fileSizeMB > cfg.maxSize) {
    msgError(`文件大小超过限制，最大允许 ${cfg.maxSize}MB`)
    return false
  }

  // 类型校验（仅当配置了具体类型时）
  if (!cfg.allowedTypes.includes('*') && cfg.allowedTypes.length > 0) {
    const isAllowed = cfg.allowedTypes.some((type) => {
      if (type.includes('*')) {
        const prefix = type.split('/')[0]
        return rawFile.type.startsWith(prefix)
      }
      return rawFile.type === type
    })
    if (!isAllowed) {
      msgError(`不支持的文件类型，仅允许：${cfg.allowedTypes.join('、')}`)
      return false
    }
  }

  return true
}
</script>

<style scoped lang="scss">
.page-container {
  padding: 20px;
}

.page-title {
  margin: 0 0 8px;
  font-size: 20px;
  font-weight: 500;
  color: var(--text-h);
}

.page-desc {
  margin: 0 0 20px;
  font-size: 14px;
  color: var(--text);

  code {
    padding: 2px 6px;
    font-family: monospace;
    background: var(--bg);
    border-radius: 4px;
    color: var(--accent);
  }
}

.demo-card {
  :deep(.el-card__header) {
    font-weight: 500;
    color: var(--text-h);
  }
}

.config-result {
  :deep(.el-result) {
    padding: 16px 0;
  }
}

.el-upload__tip {
  font-size: 12px;
  color: var(--text);
}
</style>
