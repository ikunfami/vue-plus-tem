<template>
  <div class="page-container">
    <h1>右键菜单组件演示</h1>
    <p class="desc">在下方各个区域内右击，体验 ContextMenu 组件的不同用法。</p>

    <el-row :gutter="20">
      <!-- 基础用法 -->
      <el-col :xs="24" :sm="12" :lg="8">
        <el-card class="demo-card">
          <template #header>
            <span>基础用法</span>
          </template>
          <ContextMenu :items="basicItems">
            <div class="demo-area">
              <el-icon :size="32"><Mouse /></el-icon>
              <p>在此区域右击</p>
            </div>
          </ContextMenu>
        </el-card>
      </el-col>

      <!-- 带图标菜单 -->
      <el-col :xs="24" :sm="12" :lg="8">
        <el-card class="demo-card">
          <template #header>
            <span>图标 + 禁用</span>
          </template>
          <ContextMenu :items="iconItems">
            <div class="demo-area primary">
              <el-icon :size="32"><Document /></el-icon>
              <p>右击查看图标与禁用项</p>
            </div>
          </ContextMenu>
        </el-card>
      </el-col>

      <!-- 分割线 -->
      <el-col :xs="24" :sm="12" :lg="8">
        <el-card class="demo-card">
          <template #header>
            <span>分割线分组</span>
          </template>
          <ContextMenu :items="dividedItems">
            <div class="demo-area success">
              <el-icon :size="32"><Grid /></el-icon>
              <p>右击查看分割线效果</p>
            </div>
          </ContextMenu>
        </el-card>
      </el-col>

      <!-- 列表项右键 -->
      <el-col :xs="24" :sm="12" :lg="12">
        <el-card class="demo-card">
          <template #header>
            <span>列表项右键</span>
          </template>
          <ul class="list-demo">
            <li v-for="item in listData" :key="item.id">
              <ContextMenu :items="getListItems(item)">
                <div class="list-row">
                  <el-avatar :size="36" :src="item.avatar" />
                  <div class="list-info">
                    <div class="list-title">{{ item.name }}</div>
                    <div class="list-desc">{{ item.desc }}</div>
                  </div>
                </div>
              </ContextMenu>
            </li>
          </ul>
        </el-card>
      </el-col>

      <!-- 动态菜单 -->
      <el-col :xs="24" :sm="12" :lg="12">
        <el-card class="demo-card">
          <template #header>
            <span>动态菜单内容</span>
          </template>
          <div class="tag-wrap">
            <ContextMenu v-for="tag in tags" :key="tag.id" :items="getTagItems(tag)">
              <el-tag :type="tag.type" size="large" class="tag-item">
                {{ tag.label }}
              </el-tag>
            </ContextMenu>
          </div>
          <p class="tip">右击上方标签，每个标签的菜单内容不同</p>
        </el-card>
      </el-col>
    </el-row>

    <!-- 事件日志 -->
    <el-card class="log-card">
      <template #header>
        <span>操作日志</span>
        <el-button text type="danger" size="small" @click="logs = []"> 清空 </el-button>
      </template>
      <el-timeline v-if="logs.length">
        <el-timeline-item
          v-for="(log, idx) in logs"
          :key="idx"
          :type="log.type"
          :timestamp="log.time"
        >
          {{ log.message }}
        </el-timeline-item>
      </el-timeline>
      <el-empty v-else description="暂无操作记录" />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import {
  Mouse,
  Document,
  Grid,
  Refresh,
  Close,
  Delete,
  Edit,
  View,
  CopyDocument,
  Download,
  Top,
} from '@element-plus/icons-vue'
import ContextMenu from '@/components/System/ContextMenu/index.vue'
import type { ContextMenuItem } from '@/components/System/ContextMenu/index.vue'

const logs = ref<{ message: string; time: string; type: any }[]>([])

