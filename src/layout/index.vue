<script setup lang="ts">
import { computed } from 'vue'
import { useAppStore } from '@/store'
import LeftTopBottom from './components/LeftTopBottom.vue'
import TopBottom from './components/TopBottom.vue'
import TopLeftRight from './components/TopLeftRight.vue'

const app = useAppStore()

const layoutMap = {
  'left-top-bottom': LeftTopBottom,
  'top-bottom': TopBottom,
  'top-left-right': TopLeftRight,
}

const currentLayout = computed(() => {
  return layoutMap[app.layoutType] || LeftTopBottom
})
</script>

<template>
  <component :is="currentLayout">
    <RouterView />
  </component>
</template>
