<script setup lang="ts">
import { useAppStore } from '@/store'
import BaseMenu from '@/components/system/BaseMenu/index.vue'
import TopNavBar from '@/components/system/TopNavBar/index.vue'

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
      <button class="toggle" @click="app.toggleSidebar">
        <span>{{ app.sidebarCollapsed ? '→' : '←' }}</span>
      </button>
    </aside>

    <div class="main">
      <header class="topbar">
        <TopNavBar />
      </header>
      <main class="content">
        <slot />
      </main>
    </div>
  </div>
</template>

<style scoped lang="scss">
.layout-ltb {
  display: flex;
  height: 100%;
  overflow: hidden;
}

.sidebar {
  width: 220px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  border-right: 1px solid var(--border);
  background: var(--panel-bg);
  transition: width 0.3s ease;

  &.collapsed {
    width: 64px;
  }
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 56px;
  padding: 0 16px;
  border-bottom: 1px solid var(--border);
  font-weight: 600;
  color: var(--text-h);
  white-space: nowrap;
  overflow: hidden;
}

.logo-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: var(--accent);
  color: #fff;
  font-size: 16px;
  flex-shrink: 0;
}

.menu-container {
  flex: 1;
  overflow: hidden;
}

.toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 44px;
  border: none;
  border-top: 1px solid var(--border);
  background: transparent;
  color: var(--text);
  cursor: pointer;
  font-size: 14px;
  transition: color 0.2s;

  &:hover {
    color: var(--accent);
  }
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

.content {
  flex: 1;
  padding: 20px;
  overflow: auto;
}
</style>
