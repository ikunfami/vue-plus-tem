<template>
  <div class="menu-management">
    <!-- 搜索区域 -->
    <el-card shadow="never" class="search-card">
      <el-form :model="searchForm" inline>
        <el-form-item label="菜单名称">
          <el-input
            v-model="searchForm.title"
            placeholder="请输入菜单名称"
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
          <el-button type="primary" :icon="Plus" @click="handleAdd()">新增菜单</el-button>
          <el-button :icon="Refresh" @click="loadList">刷新</el-button>
        </div>
        <div>
          <el-button :icon="Expand" @click="expandAll">展开全部</el-button>
          <el-button :icon="Fold" @click="collapseAll">折叠全部</el-button>
        </div>
      </div>

      <el-table
        ref="tableRef"
        v-loading="loading"
        :data="tableData"
        row-key="id"
        stripe
        border
        :default-expand-all="isExpandAll"
        :tree-props="{ children: 'children' }"
      >
        <el-table-column prop="title" label="菜单名称" min-width="180">
          <template #default="{ row }">
            <el-icon v-if="row.icon" style="margin-right: 6px; vertical-align: middle">
              <component :is="iconMap[row.icon]" />
            </el-icon>
            <span>{{ row.title }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="path" label="路由路径" min-width="160" show-overflow-tooltip />
        <el-table-column prop="name" label="路由名称" width="140" show-overflow-tooltip />
        <el-table-column prop="component" label="组件路径" min-width="180" show-overflow-tooltip />
        <el-table-column prop="menuType" label="类型" width="90" align="center">
          <template #default="{ row }">
            <el-tag v-if="row.menuType === 'directory'" type="warning" size="small">目录</el-tag>
            <el-tag v-else-if="row.menuType === 'menu'" type="success" size="small">菜单</el-tag>
            <el-tag v-else type="info" size="small">按钮</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="sort" label="排序" width="70" align="center" />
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
        <el-table-column prop="keepAlive" label="缓存" width="80" align="center">
          <template #default="{ row }">
            <el-tag v-if="row.keepAlive" type="success" size="small">是</el-tag>
            <el-tag v-else type="info" size="small">否</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="permission" label="权限标识" width="140" show-overflow-tooltip />
        <el-table-column prop="createTime" label="创建时间" width="170" />
        <el-table-column label="操作" width="220" fixed="right">
          <template #default="{ row }">
            <el-button
              v-if="row.menuType !== 'button'"
              link
              type="primary"
              :icon="Plus"
              @click="handleAdd(row.id)"
            >
              新增
            </el-button>
            <el-button link type="primary" :icon="Edit" @click="handleEdit(row)">编辑</el-button>
            <el-button link type="danger" :icon="Delete" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 新增/编辑弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? '编辑菜单' : '新增菜单'"
      width="600px"
      :close-on-click-modal="false"
      destroy-on-close
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="上级菜单">
          <el-tree-select
            v-model="form.parentId"
            :data="menuTreeOptions"
            :props="{ label: 'title', value: 'id', children: 'children' }"
            check-strictly
            clearable
            placeholder="请选择上级菜单（不选则为顶级菜单）"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="菜单类型" prop="menuType">
          <el-radio-group v-model="form.menuType">
            <el-radio label="directory">目录</el-radio>
            <el-radio label="menu">菜单</el-radio>
            <el-radio label="button">按钮</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="菜单标题" prop="title">
          <el-input v-model="form.title" placeholder="请输入菜单标题" />
        </el-form-item>
        <el-form-item label="路由名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入路由名称（英文，如 SystemUser）" />
        </el-form-item>
        <el-form-item label="路由路径" prop="path">
          <el-input v-model="form.path" placeholder="请输入路由路径，如 /system/user" />
        </el-form-item>
        <el-form-item v-if="form.menuType !== 'button'" label="组件路径">
          <el-input v-model="form.component" placeholder="如 views/System/User/index" />
        </el-form-item>
        <el-form-item v-if="form.menuType !== 'button'" label="菜单图标">
          <IconSelect v-model="form.icon" />
        </el-form-item>
        <el-form-item label="排序" prop="sort">
          <el-input-number v-model="form.sort" :min="0" style="width: 100%" />
        </el-form-item>
        <el-form-item v-if="form.menuType !== 'button'" label="是否隐藏">
          <el-radio-group v-model="form.hidden">
            <el-radio :label="false">显示</el-radio>
            <el-radio :label="true">隐藏</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item v-if="form.menuType === 'menu'" label="页面缓存">
          <el-radio-group v-model="form.keepAlive">
            <el-radio :label="true">是</el-radio>
            <el-radio :label="false">否</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="form.status">
            <el-radio label="active">启用</el-radio>
            <el-radio label="inactive">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item v-if="form.menuType !== 'button'" label="权限标识">
          <el-input v-model="form.permission" placeholder="如 system:user:list" />
        </el-form-item>
        <el-form-item v-if="form.menuType === 'directory'" label="重定向">
          <el-input v-model="form.redirect" placeholder="请输入默认跳转路径" />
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
import { ref, reactive, onMounted, computed, nextTick } from 'vue'
import {
  Search,
  RefreshRight,
  Plus,
  Edit,
  Delete,
  Refresh,
  Expand,
  Fold,
} from '@element-plus/icons-vue'
import { getMenuTree, createMenu, updateMenu, deleteMenu, type SysMenu } from '@/api'
import { ElMessageBox } from 'element-plus'
import * as icons from '@element-plus/icons-vue'

const iconMap = icons as Record<string, unknown>

// 搜索表单
const searchForm = reactive({
  title: '',
  status: '',
})

// 表格数据
const loading = ref(false)
const tableData = ref<SysMenu[]>([])
const tableRef = ref<any>(null)
const isExpandAll = ref(true)

const loadList = async () => {
  loading.value = true
  try {
    const res = await getMenuTree({
      title: searchForm.title,
      status: searchForm.status,
    })
    tableData.value = res
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  loadList()
}

const handleReset = () => {
  searchForm.title = ''
  searchForm.status = ''
  loadList()
}

const expandAll = () => {
  isExpandAll.value = true
  nextTick(() => {
    tableData.value.forEach((row) => {
      tableRef.value?.toggleRowExpansion(row, true)
    })
  })
}

const collapseAll = () => {
  isExpandAll.value = false
  nextTick(() => {
    tableData.value.forEach((row) => {
      tableRef.value?.toggleRowExpansion(row, false)
    })
  })
}

onMounted(() => {
  loadList()
})

// 状态快捷切换
const handleStatusChange = async (row: SysMenu, val: string) => {
  try {
    await updateMenu(row.id, { status: val as 'active' | 'inactive' })
    msgSuccess('状态更新成功')
  } catch {
    // 失败时回滚状态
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
  parentId: null as number | null,
  menuType: 'menu' as 'directory' | 'menu' | 'button',
  title: '',
  name: '',
  path: '',
  component: '',
  icon: '',
  sort: 0,
  hidden: false,
  status: 'active' as 'active' | 'inactive',
  keepAlive: false,
  permission: '',
  redirect: '',
})

const rules = {
  menuType: [{ required: true, message: '请选择菜单类型', trigger: 'change' }],
  title: [{ required: true, message: '请输入菜单标题', trigger: 'blur' }],
  name: [{ required: true, message: '请输入路由名称', trigger: 'blur' }],
  path: [{ required: true, message: '请输入路由路径', trigger: 'blur' }],
  sort: [{ required: true, message: '请输入排序', trigger: 'blur' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }],
}

const resetForm = () => {
  form.parentId = null
  form.menuType = 'menu'
  form.title = ''
  form.name = ''
  form.path = ''
  form.component = ''
  form.icon = ''
  form.sort = 0
  form.hidden = false
  form.status = 'active'
  form.keepAlive = false
  form.permission = ''
  form.redirect = ''
  currentId.value = null
}

const handleAdd = (parentId?: number) => {
  isEdit.value = false
  resetForm()
  if (parentId !== undefined) {
    form.parentId = parentId
  }
  dialogVisible.value = true
}

const handleEdit = (row: SysMenu) => {
  isEdit.value = true
  currentId.value = row.id
  form.parentId = row.parentId
  form.menuType = row.menuType
  form.title = row.title
  form.name = row.name
  form.path = row.path
  form.component = row.component || ''
  form.icon = row.icon || ''
  form.sort = row.sort
  form.hidden = row.hidden
  form.status = row.status
  form.keepAlive = row.keepAlive || false
  form.permission = row.permission || ''
  form.redirect = row.redirect || ''
  dialogVisible.value = true
}

const handleSubmit = async () => {
  const valid = await formRef.value?.validate().catch(() => false)
  if (!valid) return

  submitLoading.value = true
  try {
    const payload = { ...form }
    if (isEdit.value && currentId.value !== null) {
      await updateMenu(currentId.value, payload)
      msgSuccess('菜单更新成功')
    } else {
      await createMenu(payload)
      msgSuccess('菜单创建成功')
    }
    dialogVisible.value = false
    loadList()
  } finally {
    submitLoading.value = false
  }
}

// 计算子节点数量（用于删除提示）
const countChildren = (row: SysMenu): number => {
  let count = 0
  const walk = (nodes: SysMenu[]) => {
    nodes.forEach((n) => {
      count++
      if (n.children && n.children.length > 0) {
        walk(n.children)
      }
    })
  }
  if (row.children && row.children.length > 0) {
    walk(row.children)
  }
  return count
}

const handleDelete = (row: SysMenu) => {
  const childCount = countChildren(row)
  const tip = childCount > 0 ? `（将同步删除其下 ${childCount} 个子菜单）` : ''
  ElMessageBox.confirm(`确定删除菜单 "${row.title}" 吗？${tip}`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(async () => {
      await deleteMenu(row.id)
      msgSuccess('删除成功')
      loadList()
    })
    .catch(() => {
      // 取消
    })
}

// 上级菜单选项（编辑时排除自身及其子节点）
const menuTreeOptions = computed(() => {
  const filter = (nodes: SysMenu[]): SysMenu[] => {
    return nodes
      .filter((n) => n.id !== currentId.value)
      .map((n) => {
        if (n.children && n.children.length > 0) {
          return { ...n, children: filter(n.children) }
        }
        return n
      })
  }
  return filter(tableData.value)
})
</script>

<style scoped lang="scss">
.menu-management {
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
}
</style>
