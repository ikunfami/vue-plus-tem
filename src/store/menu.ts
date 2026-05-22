import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { MenuItem } from '@/api/menu'

export const useMenuStore = defineStore(
  'menu',
  () => {
    // 菜单数据
    const menuList = ref<MenuItem[]>([])

    // 是否已加载菜单
    const isLoaded = ref(false)

    // 设置菜单数据
    function setMenuList(menus: MenuItem[]) {
      menuList.value = menus
      isLoaded.value = true
    }

    // 清空菜单数据
    function clearMenuList() {
      menuList.value = []
      isLoaded.value = false
    }

    return {
      menuList,
      isLoaded,
      setMenuList,
      clearMenuList,
    }
  },
  {
    persist: false, // 菜单不持久化，每次登录重新获取
  }
)
