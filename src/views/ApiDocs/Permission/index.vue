<template>
  <MarkdownViewer :source="mdSource" />
</template>

<script setup lang="ts">
import MarkdownViewer from '@/components/MarkdownViewer/index.vue'
import mdSource from '../../../../docs/api/permission.md?raw'
</script>
