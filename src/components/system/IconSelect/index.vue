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
        <component :is="iconsMap[selectedIcon]" />
      </el-icon>
    </template>
    <el-option v-for="(component, name) in icons" :key="name" :label="name" :value="name">
      <div class="option-content">
        <el-icon :size="16">
          <component :is="component" />
        </el-icon>
        <span>{{ name }}</span>
      </div>
    </el-option>
  </el-select>
</template>

<script setup lang="ts">
import * as icons from '@element-plus/icons-vue'

const iconsMap = icons as Record<string, unknown>
const selectedIcon = defineModel<string>({ default: '' })
</script>

<style scoped lang="scss">
.option-content {
  display: flex;
  align-items: center;
  gap: 8px;
}
</style>
