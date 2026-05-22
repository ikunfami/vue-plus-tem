import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

/**
 * Test Store - 供开发人员测试和学习 Pinia 功能
 * 展示了 State / Getters / Actions / 持久化 的完整用法
 */
export const useTestStore = defineStore(
  'test',
  () => {
    // ========== State ==========
    const message = ref('Hello Pinia')
    const count = ref(0)
    const price = ref(99.9)
    const isActive = ref(false)
    const tags = ref<string[]>(['vue', 'pinia', 'typescript'])
    const user = ref({
      name: '开发者',
      age: 25,
      skills: ['JavaScript', 'Vue'],
    })

    // ========== Getters ==========
    const doubleCount = computed(() => count.value * 2)

    const totalPrice = computed(() => {
      return price.value * count.value
    })

    const userInfo = computed(() => {
      return `${user.value.name}，${user.value.age} 岁，擅长 ${user.value.skills.join('、')}`
    })

    const activeStatus = computed(() => (isActive.value ? '已激活' : '未激活'))

    // ========== Actions ==========
    /** 递增计数 */
    function increment(n = 1) {
      count.value += n
    }

    /** 递减计数 */
    function decrement(n = 1) {
      count.value -= n
    }

    /** 重置所有状态 */
    function reset() {
      message.value = 'Hello Pinia'
      count.value = 0
      price.value = 99.9
      isActive.value = false
      tags.value = ['vue', 'pinia', 'typescript']
      user.value = {
        name: '开发者',
        age: 25,
        skills: ['JavaScript', 'Vue'],
      }
    }

    /** 切换激活状态 */
    function toggleActive() {
      isActive.value = !isActive.value
    }

    /** 添加标签 */
    function addTag(tag: string) {
      if (tag && !tags.value.includes(tag)) {
        tags.value.push(tag)
      }
    }

    /** 移除标签 */
    function removeTag(tag: string) {
      const index = tags.value.indexOf(tag)
      if (index > -1) {
        tags.value.splice(index, 1)
      }
    }

    /** 更新用户信息 */
    function updateUser(partial: Partial<typeof user.value>) {
      user.value = { ...user.value, ...partial }
    }

    /** 添加技能 */
    function addSkill(skill: string) {
      if (skill && !user.value.skills.includes(skill)) {
        user.value.skills.push(skill)
      }
    }

    /** 异步操作示例：模拟请求 */
    async function fetchData(delay = 1000) {
      return new Promise<string>((resolve) => {
        setTimeout(() => {
          message.value = `异步数据已更新（${new Date().toLocaleTimeString()}）`
          resolve(message.value)
        }, delay)
      })
    }

    return {
      // State
      message,
      count,
      price,
      isActive,
      tags,
      user,
      // Getters
      doubleCount,
      totalPrice,
      userInfo,
      activeStatus,
      // Actions
      increment,
      decrement,
      reset,
      toggleActive,
      addTag,
      removeTag,
      updateUser,
      addSkill,
      fetchData,
    }
  },
  {
    persist: true,
  }
)
