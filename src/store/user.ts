import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { resetDynamicRoutes } from '@/router/guard'
import { useTagViewStore } from '@/store/tagView'
import router from '@/router'
import { config } from '@/config'

export const useUserStore = defineStore(
  'user',
  () => {
    const token = ref('')
    const userInfo = ref({
      id: '',
      username: '',
      nickname: '',
      avatar: '',
      email: '',
      phone: '',
      roles: [] as string[],
      permissions: [] as string[],
    })

    const isLoggedIn = computed(() => !!token.value)

    function setToken(newToken: string) {
      token.value = newToken
      localStorage.setItem('token', newToken)
    }

    function setUserInfo(info: Partial<typeof userInfo.value>) {
      userInfo.value = { ...userInfo.value, ...info }
    }

    function logout() {
      token.value = ''
      localStorage.removeItem('token')
      userInfo.value = {
        id: '',
        username: '',
        nickname: '',
        avatar: '',
        email: '',
        phone: '',
        roles: [],
        permissions: [],
      }
      // 清空标签页缓存
      const tagViewStore = useTagViewStore()
      tagViewStore.delAllViews()
      // 重置动态路由状态
      resetDynamicRoutes()
      // 跳转到登录页
      router.push({
        path: config.routes.loginPath,
        query: { redirect: router.currentRoute.value.fullPath },
      })
    }

    function hasRole(role: string) {
      return userInfo.value.roles.includes(role)
    }

    function hasPermission(permission: string) {
      return userInfo.value.permissions.includes(permission)
    }

    return {
      token,
      userInfo,
      isLoggedIn,
      setToken,
      setUserInfo,
      logout,
      hasRole,
      hasPermission,
    }
  },
  {
    persist: true,
  }
)