function addLog(message: string, type: any = 'primary') {
  const now = new Date()
  const time = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`
  logs.value.unshift({ message, time, type })
}

// 基础用法
const basicItems: ContextMenuItem[] = [
  {
    label: '复制',
    icon: CopyDocument,
    handler: () => addLog('执行：复制', 'success'),
  },
  {
    label: '粘贴',
    handler: () => addLog('执行：粘贴', 'success'),
  },
  {
    label: '删除',
    icon: Delete,
    divided: true,
    handler: () => addLog('执行：删除', 'danger'),
  },
]

// 图标 + 禁用
const iconItems: ContextMenuItem[] = [
  {
    label: '查看详情',
    icon: View,
    handler: () => addLog('执行：查看详情', 'primary'),
  },
  {
    label: '编辑',
    icon: Edit,
    handler: () => addLog('执行：编辑', 'warning'),
  },
  {
    label: '下载',
    icon: Download,
    divided: true,
    handler: () => addLog('执行：下载', 'success'),
  },
  {
    label: '无权限操作（禁用）',
    icon: Close,
    disabled: true,
    handler: () => addLog('不会触发'),
  },
]

// 分割线分组
const dividedItems: ContextMenuItem[] = [
  {
    label: '刷新页面',
    icon: Refresh,
    handler: () => addLog('执行：刷新页面', 'primary'),
  },
  {
    label: '回到顶部',
    icon: Top,
    handler: () => {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      addLog('执行：回到顶部', 'success')
    },
  },
  {
    label: '复制当前链接',
    icon: CopyDocument,
    divided: true,
    handler: () => addLog('执行：复制当前链接', 'success'),
  },
  {
    label: '关闭当前页',
    icon: Close,
    handler: () => addLog('执行：关闭当前页', 'warning'),
  },
  {
    label: '关闭其他页',
    divided: true,
    handler: () => addLog('执行：关闭其他页', 'danger'),
  },
  {
    label: '关闭全部页',
    icon: Delete,
    handler: () => addLog('执行：关闭全部页', 'danger'),
  },
]

// 列表数据
const listData = [
  {
    id: 1,
    name: '张三',
    desc: '前端工程师',
    avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
  },
  {
    id: 2,
    name: '李四',
    desc: '后端工程师',
    avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
  },
  {
    id: 3,
    name: '王五',
    desc: '产品经理',
    avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
  },
]

function getListItems(item: (typeof listData)[0]): ContextMenuItem[] {
  return [
    {
      label: '查看资料',
      icon: View,
      handler: () => addLog(`查看 ${item.name} 的资料`, 'primary'),
    },
    {
      label: '发送消息',
      icon: Edit,
      handler: () => addLog(`给 ${item.name} 发送消息`, 'success'),
    },
    {
      label: '删除成员',
      icon: Delete,
      divided: true,
      handler: () => addLog(`删除成员 ${item.name}`, 'danger'),
    },
  ]
}

// 标签数据
const tags = [
  { id: 1, label: '首页', type: '' },
  { id: 2, label: '仪表盘', type: 'success' },
  { id: 3, label: '系统管理', type: 'warning' },
  { id: 4, label: '个人中心', type: 'info' },
]

function getTagItems(tag: (typeof tags)[0]): ContextMenuItem[] {
  return [
    {
      label: `刷新 ${tag.label}`,
      icon: Refresh,
      handler: () => addLog(`刷新标签：${tag.label}`, 'primary'),
    },
    {
      label: `关闭 ${tag.label}`,
      icon: Close,
      handler: () => addLog(`关闭标签：${tag.label}`, 'warning'),
    },
    {
      label: '关闭其他标签',
      divided: true,
      handler: () => addLog('关闭其他标签', 'danger'),
    },
  ]
}
</script>

<style scoped lang="scss">
.page-container {
  padding: 20px;
}

h1 {
  margin: 0 0 8px;
  font-size: 22px;
  color: var(--text-h);
}

.desc {
  margin: 0 0 20px;
  font-size: 14px;
  color: var(--text-light);
}

.demo-card {
  margin-bottom: 20px;

  :deep(.el-card__header) {
    font-weight: 500;
    color: var(--text-h);
  }
}

.demo-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  height: 140px;
  border-radius: 8px;
  background: var(--bg);
  border: 2px dashed var(--border);
  color: var(--text);
  cursor: context-menu;
  transition: all 0.2s;

  &:hover {
    border-color: var(--accent);
    color: var(--accent);
  }

  p {
    margin: 0;
    font-size: 13px;
  }
}

.list-demo {
  margin: 0;
  padding: 0;
  list-style: none;

  li {
    border-bottom: 1px solid var(--border);

    &:last-child {
      border-bottom: none;
    }
  }
}

.list-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px;
  cursor: context-menu;
  transition: background 0.2s;

  &:hover {
    background: var(--accent-bg);
  }
}

.list-info {
  flex: 1;
  min-width: 0;
}

.list-title {
  font-size: 14px;
  color: var(--text-h);
}

.list-desc {
  font-size: 12px;
  color: var(--text-light);
  margin-top: 2px;
}

.tag-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding: 10px;
  background: var(--bg);
  border-radius: 8px;
  border: 1px dashed var(--border);
}

.tag-item {
  cursor: context-menu;
}

.tip {
  margin: 12px 0 0;
  font-size: 12px;
  color: var(--text-light);
}

.log-card {
  margin-top: 8px;

  :deep(.el-card__header) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-weight: 500;
    color: var(--text-h);
  }
}

.context-menu-wrapper {
  width: 100%;
}
</style>
