<script setup lang="ts">
import { useAppStore } from '@/store'
import BaseMenu from '@/components/system/BaseMenu/index.vue'
import TopNavBar from '@/components/system/TopNavBar/index.vue'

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

    <main class="content">
      <slot />
    </main>
  </div>
</template>

<style scoped lang="scss">
.layout-tb {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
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

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
  color: var(--text-h);
  flex-shrink: 0;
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

.content {
  flex: 1;
  padding: 20px;
  overflow: auto;
  min-width: 0;
}
</style>
