<template>
  <div class="profile-page">
    <!-- 左侧个人信息 -->
    <div class="profile-left">
      <el-card class="user-card" shadow="never">
        <div class="avatar-wrap">
          <el-avatar :size="100" :src="userInfo.avatar" />
        </div>
        <h3 class="nickname">{{ userInfo.nickname }}</h3>
        <p class="signature">{{ userInfo.signature }}</p>

        <div class="info-list">
          <div class="info-item">
            <el-icon><OfficeBuilding /></el-icon>
            <span>{{ userInfo.position }}</span>
          </div>
          <div class="info-item">
            <el-icon><Location /></el-icon>
            <span>{{ userInfo.company }}</span>
          </div>
          <div class="info-item">
            <el-icon><MapLocation /></el-icon>
            <span>{{ userInfo.address }}</span>
          </div>
        </div>

        <el-divider />

        <div class="section-title">标签</div>
        <div class="tag-list">
          <el-tag v-for="tag in userInfo.tags" :key="tag" size="small" effect="plain">
            {{ tag }}
          </el-tag>
        </div>

        <el-divider />

        <div class="section-title">团队</div>
        <div class="team-list">
          <div v-for="team in userInfo.teams" :key="team.name" class="team-item">
            <el-avatar :size="24" :src="team.avatar" />
            <span class="team-name">{{ team.name }}</span>
          </div>
        </div>

        <el-divider />

        <el-button type="primary" style="width: 100%" @click="router.push('/profile/settings')">
          <el-icon><Setting /></el-icon>
          个人设置
        </el-button>
      </el-card>
    </div>

    <!-- 右侧内容 -->
    <div class="profile-right">
      <el-card shadow="never">
        <el-tabs v-model="activeTab">
          <el-tab-pane label="文章" name="article">
            <div class="article-list">
              <div v-for="article in articleList" :key="article.id" class="article-item">
                <h4 class="article-title">{{ article.title }}</h4>
                <p class="article-desc">{{ article.description }}</p>
                <div class="article-meta">
                  <el-icon><Clock /></el-icon>
                  <span>{{ article.time }}</span>
                  <el-divider direction="vertical" />
                  <el-icon><View /></el-icon>
                  <span>{{ article.views }}</span>
                  <el-divider direction="vertical" />
                  <el-icon><Star /></el-icon>
                  <span>{{ article.likes }}</span>
                </div>
              </div>
            </div>
          </el-tab-pane>

          <el-tab-pane label="应用" name="app">
            <div class="app-grid">
              <el-card
                v-for="app in appList"
                :key="app.id"
                class="app-card"
                shadow="hover"
                body-style="padding: 16px;"
              >
                <div class="app-header">
                  <el-avatar :size="40" :src="app.logo" />
                  <span class="app-name">{{ app.name }}</span>
                </div>
                <div class="app-stats">
                  <div class="stat-item">
                    <div class="stat-label">活跃用户</div>
                    <div class="stat-value">{{ app.activeUsers }}</div>
                  </div>
                  <div class="stat-item">
                    <div class="stat-label">新增用户</div>
                    <div class="stat-value">{{ app.newUsers }}</div>
                  </div>
                </div>
                <el-divider style="margin: 12px 0" />
                <div class="app-actions">
                  <el-button text :icon="Download" />
                  <el-button text :icon="Edit" />
                  <el-button text :icon="Share" />
                  <el-dropdown>
                    <el-button text :icon="MoreFilled" />
                    <template #dropdown>
                      <el-dropdown-menu>
                        <el-dropdown-item>查看详情</el-dropdown-item>
                        <el-dropdown-item>编辑应用</el-dropdown-item>
                        <el-dropdown-item divided>删除</el-dropdown-item>
                      </el-dropdown-menu>
                    </template>
                  </el-dropdown>
                </div>
              </el-card>
            </div>
          </el-tab-pane>

          <el-tab-pane label="项目" name="project">
            <div class="project-list">
              <el-card
                v-for="project in projectList"
                :key="project.id"
                class="project-card"
                shadow="hover"
              >
                <div class="project-header">
                  <el-avatar :size="40" :src="project.logo" />
                  <div class="project-info">
                    <div class="project-name">{{ project.name }}</div>
                    <div class="project-desc">{{ project.description }}</div>
                  </div>
                </div>
                <div class="project-progress">
                  <span>进度</span>
                  <el-progress :percentage="project.progress" :stroke-width="8" />
                </div>
                <div class="project-footer">
                  <div class="project-members">
                    <el-avatar
                      v-for="(member, idx) in project.members"
                      :key="idx"
                      :size="24"
                      :src="member"
                      :style="{
                        marginLeft: idx > 0 ? '-8px' : '0',
                        zIndex: project.members.length - idx,
                      }"
                    />
                  </div>
                  <span class="project-time">{{ project.time }}</span>
                </div>
              </el-card>
            </div>
          </el-tab-pane>
        </el-tabs>
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  OfficeBuilding,
  Location,
  MapLocation,
  Clock,
  View,
  Star,
  Download,
  Edit,
  Share,
  MoreFilled,
} from '@element-plus/icons-vue'

