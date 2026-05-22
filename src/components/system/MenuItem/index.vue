<template>
  <el-menu-item v-if="!item.children || item.children.length === 0" :index="item.path">
    <el-icon v-if="item.icon">
      <component :is="iconMap[item.icon]" />
    </el-icon>
    <template #title>
      <span>{{ translateTitle(item.title) }}</span>
    </template>
  </el-menu-item>

  <el-sub-menu v-else :index="item.path">
    <template #title>
      <el-icon v-if="item.icon">
        <component :is="iconMap[item.icon]" />
      </el-icon>
      <span>{{ translateTitle(item.title) }}</span>
    </template>
    <MenuItem v-for="child in item.children" :key="child.path" :item="child" />
  </el-sub-menu>
</template>

<script setup lang="ts">
defineOptions({ name: 'MenuItem' })

import { useI18n } from 'vue-i18n'
import * as icons from '@element-plus/icons-vue'

interface MenuItemData {
  path: string
  title: string
  icon?: string
  children?: MenuItemData[]
}

defineProps<{
  item: MenuItemData
}>()

const { t } = useI18n()

const iconMap = icons as Record<string, unknown>

// 中文标题 -> i18n key 映射
const titleMap: Record<string, string> = {
  首页: 'common.home',
  仪表盘: 'menu.dashboard',
  分析页: 'menu.analysis',
  工作台: 'menu.workplace',
  系统管理: 'menu.system',
  用户管理: 'menu.user',
  角色管理: 'menu.role',
  菜单管理: 'menu.menu',
  部门管理: 'menu.dept',
  日志管理: 'menu.log',
  操作日志: 'menu.operationLog',
  登录日志: 'menu.loginLog',
  配置管理: 'menu.config',
  基础配置: 'menu.basicConfig',
  网站设置: 'menu.webConfig',
  邮件设置: 'menu.emailConfig',
  商品管理: 'menu.product',
  商品列表: 'menu.productList',
  分类管理: 'menu.category',
  品牌管理: 'menu.brand',
  订单管理: 'menu.order',
  订单列表: 'menu.orderList',
  退款管理: 'menu.refund',
  数据统计: 'menu.statistics',
  销售统计: 'menu.salesStats',
  用户统计: 'menu.userStats',
  组件测试: 'menu.componentTest',
  基础测试: 'menu.basicTest',
  权限切换: 'menu.permissionSwitch',
  权限控制: 'menu.permissionDemo',
}

function translateTitle(title: string) {
  const key = titleMap[title]
  return key ? t(key) : title
}
</script>
