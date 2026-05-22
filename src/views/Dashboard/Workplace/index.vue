<template>
  <div class="workplace-page">
    <!-- 顶部欢迎区域 -->
    <el-card shadow="never" class="welcome-card">
      <div class="welcome-content">
        <div class="welcome-left">
          <el-avatar :size="64" :src="userStore.userInfo?.avatar || defaultAvatar" />
          <div class="welcome-text">
            <h2>
              {{ greeting }}，{{
                userStore.userInfo?.nickname || userStore.userInfo?.username || '系统管理员'
              }}，开始您一天的工作吧！
            </h2>
            <p>今日晴，20°C - 32°C!</p>
          </div>
        </div>
        <div class="welcome-stats">
          <div class="stat-item">
            <div class="stat-label">待办</div>
            <div class="stat-value">2/10</div>
          </div>
          <div class="stat-item">
            <div class="stat-label">项目</div>
            <div class="stat-value">8</div>
          </div>
          <div class="stat-item">
            <div class="stat-label">团队</div>
            <div class="stat-value">300</div>
          </div>
        </div>
      </div>
    </el-card>

    <el-row :gutter="16" class="main-row">
      <!-- 左侧区域 -->
      <el-col :xs="24" :md="16">
        <!-- 项目卡片 -->
        <el-card shadow="never" class="section-card">
          <template #header>
            <span class="card-title">项目</span>
          </template>
          <el-row :gutter="12">
            <el-col v-for="project in projects" :key="project.name" :xs="24" :sm="12">
              <div class="project-item">
                <div class="project-header">
                  <div
                    class="project-icon"
                    :style="{ backgroundColor: project.color + '20', color: project.color }"
                  >
                    <component :is="project.icon" />
                  </div>
                  <span class="project-name">{{ project.name }}</span>
                </div>
                <p class="project-desc">{{ project.desc }}</p>
                <div class="project-footer">
                  <span class="project-group">{{ project.group }}</span>
                  <span class="project-date">{{ project.date }}</span>
                </div>
              </div>
            </el-col>
          </el-row>
        </el-card>

        <!-- 最新动态 -->
        <el-card shadow="never" class="section-card">
          <template #header>
            <span class="card-title">最新动态</span>
          </template>
          <div class="activity-list">
            <div v-for="(activity, index) in activities" :key="index" class="activity-item">
              <el-avatar :size="36" :src="activity.avatar" />
              <div class="activity-content">
                <div class="activity-title">
                  <span class="activity-user">{{ activity.user }}</span>
                  <template v-for="(part, pIdx) in activity.parts" :key="pIdx">
                    <a
                      v-if="part.type === 'link'"
                      class="activity-link"
                      href="javascript:void(0)"
                      >{{ part.text }}</a
                    >
                    <span v-else>{{ part.text }}</span>
                  </template>
                </div>
              </div>
              <span class="activity-time">{{ activity.time }}</span>
            </div>
          </div>
        </el-card>
      </el-col>

      <!-- 右侧区域 -->
      <el-col :xs="24" :md="8">
        <!-- 快捷导航 -->
        <el-card shadow="never" class="section-card">
          <template #header>
            <span class="card-title">快捷导航</span>
          </template>
          <div class="nav-grid">
            <div
              v-for="nav in quickNavs"
              :key="nav.name"
              class="nav-item"
              @click="$router.push(nav.path)"
            >
              <div class="nav-icon" :style="{ color: nav.color }">
                <el-icon :size="24">
                  <component :is="nav.icon" />
                </el-icon>
              </div>
              <span class="nav-name">{{ nav.name }}</span>
            </div>
          </div>
        </el-card>

        <!-- 待办事项 -->
        <el-card shadow="never" class="section-card">
          <template #header>
            <span class="card-title">待办事项</span>
          </template>
          <div class="todo-list">
            <div
              v-for="(todo, index) in todos"
              :key="index"
              class="todo-item"
              :class="{ done: todo.done }"
            >
              <el-checkbox v-model="todo.done" size="large">
                <div class="todo-content">
                  <div class="todo-title">{{ todo.title }}</div>
                  <div class="todo-desc">{{ todo.desc }}</div>
                </div>
              </el-checkbox>
              <span class="todo-time">{{ todo.time }}</span>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useUserStore } from '@/store/user'
