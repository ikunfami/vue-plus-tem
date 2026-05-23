<template>
  <div ref="containerRef" class="watermark-container">
    <slot />
    <div v-if="bgUrl" class="watermark-layer" :style="layerStyle" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { drawTextWatermark, drawImageWatermark } from '@/utils/watermark'

export interface WatermarkProps {
  /** 水印文字（单行字符串或字符串数组） */
  text?: string | string[]
  /** 图片水印 URL（优先级高于文字） */
  image?: string
  /** 字体大小 */
  fontSize?: number
  /** 字体族 */
  fontFamily?: string
  /** 文字颜色 */
  color?: string
  /** 旋转角度（度，负数逆时针） */
  rotate?: number
  /** 水平间距 */
  gapX?: number
  /** 垂直间距 */
  gapY?: number
  /** 透明度 0~1 */
  opacity?: number
  /** 水印单元宽度 */
  width?: number
  /** 水印单元高度 */
  height?: number
  /** 图片宽度 */
  imageWidth?: number
  /** 图片高度 */
  imageHeight?: number
  /** z-index */
  zIndex?: number
}

const props = withDefaults(defineProps<WatermarkProps>(), {
  text: '',
  image: '',
  fontSize: 14,
  fontFamily: 'sans-serif',
  color: 'rgba(0, 0, 0, 0.12)',
  rotate: -30,
  gapX: 120,
  gapY: 60,
  opacity: 1,
  width: 0,
  height: 0,
  imageWidth: 80,
  imageHeight: 80,
  zIndex: 1,
})

const containerRef = ref<HTMLDivElement | null>(null)
const bgUrl = ref('')

async function renderWatermark() {
  if (props.image) {
    bgUrl.value = await drawImageWatermark(props)
  } else {
    bgUrl.value = drawTextWatermark(props)
  }
}

const layerStyle = computed(() => {
  if (!bgUrl.value) return {}
  return {
    backgroundImage: `url(${bgUrl.value})`,
    backgroundRepeat: 'repeat',
    zIndex: props.zIndex,
  }
})

watch(
  () => [
    props.text,
    props.image,
    props.fontSize,
    props.fontFamily,
    props.color,
    props.rotate,
    props.gapX,
    props.gapY,
    props.opacity,
    props.width,
    props.height,
    props.imageWidth,
    props.imageHeight,
  ],
  renderWatermark,
  { deep: true }
)

onMounted(renderWatermark)
</script>

<style scoped lang="scss">
.watermark-container {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 120px;
}

.watermark-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
</style>
