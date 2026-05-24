import type { App, DirectiveBinding } from 'vue'
import { drawTextWatermark, drawImageWatermark } from '@/utils/watermark'

export interface WatermarkDirectiveOptions {
  text?: string | string[]
  image?: string
  fontSize?: number
  fontFamily?: string
  color?: string
  rotate?: number
  gapX?: number
  gapY?: number
  opacity?: number
  width?: number
  height?: number
  imageWidth?: number
  imageHeight?: number
}

async function applyWatermark(el: HTMLElement, options: WatermarkDirectiveOptions) {
  const bgUrl = options.image ? await drawImageWatermark(options) : drawTextWatermark(options)

  if (!bgUrl) return

  el.style.backgroundImage = `url(${bgUrl})`
  el.style.backgroundRepeat = 'repeat'
}

const vWatermark = {
  async mounted(el: HTMLElement, binding: DirectiveBinding<WatermarkDirectiveOptions>) {
    await applyWatermark(el, binding.value || {})
  },
  async updated(el: HTMLElement, binding: DirectiveBinding<WatermarkDirectiveOptions>) {
    await applyWatermark(el, binding.value || {})
  },
}

export default vWatermark

export function install(app: App) {
  app.directive('watermark', vWatermark)
}