import {
  HomeFilled,
  TrendCharts,
  Grid,
  Setting,
  Key,
  Histogram,
  Link,
  Checked,
  Document,
  Aim,
  Refresh,
  EditPen,
} from '@element-plus/icons-vue'

const userStore = useUserStore()
const defaultAvatar = 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'

// 根据时间计算问候语
const greeting = computed(() => {
  const hour = new Date().getHours()
  if (hour < 12) return '早安'
  if (hour < 18) return '下午好'
  return '晚上好'
})

// 项目数据
const projects = [
  {
    name: 'Github',
    icon: Link,
    color: '#409eff',
    desc: '不要等待机会，而要创造机会。',
    group: '开源组',
    date: '2021-04-01',
  },
  {
    name: 'Vue',
    icon: Checked,
    color: '#67c23a',
    desc: '现在的你决定将来的你。',
    group: '算法组',
    date: '2021-04-01',
  },
  {
    name: 'Html5',
    icon: Document,
    color: '#e6a23c',
    desc: '没有什么才能比努力更重要。',
    group: '上班摸鱼',
    date: '2021-04-01',
  },
  {
    name: 'Angular',
    icon: Aim,
    color: '#f56c6c',
    desc: '热情和欲望可以突破一切难关。',
    group: 'UI',
    date: '2021-04-01',
  },
  {
    name: 'React',
    icon: Refresh,
    color: '#409eff',
    desc: '健康的身体是实现目标的基石。',
    group: '技术牛',
    date: '2021-04-01',
  },
  {
    name: 'Js',
    icon: EditPen,
    color: '#e6a23c',
    desc: '路是走出来的，而不是空想出来的。',
    group: '架构组',
    date: '2021-04-01',
  },
]

// 快捷导航
const quickNavs = [
  { name: '首页', path: '/', icon: HomeFilled, color: '#13c2c2' },
  { name: '仪表盘', path: '/dashboard/analysis', icon: TrendCharts, color: '#f5222d' },
  { name: '组件', path: '/component-test', icon: Grid, color: '#faad14' },
  { name: '系统管理', path: '/system/user', icon: Setting, color: '#52c41a' },
  { name: '权限管理', path: '/system/permission', icon: Key, color: '#722ed1' },
  { name: '图表', path: '/dashboard/analysis', icon: Histogram, color: '#eb2f96' },
]

// 最新动态
const activities = [
  {
    avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
    user: '威廉',
    parts: [
      { type: 'text', text: '在 ' },
      { type: 'link', text: 'github' },
      { type: 'text', text: ' 创建了项目 ' },
      { type: 'link', text: 'Vue' },
    ],
    time: '刚刚',
  },
  {
    avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
    user: '艾文',
    parts: [
      { type: 'text', text: '关注了 ' },
      { type: 'link', text: '威廉' },
    ],
    time: '1个小时前',
  },
  {
    avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
    user: '克里斯',
    parts: [
      { type: 'text', text: '发布了 ' },
      { type: 'link', text: '个人动态' },
    ],
    time: '1天前',
  },
]

// 待办事项
const todos = ref([
  {
    title: '审查前端代码提交',
    desc: '审查最近提交到Git仓库的前端代码，确保代码质量和规范。',
    time: '2024-07-30 11:00:00',
    done: false,
  },
  {
    title: '系统性能优化',
    desc: '检查并优化系统性能，降低CPU使用率。',
    time: '2024-07-30 11:00:00',
    done: true,
  },
  {
    title: '安全检查',
    desc: '进行系统安全检查，确保没有安全漏洞或未授权的访问。',
    time: '2024-07-30 11:00:00',
    done: false,
  },
])
</script>

