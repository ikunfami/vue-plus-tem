<template>
  <el-dialog v-model="visible" title="快捷导航" width="680px" align-center destroy-on-close>
    <!-- 已添加区域 -->
    <div class="section">
      <div class="section-title">
        <span>我的快捷入口</span>
        <el-text v-if="quickNavStore.list.length" type="info" size="small">
          共 {{ quickNavStore.list.length }} 个
        </el-text>
      </div>

      <el-empty
        v-if="!quickNavStore.list.length"
        description="暂无快捷入口，从下方添加"
        :image-size="60"
      />

      <div v-else class="nav-grid">
        <div
          v-for="item in quickNavStore.list"
          :key="item.path"
          class="nav-card"
          @click="handleClick(item)"
        >
          <el-icon v-if="item.icon" :size="20">
            <component :is="getIcon(item.icon)" />
          </el-icon>
          <el-icon v-else :size="20"><Link /></el-icon>
          <span class="nav-title">{{ item.title }}</span>
          <el-icon class="nav-delete" :size="14" @click.stop="quickNavStore.remove(item.path)">
            <Close />
          </el-icon>
        </div>
      </div>
    </div>

    <el-divider />

    <!-- 可选菜单区域 -->
    <div class="section">
      <div class="section-title">
        <span>可选菜单</span>
        <div class="section-actions">
          <el-popover
            v-model:visible="customPopoverVisible"
            placement="bottom-end"
            title="添加自定义入口"
            :width="280"
            trigger="click"
          >
            <template #reference>
              <el-button type="primary" link size="small" :icon="EditPen"> 添加自定义 </el-button>
            </template>
            <el-form label-position="top" size="small" class="custom-form">
              <el-form-item label="名称">
                <el-input v-model="customForm.title" placeholder="例如：订单详情" clearable />
              </el-form-item>
              <el-form-item label="路径">
                <el-input
                  v-model="customForm.path"
                  placeholder="例如：/order/detail?id=123"
                  clearable
                />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" size="small" style="width: 100%" @click="handleAddCustom">
                  添加
                </el-button>
              </el-form-item>
            </el-form>
          </el-popover>
          <el-input
            v-model="keyword"
            placeholder="搜索菜单"
            size="small"
            clearable
            style="width: 180px"
          >
            <template #prefix
              ><el-icon><Search /></el-icon
            ></template>
          </el-input>
        </div>
      </div>

      <div class="menu-list">
        <div
          v-for="item in filteredMenus"
          :key="item.path"
          class="menu-item"
          :class="{ added: quickNavStore.has(item.path) }"
          @click="handleAdd(item)"
        >
          <el-icon v-if="item.icon" :size="16">
            <component :is="getIcon(item.icon)" />
          </el-icon>
          <el-icon v-else :size="16"><Link /></el-icon>
          <span class="menu-title">{{ item.title }}</span>
          <span class="menu-path">{{ item.path }}</span>
          <el-tag v-if="quickNavStore.has(item.path)" size="small" type="success">已添加</el-tag>
          <el-icon v-else class="menu-add" :size="14"><Plus /></el-icon>
        </div>
      </div>
    </div>
  </el-dialog>
</template>

<script setup lang="ts">
import type { MenuItem } from '@/api'
import { useQuickNavStore } from '@/store/quickNav'
import { useMenuStore } from '@/store/menu'
import { Search, Link, Close, Plus, EditPen } from '@element-plus/icons-vue'
import * as Icons from '@element-plus/icons-vue'

const visible = defineModel<boolean>('visible', { default: false })
const quickNavStore = useQuickNavStore()
const menuStore = useMenuStore()
const router = useRouter()

const keyword = ref('')
const customPopoverVisible = ref(false)
const customForm = reactive({ title: '', path: '' })

/** 添加自定义入口 */
function handleAddCustom() {
  const title = customForm.title.trim()
  const path = customForm.path.trim()
  if (!title) {
    ElMessage.warning('请输入名称')
    return
  }
  if (!path) {
    ElMessage.warning('请输入路径')
    return
  }
  if (quickNavStore.has(path)) {
    ElMessage.warning('该路径已存在')
    return
  }
  quickNavStore.add({ path, title })
  customForm.title = ''
  customForm.path = ''
  customPopoverVisible.value = false
  ElMessage.success('添加成功')
}

/** 扁平化菜单（只取有 component 的叶子节点，排除 hidden） */
const flatMenus = computed(() => {
  const result: MenuItem[] = []
  function walk(items: MenuItem[]) {
    for (const item of items) {
      if (item.hidden) continue
      if (item.children && item.children.length) {
        walk(item.children)
      } else if (item.component) {
        result.push(item)
      }
    }
  }
  walk(menuStore.menuList)
  return result
})

/** 搜索过滤 */
const filteredMenus = computed(() => {
  if (!keyword.value) return flatMenus.value
  const k = keyword.value.toLowerCase()
  return flatMenus.value.filter(
    (m) => m.title.toLowerCase().includes(k) || m.path.toLowerCase().includes(k)
  )
})

/** 动态获取图标组件 */
function getIcon(name: string) {
  return (Icons as any)[name] || Link
}

/** 点击快捷入口跳转 */
function handleClick(item: { path: string }) {
  visible.value = false
  router.push(item.path)
}

/** 添加 */
function handleAdd(item: MenuItem) {
  if (quickNavStore.has(item.path)) return
  quickNavStore.add({
    path: item.path,
    title: item.title,
    icon: item.icon,
  })
}
</script>

<style scoped lang="scss">
.section {
  .section-title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
    font-weight: 500;
    color: var(--text-h);
  }

  .section-actions {
    display: flex;
    align-items: center;
    gap: 12px;
  }
}

.custom-form {
  .el-form-item {
    margin-bottom: 10px;

    &:last-child {
      margin-bottom: 0;
      margin-top: 6px;
    }
  }
}

.nav-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 12px;
}

.nav-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 12px 8px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--panel-bg);
  cursor: pointer;
  transition: all 0.2s;
  position: relative;

  &:hover {
    border-color: var(--accent);
    color: var(--accent);

    .nav-delete {
      opacity: 1;
    }
  }

  .nav-title {
    font-size: 13px;
    text-align: center;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 100%;
  }

  .nav-delete {
    position: absolute;
    top: 4px;
    right: 4px;
    opacity: 0;
    transition: opacity 0.2s;
    color: var(--el-color-danger);

    &:hover {
      transform: scale(1.1);
    }
  }
}

.menu-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-height: 300px;
  overflow-y: auto;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: var(--bg);
  }

  &.added {
    cursor: default;
    opacity: 0.6;

    &:hover {
      background: transparent;
    }
  }

  .menu-title {
    font-size: 14px;
    color: var(--text);
    flex: 1;
  }

  .menu-path {
    font-size: 12px;
    color: var(--text-light);
    max-width: 200px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .menu-add {
    color: var(--accent);
    transition: transform 0.2s;

    &:hover {
      transform: scale(1.2);
    }
  }
}
</style>
