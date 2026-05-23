<template>
  <div class="role-management">
    <!-- 搜索区域 -->
    <el-card shadow="never" class="search-card">
      <el-form :model="searchForm" inline>
        <el-form-item label="关键字">
          <el-input
            v-model="searchForm.keyword"
            placeholder="角色名称/标识"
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
        <div>
          <el-button type="primary" :icon="Plus" @click="handleAdd">新增角色</el-button>
        </div>
        <div>
          <el-button :icon="Refresh" @click="loadList">刷新</el-button>
        </div>
      </div>

      <el-table v-loading="loading" :data="tableData" stripe border>
        <el-table-column prop="id" label="ID" width="70" />
        <el-table-column prop="name" label="角色名称" width="120" />
        <el-table-column prop="code" label="角色标识" width="120" />
        <el-table-column prop="description" label="描述" min-width="200" show-overflow-tooltip />
        <el-table-column prop="permissions" label="权限" min-width="200">
          <template #default="{ row }">
            <el-space wrap>
              <el-tag v-for="perm in row.permissions" :key="perm" size="small" effect="plain">
                {{ permissionLabelMap[perm] || perm }}
              </el-tag>
            </el-space>
          </template>
        </el-table-column>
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
      :title="isEdit ? '编辑角色' : '新增角色'"
      width="560px"
      :close-on-click-modal="false"
      destroy-on-close
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="90px">
        <el-form-item label="角色名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入角色名称" />
        </el-form-item>
        <el-form-item label="角色标识" prop="code">
          <el-input v-model="form.code" placeholder="请输入角色标识，如 admin" :disabled="isEdit" />
        </el-form-item>
        <el-form-item label="描述" prop="description">
          <el-input
            v-model="form.description"
            type="textarea"
            :rows="3"
            placeholder="请输入角色描述"
          />
        </el-form-item>
        <el-form-item label="权限" prop="permissions">
          <el-checkbox-group v-model="form.permissions">
            <el-checkbox v-for="item in permissionOptions" :key="item.value" :label="item.value">
              {{ item.label }}
            </el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="form.status">
            <el-radio label="active">启用</el-radio>
            <el-radio label="inactive">禁用</el-radio>
          </el-radio-group>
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
import { ref, reactive, onMounted, computed } from 'vue'
import { Search, RefreshRight, Plus, Edit, Delete, Refresh } from '@element-plus/icons-vue'
import {
  getRoleList,
  createRole,
  updateRole,
  deleteRole,
  permissionOptions,
  type RoleItem,
} from '@/api'
import { ElMessageBox } from 'element-plus'

// 搜索表单
const searchForm = reactive({
  keyword: '',
  status: '',
})

// 表格数据
const loading = ref(false)
const tableData = ref<RoleItem[]>([])
const pagination = reactive({
  page: 1,
  pageSize: 10,
  total: 0,
})

const permissionLabelMap = computed(() => {
  const map: Record<string, string> = {}
  permissionOptions.forEach((item) => {
    map[item.value] = item.label
  })
  return map
})

// 加载列表
const loadList = async () => {
  loading.value = true
  try {
    const res = await getRoleList({
      keyword: searchForm.keyword,
      status: searchForm.status,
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
  pagination.page = 1
  loadList()
}

const handlePageChange = (val: number) => {
  pagination.page = val
  loadList()
}

onMounted(() => {
  loadList()
})

// 弹窗表单
const dialogVisible = ref(false)
const isEdit = ref(false)
const submitLoading = ref(false)
const formRef = ref<any>(null)
const currentId = ref<number | null>(null)

const form = reactive({
  name: '',
  code: '',
  description: '',
  permissions: [] as string[],
  status: 'active' as 'active' | 'inactive',
})

const rules = {
  name: [{ required: true, message: '请输入角色名称', trigger: 'blur' }],
  code: [{ required: true, message: '请输入角色标识', trigger: 'blur' }],
  description: [{ required: true, message: '请输入角色描述', trigger: 'blur' }],
  permissions: [
    { required: true, message: '请选择权限', trigger: 'change', type: 'array', min: 1 },
  ],
}

const resetForm = () => {
  form.name = ''
  form.code = ''
  form.description = ''
  form.permissions = []
  form.status = 'active'
  currentId.value = null
}

const handleAdd = () => {
  isEdit.value = false
  resetForm()
  dialogVisible.value = true
}

const handleEdit = (row: RoleItem) => {
  isEdit.value = true
  currentId.value = row.id
  form.name = row.name
  form.code = row.code
  form.description = row.description
  form.permissions = [...row.permissions]
  form.status = row.status
  dialogVisible.value = true
}

const handleSubmit = async () => {
  const valid = await formRef.value?.validate().catch(() => false)
  if (!valid) return

  submitLoading.value = true
  try {
    if (isEdit.value && currentId.value !== null) {
      await updateRole(currentId.value, { ...form })
      msgSuccess('角色更新成功')
    } else {
      await createRole({ ...form })
      msgSuccess('角色创建成功')
    }
    dialogVisible.value = false
    loadList()
  } finally {
    submitLoading.value = false
  }
}

// 状态快捷切换
const handleStatusChange = async (row: RoleItem, val: string) => {
  try {
    await updateRole(row.id, { status: val as 'active' | 'inactive' })
    msgSuccess('状态更新成功')
  } catch {
    row.status = val === 'active' ? 'inactive' : 'active'
    msgError('状态更新失败')
  }
}

const handleDelete = (row: RoleItem) => {
  ElMessageBox.confirm(`确定删除角色 "${row.name}" 吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(async () => {
      await deleteRole(row.id)
      msgSuccess('删除成功')
      loadList()
    })
    .catch(() => {
      // 取消
    })
}
</script>

<style scoped lang="scss">
.role-management {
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
