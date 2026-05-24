import type { App, Directive } from 'vue'
import { watch } from 'vue'
import { useUserStore } from '@/store/user'

/**
 * v-permission="permissionCode"
 * 有指定权限码时显示，否则隐藏（响应式）
 */
export const permission: Directive = {
  mounted(el, binding) {
    const userStore = useUserStore()
    const check = () => {
      const p = binding.value
      const has = !p || userStore.hasPermission(p) || userStore.hasPermission('*')
      el.style.display = has ? '' : 'none'
    }
    check()
    const stop = watch(() => userStore.userInfo.permissions, check, { deep: true })
    ;(el as any)._permissionStop = stop
  },
  unmounted(el) {
    ;(el as any)._permissionStop?.()
  },
}

/**
 * v-role="roleCode"
 * 属于指定角色时显示，否则隐藏（响应式）
 */
export const role: Directive = {
  mounted(el, binding) {
    const userStore = useUserStore()
    const check = () => {
      const r = binding.value
      const has = !r || userStore.hasRole(r)
      el.style.display = has ? '' : 'none'
    }
    check()
    const stop = watch(() => userStore.userInfo.roles, check, { deep: true })
    ;(el as any)._roleStop = stop
  },
  unmounted(el) {
    ;(el as any)._roleStop?.()
  },
}

export function install(app: App) {
  app.directive('permission', permission)
  app.directive('role', role)
}
