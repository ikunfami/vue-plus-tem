<script setup lang="ts">
import { useAppStore } from '@/store'
import BaseMenu from '@/components/system/BaseMenu/index.vue'
import TopNavBar from '@/components/system/TopNavBar/index.vue'
import TagView from '@/components/system/TagView/index.vue'

const app = useAppStore()
</script>

<template>
  <div class="layout-ltb">
    <aside class="sidebar" :class="{ collapsed: app.sidebarCollapsed }">
      <div class="logo">
        <span class="logo-icon">V</span>
        <span v-show="!app.sidebarCollapsed" class="logo-text">{{ app.systemName }}</span>
      </div>
      <div class="menu-container">
        <BaseMenu />
      </div>
      <button v-if="app.showSidebarCollapseButton" class="toggle" @click="app.toggleSidebar">
        <span>{{ app.sidebarCollapsed ? '→' : '←' }}</span>
      </button>
    </aside>

    <div class="main">
      <header class="topbar">
        <TopNavBar />
      </header>
      <TagView />
      <main class="content">
        <slot />
      </main>
    </div>
  </div>
</template>

<style scoped lang="scss">
.layout-ltb {
  display: flex;
}

.main {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.topbar {
  display: flex;
  align-items: center;
  height: 56px;
  padding: 0;
  border-bottom: 1px solid var(--border);
  background: var(--panel-bg);
}

.menu-container {
  flex: 1;
  overflow: hidden;
}
</style>
