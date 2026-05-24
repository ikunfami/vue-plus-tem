<template>
  <div class="upload-management">
    <!-- 搜索区域 -->
    <el-card shadow="never" class="search-card">
      <el-form :model="searchForm" inline>
        <el-form-item label="关键字">
          <el-input
            v-model="searchForm.keyword"
            placeholder="名称/Key标识"
            clearable
            style="width: 220px"
          />
        </el-form-item>
        <el-form-item label="状态">
          <el-select
            v-model="searchForm.status"
            placeholder="全部状态"
            clearable
            style="width: 140px"
          >
            <el-option label="启用" value="active" />
            <el-option label="禁用" value="inactive" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" :icon="Search" @click="handleSearch">查询</el-button>
          <el-button :icon="RefreshRight" @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 表格区域 -->
    <el-card shadow="never" class="table-card">
      <div class="table-toolbar">
        <el-button type="primary" :icon="Plus" @click="handleAdd">新增上传Key</el-button>
        <el-button :icon="Refresh" @click="loadList">刷新</el-button>
      </div>

      <el-table v-loading="loading" :data="tableData" stripe border>
        <el-table-column prop="id" label="ID" width="70" />
        <el-table-column prop="name" label="Key名称" width="150" />
        <el-table-column prop="key" label="Key标识" width="140" show-overflow-tooltip />
        <el-table-column prop="allowedTypes" label="允许类型" min-width="200">
          <template #default="{ row }">
            <el-tag
              v-for="type in row.allowedTypes"
              :key="type"
              size="small"
              style="margin-right: 4px; margin-bottom: 2px"
            >
              {{ type }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="maxSize" label="最大大小" width="100" align="center">
          <template #default="{ row }">
            <span>{{ row.maxSize }} MB</span>
          </template>
        </el-table-column>
        <el-table-column prop="maxCount" label="最大数量" width="90" align="center" />
        <el-table-column prop="uploadUrl" label="上传地址" min-width="180" show-overflow-tooltip />
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-switch
              v-model="row.status"
              active-value="active"
              inactive-value="inactive"
              inline-prompt
              active-text="启"
              inactive-text="禁"
              style="--el-switch-on-color: #67c23a; --el-switch-off-color: #f56c6c"
              @change="handleStatusChange(row, $event)"
            />
          </template>
        </el-table-column>
        <el-table-column prop="remark" label="备注" min-width="160" show-overflow-tooltip />
        <el-table-column prop="createTime" label="创建时间" width="170" />
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" :icon="Edit" @click="handleEdit(row)">编辑</el-button>
            <el-button link type="danger" :icon="Delete" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-wrap">
        <el-pagination
          v-model:current-page="pagination.page"
          v-model:page-size="pagination.pageSize"
          :total="pagination.total"
          :page-sizes="[10, 20, 50]"
          layout="total, sizes, prev, pager, next"
          @size-change="handleSizeChange"
          @current-change="handlePageChange"
        />
      </div>
    </el-card>

    <!-- 新增/编辑弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? '编辑上传Key' : '新增上传Key'"
      width="680px"
      :close-on-click-modal="false"
      destroy-on-close
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="110px">
        <el-form-item label="Key名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入Key名称，如：通用图片上传" />
        </el-form-item>
        <el-form-item label="Key标识" prop="key">
          <el-input
            v-model="form.key"
            :disabled="isEdit"
            placeholder="请输入英文标识，如：common_image"
          />
        </el-form-item>
        <el-form-item label="上传地址" prop="uploadUrl">
          <el-input
            v-model="form.uploadUrl"
            placeholder="请输入上传接口地址，如 /api/upload/image"
          />
        </el-form-item>
        <el-form-item label="文件类型" prop="allowedTypes">
          <el-select
            v-model="form.allowedTypes"
            multiple
            allow-create
            filterable
            default-first-option
            placeholder="请选择或输入文件类型"
            style="width: 100%"
          >
            <el-option label="image/jpeg" value="image/jpeg" />
            <el-option label="image/png" value="image/png" />
            <el-option label="image/gif" value="image/gif" />
            <el-option label="image/webp" value="image/webp" />
            <el-option label="application/pdf" value="application/pdf" />
            <el-option label="text/plain" value="text/plain" />
            <el-option label="application/json" value="application/json" />
            <el-option label="video/mp4" value="video/mp4" />
            <el-option label="audio/mpeg" value="audio/mpeg" />
            <el-option label="application/vnd.ms-excel" value="application/vnd.ms-excel" />
            <el-option
              label="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
              value="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            />
          </el-select>
        </el-form-item>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="大小上限" prop="maxSize">
              <el-input v-model.number="form.maxSize" placeholder="请输入">
                <template #append>MB</template>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="数量上限" prop="maxCount">
              <el-input-number
                v-model="form.maxCount"
                :min="1"
                :max="100"
                controls-position="right"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="form.status">
            <el-radio label="active">启用</el-radio>
            <el-radio label="inactive">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="form.remark" type="textarea" :rows="3" placeholder="请输入备注说明" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { msgSuccess, msgError } from '@/utils/message'
import { ref, reactive, onMounted } from 'vue'
import { Search, RefreshRight, Plus, Edit, Delete, Refresh } from '@element-plus/icons-vue'
import {
  getUploadKeyList,
  createUploadKey,
  updateUploadKey,
  deleteUploadKey,
  getUploadKeyConfig,
  type UploadKeyItem,
} from '@/api'
import { ElMessageBox } from 'element-plus'

// 搜索表单
const searchForm = reactive({
  keyword: '',
  status: '',
})

// 表格数据
const loading = ref(false)
const tableData = ref<UploadKeyItem[]>([])

// 分页
const pagination = reactive({
  page: 1,
  pageSize: 10,
  total: 0,
})

const loadList = async () => {
  loading.value = true
  try {
    const res = await getUploadKeyList({
      keyword: searchForm.keyword || undefined,
      status: searchForm.status || undefined,
    })
    tableData.value = res.list
    pagination.total = res.total
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  pagination.page = 1
  loadList()
}

const handleReset = () => {
  searchForm.keyword = ''
  searchForm.status = ''
  pagination.page = 1
  loadList()
}

const handleSizeChange = (val: number) => {
  pagination.pageSize = val
  loadList()
}

const handlePageChange = (val: number) => {
  pagination.page = val
  loadList()
}

onMounted(() => {
  loadList()
})

// 状态快捷切换
const handleStatusChange = async (row: UploadKeyItem, val: string) => {
  try {
    await updateUploadKey(row.id, { status: val as 'active' | 'inactive' })
    msgSuccess('状态更新成功')
  } catch {
    row.status = val === 'active' ? 'inactive' : 'active'
    msgError('状态更新失败')
  }
}

// 弹窗表单
const dialogVisible = ref(false)
const isEdit = ref(false)
const submitLoading = ref(false)
const formRef = ref<any>(null)
const currentId = ref<number | null>(null)

const form = reactive({
  name: '',
  key: '',
  allowedTypes: [] as string[],
  maxSize: 10,
  maxCount: 5,
  uploadUrl: '',
  status: 'active' as 'active' | 'inactive',
  remark: '',
})

const rules = {
  name: [{ required: true, message: '请输入Key名称', trigger: 'blur' }],
  key: [
    { required: true, message: '请输入Key标识', trigger: 'blur' },
    { pattern: /^[a-zA-Z0-9_]+$/, message: 'Key标识只能包含英文、数字和下划线', trigger: 'blur' },
    {
      asyncValidator: (_rule: any, value: string, callback: (err?: Error) => void) => {
        if (!value) {
          callback()
          return
        }
        getUploadKeyConfig(value, isEdit.value ? (currentId.value ?? undefined) : undefined)
          .then((res) => {
            if (res.valid) {
              callback(new Error(res.message || '该Key标识已被占用'))
            } else {
              callback()
            }
          })
          .catch(() => callback())
      },
      trigger: 'blur',
    },
  ],
  allowedTypes: [
    { required: true, message: '请选择允许的文件类型', trigger: 'change', type: 'array' },
  ],
  maxSize: [{ required: true, message: '请输入最大文件大小', trigger: 'blur' }],
  maxCount: [{ required: true, message: '请输入最大上传数量', trigger: 'blur' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }],
}

const resetForm = () => {
  form.name = ''
  form.key = ''
  form.allowedTypes = []
  form.maxSize = 10
  form.maxCount = 5
  form.uploadUrl = ''
  form.status = 'active'
  form.remark = ''
  currentId.value = null
}

const handleAdd = () => {
  isEdit.value = false
  resetForm()
  dialogVisible.value = true
}

const handleEdit = (row: UploadKeyItem) => {
  isEdit.value = true
  currentId.value = row.id
  form.name = row.name
  form.key = row.key
  form.allowedTypes = [...row.allowedTypes]
  form.maxSize = row.maxSize
  form.maxCount = row.maxCount
  form.uploadUrl = row.uploadUrl || ''
  form.status = row.status
  form.remark = row.remark || ''
  dialogVisible.value = true
}

const handleSubmit = async () => {
  const valid = await formRef.value?.validate().catch(() => false)
  if (!valid) return

  submitLoading.value = true
  try {
    const payload = { ...form }
    if (isEdit.value && currentId.value !== null) {
      await updateUploadKey(currentId.value, payload)
      msgSuccess('更新成功')
    } else {
      await createUploadKey(payload)
      msgSuccess('创建成功')
    }
    dialogVisible.value = false
    loadList()
  } finally {
    submitLoading.value = false
  }
}

const handleDelete = (row: UploadKeyItem) => {
  ElMessageBox.confirm(`确定删除上传Key "${row.name}" 吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(async () => {
      await deleteUploadKey(row.id)
      msgSuccess('删除成功')
      loadList()
    })
    .catch(() => {
      // 取消
    })
}
</script>

<style scoped lang="scss">
.upload-management {
  .search-card {
    margin-bottom: 16px;
  }

  .table-card {
    .table-toolbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
    }
  }

  .pagination-wrap {
    display: flex;
    justify-content: flex-end;
    margin-top: 16px;
  }
}
</style>
