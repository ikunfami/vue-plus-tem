<template>
  <el-select
    v-model="selectedIcon"
    placeholder="请选择图标"
    filterable
    clearable
    style="width: 240px"
  >
    <template #prefix>
      <el-icon v-if="selectedIcon" :size="16">
        <component :is="allIconsMap[selectedIcon]" v-if="allIconsMap[selectedIcon]" />
        <!-- eslint-disable-next-line vue/no-v-html -->
        <span
          v-else-if="customSvgMap[selectedIcon]"
          class="custom-prefix"
          v-html="customSvgMap[selectedIcon]"
        />
      </el-icon>
    </template>
    <!-- 自定义图标 -->
    <el-option-group v-if="customIconStore.customIcons.length > 0" label="自定义图标">
      <el-option
        v-for="icon in customIconStore.customIcons"
        :key="icon.name"
        :label="icon.name"
        :value="icon.name"
      >
        <div class="option-content">
          <!-- eslint-disable-next-line vue/no-v-html -->
          <span class="custom-option-icon" v-html="icon.svg" />
          <span>{{ icon.name }}</span>
        </div>
      </el-option>
    </el-option-group>
    <!-- Element Plus 图标 -->
    <el-option-group label="Element Plus 图标">
      <el-option v-for="(component, name) in icons" :key="name" :label="name" :value="name">
        <div class="option-content">
          <el-icon :size="16">
            <component :is="component" />
          </el-icon>
          <span>{{ name }}</span>
        </div>
      </el-option>
    </el-option-group>
  </el-select>
</template>

<script setup lang="ts">
import * as icons from '@element-plus/icons-vue'
import { computed } from 'vue'
import { useCustomIconStore } from '@/store'

const iconsMap = icons as Record<string, unknown>
const selectedIcon = defineModel<string>({ default: '' })

const customIconStore = useCustomIconStore()

const customSvgMap = computed(() => {
  const map: Record<string, string> = {}
  customIconStore.customIcons.forEach((icon) => {
    map[icon.name] = icon.svg
  })
  return map
})

const allIconsMap = computed(() => {
  return { ...iconsMap }
})
</script>

<style scoped lang="scss">
.option-content {
  display: flex;
  align-items: center;
  gap: 8px;
}

.custom-prefix {
  width: 16px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;

  :deep(svg),
  :deep(img) {
    width: 16px;
    height: 16px;
  }
}

.custom-option-icon {
  width: 16px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;

  :deep(svg),
  :deep(img) {
    width: 16px;
    height: 16px;
  }
}
</style>