<style scoped lang="scss">
.welcome-card {
  margin-bottom: 16px;
  border-radius: 8px;

  :deep(.el-card__body) {
    padding: 20px 24px;
  }
}

.welcome-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
}

.welcome-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.welcome-text {
  h2 {
    margin: 0 0 6px;
    font-size: 18px;
    font-weight: 600;
    color: var(--text-h);
  }

  p {
    margin: 0;
    font-size: 13px;
    color: var(--text);
  }
}

.welcome-stats {
  display: flex;
  gap: 32px;
}

.stat-item {
  text-align: right;

  .stat-label {
    font-size: 12px;
    color: var(--text);
    margin-bottom: 4px;
  }

  .stat-value {
    font-size: 22px;
    font-weight: 600;
    color: var(--text-h);
  }
}

.main-row {
  .el-col {
    margin-bottom: 0;
  }
}

.section-card {
  margin-bottom: 16px;
  border-radius: 8px;

  :deep(.el-card__header) {
    padding: 14px 20px;
    border-bottom: 1px solid var(--border);
  }

  :deep(.el-card__body) {
    padding: 16px 20px;
  }

  .card-title {
    font-size: 15px;
    font-weight: 600;
    color: var(--text-h);
  }
}

// 项目
.project-item {
  padding: 14px;
  margin-bottom: 12px;
  border-radius: 8px;
  border: 1px solid var(--border);
  transition: all 0.3s;
  cursor: pointer;

  &:hover {
    box-shadow: var(--shadow);
    border-color: var(--accent-border);
  }
}

.project-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}

.project-icon {
  width: 32px;
  height: 32px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
}

.project-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-h);
}

.project-desc {
  margin: 0 0 10px;
  font-size: 13px;
  color: var(--text);
  line-height: 1.5;
  min-height: 20px;
}

.project-footer {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--text);
}

// 快捷导航
.nav-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 16px 8px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
  border: 1px solid transparent;

  &:hover {
    background: var(--accent-bg);
    border-color: var(--accent-border);
  }
}

.nav-icon {
  margin-bottom: 8px;
}

.nav-name {
  font-size: 13px;
  color: var(--text);
}

// 最新动态
.activity-list {
  .activity-item {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 12px 0;
    border-bottom: 1px solid var(--border);

    &:last-child {
      border-bottom: none;
    }
  }
}

.activity-content {
  flex: 1;
  min-width: 0;
}

.activity-title {
  font-size: 13px;
  line-height: 1.5;
  color: var(--text);
}

.activity-user {
  font-weight: 600;
  color: var(--text-h);
}

.activity-link {
  color: var(--el-color-primary);
  text-decoration: none;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
}

.activity-time {
  font-size: 12px;
  color: var(--text);
  white-space: nowrap;
}

// 待办事项
.todo-list {
  .todo-item {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 0;
    border-bottom: 1px solid var(--border);

    &:last-child {
      border-bottom: none;
    }

    :deep(.el-checkbox) {
      align-items: flex-start;
      flex: 1;
      height: auto;

      .el-checkbox__label {
        padding-left: 10px;
        white-space: normal;
      }
    }

    &.done {
      .todo-title {
        text-decoration: line-through;
        color: var(--text);
      }

      .todo-desc {
        text-decoration: line-through;
        color: var(--text);
      }
    }
  }
}

.todo-content {
  flex: 1;
}

.todo-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-h);
  margin-bottom: 4px;
}

.todo-desc {
  font-size: 12px;
  color: var(--text);
  line-height: 1.4;
}

.todo-time {
  font-size: 12px;
  color: var(--text);
  white-space: nowrap;
  margin-top: 2px;
}
</style>