const router = useRouter()

const activeTab = ref('app')

const userInfo = ref({
  avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
  nickname: '天野远子',
  signature: '海纳百川，有容乃大',
  position: '交互专家',
  company: '蚂蚁金服 - 某某某事业群 - 某某平台部 - 某某技术部 - UED',
  address: '浙江省杭州市',
  tags: ['很有想法的', '专注设计', '辣~', '大长腿', '川妹子', '海纳百川'],
  teams: [
    {
      name: '科学搬砖组',
      avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
    },
    {
      name: '程序员日常',
      avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
    },
    {
      name: '设计天团',
      avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
    },
    {
      name: '中二少女团',
      avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
    },
    {
      name: '骗你学计算机',
      avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
    },
  ],
})

const articleList = ref([
  {
    id: 1,
    title: '如何在 Vue 3 中使用组合式 API',
    description:
      '本文详细介绍了 Vue 3 组合式 API 的使用方法和最佳实践，包括 setup 函数、响应式引用、计算属性等核心概念。',
    time: '2026-05-20',
    views: 1250,
    likes: 86,
  },
  {
    id: 2,
    title: 'Element Plus 主题定制完全指南',
    description:
      '深入讲解 Element Plus 的 CSS 变量体系，以及如何根据设计需求定制主题色、圆角、阴影等视觉风格。',
    time: '2026-05-15',
    views: 980,
    likes: 72,
  },
  {
    id: 3,
    title: '前端性能优化实践总结',
    description:
      '从代码分割、懒加载、缓存策略、图片优化等多个维度，总结前端项目中的性能优化实践经验。',
    time: '2026-05-10',
    views: 2100,
    likes: 156,
  },
  {
    id: 4,
    title: 'TypeScript 高级类型技巧',
    description:
      '介绍 TypeScript 中的条件类型、映射类型、模板字面量类型等高级用法，提升类型系统的表达能力。',
    time: '2026-05-05',
    views: 1680,
    likes: 112,
  },
])

const appList = ref([
  {
    id: 1,
    name: 'Alipay',
    logo: 'https://gw.alipayobjects.com/zos/rmsportal/WdGqmHpayyMjiEhcKoVE.png',
    activeUsers: '17万',
    newUsers: '1,700',
  },
  {
    id: 2,
    name: 'Angular',
    logo: 'https://gw.alipayobjects.com/zos/rmsportal/zOsKZmFRdUtvpqCImOVY.png',
    activeUsers: '12万',
    newUsers: '1,200',
  },
  {
    id: 3,
    name: 'Ant Design',
    logo: 'https://gw.alipayobjects.com/zos/rmsportal/dURIMkkrRFpPgTuzkwnC.png',
    activeUsers: '25万',
    newUsers: '3,200',
  },
  {
    id: 4,
    name: 'Ant Design Pro',
    logo: 'https://gw.alipayobjects.com/zos/rmsportal/sfjbOqnsXXJgNCjCzDBL.png',
    activeUsers: '8万',
    newUsers: '800',
  },
  {
    id: 5,
    name: 'Bootstrap',
    logo: 'https://gw.alipayobjects.com/zos/rmsportal/siCrBXXhmvTQGWPNLBow.png',
    activeUsers: '30万',
    newUsers: '5,000',
  },
  {
    id: 6,
    name: 'React',
    logo: 'https://gw.alipayobjects.com/zos/rmsportal/kZzEazZySxsTzXqrZmZl.png',
    activeUsers: '45万',
    newUsers: '8,500',
  },
  {
    id: 7,
    name: 'Vue',
    logo: 'https://gw.alipayobjects.com/zos/rmsportal/ComBAopvDONHQhgOXVDc.png',
    activeUsers: '38万',
    newUsers: '6,200',
  },
  {
    id: 8,
    name: 'Webpack',
    logo: 'https://gw.alipayobjects.com/zos/rmsportal/nxkuOJlYpbVpYSZSgqjm.png',
    activeUsers: '15万',
    newUsers: '2,100',
  },
])

