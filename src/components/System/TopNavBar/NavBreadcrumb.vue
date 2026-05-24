<template>
  <div v-if="app.showBreadcrumbSwitch && app.layoutType === 'left-top-bottom'" class="nav-left">
    <el-breadcrumb separator="/">
      <el-breadcrumb-item v-for="item in breadcrumbs" :key="item.path" :to="item.to">
        {{ item.title }}
      </el-breadcrumb-item>
    </el-breadcrumb>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useAppStore } from '@/store'

const route = useRoute()
const app = useAppStore()
const { t } = useI18n()

const breadcrumbs = computed(() => {
  const matched = route.matched.filter((item) => item.meta?.title && item.path !== '/')
  const list = matched.map((item, index) => ({
    title: item.meta.title as string,
    path: item.path,
    to:
      index === matched.length - 1 || (item.children && item.children.length > 0)
        ? undefined
        : { path: item.path },
  }))

  // 当前不在首页时，自动在最前面插入首页
  if (list.length === 0 || list[0].path !== '/home') {
    list.unshift({
      title: t('common.home'),
      path: '/home',
      to: { path: '/home' },
    })
  }

  return list
})
</script>

<style scoped lang="scss">
.nav-left {
  display: flex;
  align-items: center;
  min-width: 0;

  :deep(.el-breadcrumb) {
    font-size: 14px;
  }
}
</style>
