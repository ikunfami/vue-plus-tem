<template>
  <div v-if="searchVisible" class="search-overlay" @click="closeSearch">
    <div class="search-modal" @click.stop>
      <div class="search-input-wrap">
        <el-icon :size="18"><Search /></el-icon>
        <input
          ref="searchInputRef"
          v-model="searchKeyword"
          type="text"
          placeholder="搜索页面"
          class="search-input"
          @keydown.up.prevent="handleSearchUp"
          @keydown.down.prevent="handleSearchDown"
          @keydown.enter.prevent="handleSearchEnter"
          @keydown.esc.prevent="closeSearch"
        />
        <span class="search-shortcut">Esc</span>
      </div>
      <div v-if="searchResults.length > 0" class="search-results">
        <div
          v-for="(item, index) in searchResults"
          :key="item.path"
          class="search-result-item"
          :class="{ active: searchActiveIndex === index }"
          @click="handleSearchClick(item)"
          @mouseenter="searchActiveIndex = index"
        >
          <el-icon v-if="item.icon" :size="16">
            <component :is="item.icon" />
          </el-icon>
          <span v-else class="result-icon-placeholder" />
          <span class="result-title">{{ item.title }}</span>
          <span class="result-path">{{ item.path }}</span>
        </div>
      </div>
      <div v-else-if="searchKeyword" class="search-empty">未找到匹配的页面</div>
      <div class="search-footer">
        <span><kbd>↑</kbd> <kbd>↓</kbd> 选择</span>
        <span><kbd>Enter</kbd> 跳转</span>
        <span><kbd>ESC</kbd> 关闭</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Search } from '@element-plus/icons-vue'
import { useAppStore } from '@/store'

interface SearchRouteItem {
  title: string
  path: string
  icon?: string
}

const router = useRouter()
const app = useAppStore()

const searchVisible = ref(false)
const searchKeyword = ref('')
const searchActiveIndex = ref(0)
const searchInputRef = ref<HTMLInputElement>()

// 收集所有可搜索路由（过滤隐藏路由和无标题路由）
const allSearchRoutes = computed<SearchRouteItem[]>(() => {
  const routes = router.getRoutes()
  const list: SearchRouteItem[] = []
  routes.forEach((r) => {
    if (
      r.meta?.title &&
      r.meta?.hidden !== true &&
      r.path !== '/' &&
      !r.path.includes(':pathMatch')
    ) {
      list.push({
        title: r.meta.title as string,
        path: r.path,
        icon: (r.meta.icon as string) || undefined,
      })
    }
  })
  // 按路径去重
  const map = new Map<string, SearchRouteItem>()
  list.forEach((item) => {
    if (!map.has(item.path)) {
      map.set(item.path, item)
    }
  })
  return Array.from(map.values())
})

const searchResults = computed(() => {
  if (!searchKeyword.value.trim()) return allSearchRoutes.value
  const k = searchKeyword.value.toLowerCase()
  return allSearchRoutes.value.filter(
    (item) => item.title.toLowerCase().includes(k) || item.path.toLowerCase().includes(k)
  )
})

watch(searchResults, () => {
  searchActiveIndex.value = 0
})

const openSearch = () => {
  searchVisible.value = true
  searchKeyword.value = ''
  searchActiveIndex.value = 0
  nextTick(() => {
    searchInputRef.value?.focus()
  })
}

const closeSearch = () => {
  searchVisible.value = false
}

const handleSearchUp = () => {
  if (searchActiveIndex.value > 0) {
    searchActiveIndex.value--
  } else {
    searchActiveIndex.value = searchResults.value.length - 1
  }
}

const handleSearchDown = () => {
  if (searchActiveIndex.value < searchResults.value.length - 1) {
    searchActiveIndex.value++
  } else {
    searchActiveIndex.value = 0
  }
}

const handleSearchEnter = () => {
  const item = searchResults.value[searchActiveIndex.value]
  if (item) {
    router.push(item.path)
    closeSearch()
  }
}

const handleSearchClick = (item: SearchRouteItem) => {
  router.push(item.path)
  closeSearch()
}

// 全局快捷键 Ctrl+K / Cmd+K
const handleGlobalKeyDown = (e: KeyboardEvent) => {
  if (!app.showGlobalSearch) return
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault()
    openSearch()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleGlobalKeyDown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleGlobalKeyDown)
})

defineExpose({
  open: openSearch,
})
</script>

<style scoped lang="scss">
.search-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.45);
  backdrop-filter: blur(2px);
  z-index: 2000;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 120px;
}

.search-modal {
  width: 560px;
  max-width: 90vw;
  background: var(--panel-bg);
  border-radius: 12px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.search-input-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px 20px;
  border-bottom: 1px solid var(--border);

  .el-icon {
    color: var(--text-light);
    flex-shrink: 0;
  }
}

.search-input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-size: 16px;
  color: var(--text-h);
  min-width: 0;

  &::placeholder {
    color: var(--text-light);
  }
}

.search-shortcut {
  font-size: 12px;
  color: var(--text-light);
  background: var(--bg);
  padding: 2px 8px;
  border-radius: 4px;
  border: 1px solid var(--border);
  flex-shrink: 0;
}

.search-results {
  max-height: 320px;
  overflow-y: auto;
  padding: 8px;
}

.search-result-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.15s;
  color: var(--text);

  .el-icon {
    color: var(--text-light);
    flex-shrink: 0;
  }

  .result-icon-placeholder {
    width: 16px;
    flex-shrink: 0;
  }

  .result-title {
    flex: 1;
    font-size: 14px;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .result-path {
    font-size: 12px;
    color: var(--text-light);
    flex-shrink: 0;
  }

  &:hover,
  &.active {
    background: color-mix(in srgb, var(--accent) 8%, transparent);

    .el-icon {
      color: var(--accent);
    }

    .result-title {
      color: var(--accent);
    }
  }
}

.search-empty {
  padding: 24px;
  text-align: center;
  font-size: 14px;
  color: var(--text-light);
}

.search-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 10px 16px;
  border-top: 1px solid var(--border);
  font-size: 12px;
  color: var(--text-light);

  kbd {
    display: inline-block;
    padding: 2px 6px;
    border-radius: 4px;
    background: var(--bg);
    border: 1px solid var(--border);
    font-family: inherit;
    font-size: 11px;
    line-height: 1;
  }
}
</style>