const projectList = ref([
  {
    id: 1,
    name: 'VuePlusTem',
    description: '基于 Vue 3 的中后台管理系统模板',
    logo: 'https://gw.alipayobjects.com/zos/rmsportal/ComBAopvDONHQhgOXVDc.png',
    progress: 85,
    members: [
      'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
      'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
      'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
    ],
    time: '3 小时前',
  },
  {
    id: 2,
    name: 'Element Plus',
    description: '一套基于 Vue 3 的桌面端组件库',
    logo: 'https://gw.alipayobjects.com/zos/rmsportal/dURIMkkrRFpPgTuzkwnC.png',
    progress: 92,
    members: [
      'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
      'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
    ],
    time: '昨天',
  },
  {
    id: 3,
    name: 'Ant Design Vue',
    description: 'Ant Design 的 Vue 实现',
    logo: 'https://gw.alipayobjects.com/zos/rmsportal/sfjbOqnsXXJgNCjCzDBL.png',
    progress: 68,
    members: [
      'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
      'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
      'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
      'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
    ],
    time: '3 天前',
  },
])
</script>

<style scoped lang="scss">
.profile-page {
  display: flex;
  gap: 20px;
  padding: 0;

  @media (max-width: 1024px) {
    flex-direction: column;
  }
}

.profile-left {
  width: 320px;
  flex-shrink: 0;

  @media (max-width: 1024px) {
    width: 100%;
  }
}

.profile-right {
  flex: 1;
  min-width: 0;
}

/* 左侧用户卡片 */
.user-card {
  :deep(.el-card__body) {
    padding: 24px;
  }

  .avatar-wrap {
    display: flex;
    justify-content: center;
    margin-bottom: 16px;
  }

  .nickname {
    text-align: center;
    font-size: 20px;
    font-weight: 600;
    color: var(--text-h);
    margin: 0 0 8px;
  }

  .signature {
    text-align: center;
    font-size: 14px;
    color: var(--text);
    margin: 0 0 20px;
  }

  .info-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .info-item {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    color: var(--text);

    .el-icon {
      color: var(--text-light);
      flex-shrink: 0;
    }

    span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }

  .section-title {
    font-size: 14px;
    font-weight: 600;
    color: var(--text-h);
    margin-bottom: 12px;
  }

  .tag-list {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .team-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .team-item {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 14px;
    color: var(--text);

    .team-name {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }
}

/* 文章列表 */
.article-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.article-item {
  padding: 16px;
  border-radius: 8px;
  background: var(--panel-bg);
  border: 1px solid var(--border);
  transition: box-shadow 0.2s;

  &:hover {
    box-shadow: var(--shadow);
  }

  .article-title {
    font-size: 16px;
    font-weight: 600;
    color: var(--text-h);
    margin: 0 0 8px;
  }

  .article-desc {
    font-size: 14px;
    color: var(--text);
    margin: 0 0 12px;
    line-height: 1.6;
  }

  .article-meta {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    color: var(--text-light);

    .el-icon {
      font-size: 14px;
    }
  }
}

/* 应用网格 */
.app-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
}

.app-card {
  :deep(.el-card__body) {
    padding: 16px;
  }

  .app-header {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 16px;

    .app-name {
      font-size: 16px;
      font-weight: 600;
      color: var(--text-h);
    }
  }

  .app-stats {
    display: flex;
    gap: 24px;

    .stat-item {
      flex: 1;
    }

    .stat-label {
      font-size: 12px;
      color: var(--text-light);
      margin-bottom: 4px;
    }

    .stat-value {
      font-size: 22px;
      font-weight: 600;
      color: var(--text-h);
    }
  }

  .app-actions {
    display: flex;
    justify-content: space-between;
    align-items: center;

    .el-button {
      padding: 6px 8px;
    }
  }
}

/* 项目列表 */
.project-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
}

.project-card {
  :deep(.el-card__body) {
    padding: 16px;
  }

  .project-header {
    display: flex;
    gap: 12px;
    margin-bottom: 16px;

    .project-info {
      flex: 1;
      min-width: 0;
    }

    .project-name {
      font-size: 16px;
      font-weight: 600;
      color: var(--text-h);
      margin-bottom: 4px;
    }

    .project-desc {
      font-size: 13px;
      color: var(--text-light);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }

  .project-progress {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 16px;
    font-size: 13px;
    color: var(--text);

    .el-progress {
      flex: 1;
    }
  }

  .project-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;

    .project-members {
      display: flex;
      align-items: center;

      .el-avatar {
        border: 2px solid var(--panel-bg);
      }
    }

    .project-time {
      font-size: 13px;
      color: var(--text-light);
    }
  }
}
</style>
