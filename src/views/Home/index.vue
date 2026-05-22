<template>
  <component :is="currentComponent" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useUserStore } from '@/store/user'
import AdminHome from './AdminHome.vue'
import UserHome from './UserHome.vue'
import TestHome from './TestHome.vue'

const userStore = useUserStore()

// 角色优先级映射，便于扩展更多角色
const rolePriority = ['admin', 'user', 'test']

const roleComponentMap: Record<string, any> = {
  admin: AdminHome,
  user: UserHome,
  test: TestHome,
}

const currentComponent = computed(() => {
  const roles = userStore.userInfo?.roles || []
  // 按优先级查找第一个匹配的角色
  const matchedRole = rolePriority.find((r) => roles.includes(r))
  return matchedRole ? roleComponentMap[matchedRole] : UserHome
})
</script>
