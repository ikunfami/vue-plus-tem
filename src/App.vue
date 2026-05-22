<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import Layout from '@/layout/index.vue'
import { config } from '@/config'
import { useAppStore } from '@/store'
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
import zhTw from 'element-plus/dist/locale/zh-tw.mjs'
import en from 'element-plus/dist/locale/en.mjs'

const route = useRoute()
const app = useAppStore()

// 判断是否为嵌入模式或白名单路由（如登录、注册页）
const isEmbed = computed(() => {
  const embed = route.query.embed
  return embed !== undefined && embed !== 'false'
})

// 判断是否为白名单路由（不需要布局的页面）
const isWhiteListRoute = computed(() => {
  const whiteList = config.routes.whiteList
  return whiteList.some((path) => {
    // 精确匹配
    if (path === route.path) return true
    // 前缀匹配
    if (path.endsWith('/*')) {
      const prefix = path.slice(0, -2)
      return route.path.startsWith(prefix)
    }
    return false
  })
})

// 是否显示布局
const showLayout = computed(() => !isEmbed.value && !isWhiteListRoute.value)

// Element Plus 语言包
const elLocaleMap: Record<string, any> = {
  'zh-CN': zhCn,
  'zh-TW': zhTw,
  'en-US': en,
}

const elLocale = computed(() => elLocaleMap[app.locale] || zhCn)
</script>

<template>
  <el-config-provider :locale="elLocale">
    <!-- 白名单路由或嵌入模式：直接渲染页面 -->
    <RouterView v-if="!showLayout" />
    <!-- 其他页面：使用布局包裹 -->
    <Layout v-else />
  </el-config-provider>
</template>

<style scoped lang="scss"></style>
