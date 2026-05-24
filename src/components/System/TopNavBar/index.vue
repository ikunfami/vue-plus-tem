<template>
  <div class="top-nav-bar">
    <NavBreadcrumb />
    <NavRight @open-search="globalSearchRef?.open()" />
    <GlobalSearch ref="globalSearchRef" />
  </div>
</template>

<script setup lang="ts">
import NavBreadcrumb from './NavBreadcrumb.vue'
import NavRight from './NavRight.vue'
import GlobalSearch from './GlobalSearch.vue'

const globalSearchRef = ref<InstanceType<typeof GlobalSearch>>()
</script>

<style scoped lang="scss">
.top-nav-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  padding: 0 20px;
  width: 100%;
}
</style>
