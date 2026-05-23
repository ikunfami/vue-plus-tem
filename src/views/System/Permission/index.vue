<template>
  <div class="permission-management">
    <!-- 搜索区域 -->
    <el-card shadow="never" class="search-card">
      <el-form :model="searchForm" inline>
        <el-form-item label="关键字">
          <el-input
            v-model="searchForm.keyword"
            placeholder="权限名称/标识"
            clearable
            style="width: 220px"
          />
        </el-form-item>
        <el-form-item label="类型">
          <el-select
            v-model="searchForm.type"
            placeholder="全部类型"
            clearable
            style="width: 140px"
          >
            <el-option label="目录" value="catalog" />
            <el-option label="菜单" value="menu" />
            <el-option label="按钮" value="button" />
            <el-option label="接口" value="api" />
          </el-select>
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
        <el-button type="primary" :icon="Plus" @click="handleAdd">新增权限</el-button>
        <el-button :icon="Refresh" @click="loadList">刷新</el-button>
      </div>

      <el-table
        v-loading="loading"
        :data="tableData"
        stripe
        border
        row-key="id"
        :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
        default-expand-all
      >
        <el-table-column prop="name" label="权限名称" min-width="180">
          <template #default="{ row }">
            <el-icon v-if="row.type === 'catalog'" class="type-icon catalog"
              ><FolderOpened
            /></el-icon>
            <el-icon v-else-if="row.type === 'menu'" class="type-icon menu"><Menu /></el-icon>
            <el-icon v-else-if="row.type === 'button'" class="type-icon button"><Mouse /></el-icon>
            <el-icon v-else class="type-icon api"><Link /></el-icon>
            <span>{{ row.name }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="code" label="权限标识" width="180" />
        <el-table-column prop="type" label="类型" width="90">
          <template #default="{ row }">
            <el-tag :type="typeTagType(row.type)" size="small">{{ typeMap[row.type] }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="sort" label="排序" width="70" align="center" />
        <el-table-column prop="description" label="描述" min-width="200" show-overflow-tooltip />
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
    </el-card>

    <!-- 新增/编辑弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? '编辑权限' : '新增权限'"
      width="520px"
      :close-on-click-modal="false"
      destroy-on-close
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="90px">
        <el-form-item label="上级权限">
          <el-tree-select
            v-model="form.parentId"
            :data="parentOptions"
            :props="{ label: 'name', value: 'id', children: 'children' }"
            check-strictly
            clearable
            placeholder="请选择上级权限（为空则为顶级）"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="权限名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入权限名称" />
        </el-form-item>
        <el-form-item label="权限标识" prop="code">
          <el-input v-model="form.code" placeholder="如 user:manage、user:view" />
        </el-form-item>
        <el-form-item label="权限类型" prop="type">
          <el-radio-group v-model="form.type">
            <el-radio-button label="catalog">目录</el-radio-button>
            <el-radio-button label="menu">菜单</el-radio-button>
            <el-radio-button label="button">按钮</el-radio-button>
            <el-radio-button label="api">接口</el-radio-button>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="排序" prop="sort">
          <el-input-number v-model="form.sort" :min="0" :max="999" style="width: 150px" />
        </el-form-item>
        <el-form-item label="描述" prop="description">
          <el-input
            v-model="form.description"
            type="textarea"
            :rows="3"
            placeholder="请输入权限描述"
          />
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
import { ref, reactive, onMounted } from 'vue'
import {
  Search,
  RefreshRight,
  Plus,
  Edit,
  Delete,
  Refresh,
  FolderOpened,
  Menu,
  Mouse,
  Link,
} from '@element-plus/icons-vue'
import {
  getPermissionTree,
  getPermissionList,
  createPermission,
  updatePermission,
  deletePermission,
  type PermissionItem,
  type PermissionType,
} from '@/api'
import { ElMessageBox } from 'element-plus'

// 搜索表单
const searchForm = reactive({
  keyword: '',
  type: '',
  status: '',
})

// 表格数据
const loading = ref(false)
const tableData = ref<PermissionItem[]>([])

const typeMap: Record<PermissionType, string> = {
  catalog: '目录',
  menu: '菜单',
  button: '按钮',
  api: '接口',
}

const typeTagType = (type: PermissionType) => {
  const map: Record<string, string> = {
    catalog: 'primary',
    menu: 'success',
    button: 'warning',
    api: 'info',
  }
  return map[type] || 'info'
}

// 加载列表（树形）
const loadList = async () => {
  loading.value = true
  try {
    if (searchForm.keyword || searchForm.type || searchForm.status) {
      // 有筛选条件时平铺展示
      const res = await getPermissionList({
        keyword: searchForm.keyword,
        type: searchForm.type,
        status: searchForm.status,
      })
      tableData.value = res.list
    } else {
      // 无筛选条件时树形展示
      const tree = await getPermissionTree()
      tableData.value = tree
      parentOptions.value = tree
    }
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  loadList()
}

const handleReset = () => {
  searchForm.keyword = ''
  searchForm.type = ''
  searchForm.status = ''
  loadList()
}

onMounted(() => {
  loadList()
})

// 父级权限选项
const parentOptions = ref<PermissionItem[]>([])

// 弹窗表单
const dialogVisible = ref(false)
const isEdit = ref(false)
const submitLoading = ref(false)
const formRef = ref<any>(null)
const currentId = ref<number | null>(null)

const form = reactive({
  parentId: null as number | null,
  name: '',
  code: '',
  type: 'button' as PermissionType,
  sort: 0,
  description: '',
  status: 'active' as 'active' | 'inactive',
})

const rules = {
  name: [{ required: true, message: '请输入权限名称', trigger: 'blur' }],
  code: [{ required: true, message: '请输入权限标识', trigger: 'blur' }],
  type: [{ required: true, message: '请选择权限类型', trigger: 'change' }],
  sort: [{ required: true, message: '请输入排序', trigger: 'blur' }],
}

const resetForm = () => {
  form.parentId = null
  form.name = ''
  form.code = ''
  form.type = 'button'
  form.sort = 0
  form.description = ''
  form.status = 'active'
  currentId.value = null
}

const handleAdd = () => {
  isEdit.value = false
  resetForm()
  dialogVisible.value = true
}

const handleEdit = (row: PermissionItem) => {
  isEdit.value = true
  currentId.value = row.id
  form.parentId = row.parentId
  form.name = row.name
  form.code = row.code
  form.type = row.type
  form.sort = row.sort
  form.description = row.description
  form.status = row.status
  dialogVisible.value = true
}

const handleSubmit = async () => {
  const valid = await formRef.value?.validate().catch(() => false)
  if (!valid) return

  submitLoading.value = true
  try {
    if (isEdit.value && currentId.value !== null) {
      await updatePermission(currentId.value, { ...form })
      msgSuccess('权限更新成功')
    } else {
      await createPermission({ ...form })
      msgSuccess('权限创建成功')
    }
    dialogVisible.value = false
    loadList()
  } finally {
    submitLoading.value = false
  }
}

// 状态快捷切换
const handleStatusChange = async (row: PermissionItem, val: string) => {
  try {
    await updatePermission(row.id, { status: val as 'active' | 'inactive' })
    msgSuccess('状态更新成功')
  } catch {
    row.status = val === 'active' ? 'inactive' : 'active'
    msgError('状态更新失败')
  }
}

const handleDelete = (row: PermissionItem) => {
  const hasChildren = row.children && row.children.length > 0
  const msg = hasChildren
    ? `权限 "${row.name}" 下存在子权限，删除将同时移除所有子权限，是否继续？`
    : `确定删除权限 "${row.name}" 吗？`

  ElMessageBox.confirm(msg, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(async () => {
      await deletePermission(row.id)
      msgSuccess('删除成功')
      loadList()
    })
    .catch(() => {
      // 取消
    })
}
</script>

<style scoped lang="scss">
.permission-management {
  .search-card {
    margin-bottom: 16px;
  }

  .table-card {
    .table-toolbar {
      margin-bottom: 16px;
    }
  }

  .type-icon {
    margin-right: 6px;
    vertical-align: middle;

    &.catalog {
      color: #409eff;
    }

    &.menu {
      color: #67c23a;
    }

    &.button {
      color: #e6a23c;
    }

    &.api {
      color: #909399;
    }
  }
}
</style>
