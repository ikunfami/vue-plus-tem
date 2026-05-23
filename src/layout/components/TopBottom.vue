<script setup lang="ts">
import { useAppStore } from '@/store'
import BaseMenu from '@/components/system/BaseMenu/index.vue'
import TopNavBar from '@/components/system/TopNavBar/index.vue'
import TagView from '@/components/system/TagView/index.vue'

const app = useAppStore()
</script>

<template>
  <div class="layout-tb">
    <header class="topbar">
      <div class="topbar-left">
        <div class="logo">
          <span class="logo-icon">V</span>
          <span class="logo-text">{{ app.systemName }}</span>
        </div>
        <div class="menu">
          <BaseMenu mode="horizontal" />
        </div>
      </div>
      <TopNavBar :show-breadcrumb="false" class="nav-right" />
    </header>

    <TagView />

    <main class="content">
      <slot />
    </main>
  </div>
</template>

<style scoped lang="scss">
.layout-tb {
  display: flex;
  flex-direction: column;
}

.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 60px;
  padding: 0 20px;
  border-bottom: 1px solid var(--border);
  background: var(--panel-bg);
  gap: 20px;
}

.topbar-left {
  display: flex;
  align-items: center;
  gap: 20px;
  flex: 1;
  height: 100%;
}

.menu {
  flex: 1;
  min-width: 0;
  height: 100%;
  overflow: visible;
}

.nav-right {
  width: 300px;
}
</style>
