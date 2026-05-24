/**
 * 水印绘制工具函数
 * 供 Watermark 组件和 v-watermark 指令共用
 */

/** 水印配置选项 */
export interface WatermarkOptions {
  /** 水印文字内容（单行或多行） */
  text?: string | string[]
  /** 水印图片 URL */
  image?: string
  /** 文字字号，默认 14px */
  fontSize?: number
  /** 文字字体，默认 sans-serif */
  fontFamily?: string
  /** 文字颜色，默认 rgba(0, 0, 0, 0.12) */
  color?: string
  /** 旋转角度（度），默认 -30 */
  rotate?: number
  /** 水平间距，默认 120 */
  gapX?: number
  /** 垂直间距，默认 60 */
  gapY?: number
  /** 透明度，默认 1 */
  opacity?: number
  /** 画布宽度 */
  width?: number
  /** 画布高度 */
  height?: number
  /** 图片宽度 */
  imageWidth?: number
  /** 图片高度 */
  imageHeight?: number
}

/**
 * 将水印文本转换为文字行数组
 * @param text - 单行字符串或字符串数组
 * @returns 过滤掉空值后的文字行数组
 */
export function getTextLines(text?: string | string[]): string[] {
  if (!text) return []
  if (Array.isArray(text)) return text.filter(Boolean)
  return [text]
}

/**
 * 测量文字在 Canvas 上的绘制尺寸
 * @param ctx - Canvas 2D 上下文
 * @param lines - 文字行数组
 * @param fontSize - 字号
 * @returns 文字块的宽度和高度
 */
function measureTextSize(ctx: CanvasRenderingContext2D, lines: string[], fontSize: number) {
  let maxWidth = 0
  const totalHeight = lines.length * (fontSize + 4)
  lines.forEach((line) => {
    const { width } = ctx.measureText(line)
    maxWidth = Math.max(maxWidth, width)
  })
  return { width: maxWidth + 16, height: totalHeight + 16 }
}

/**
 * 绘制文字水印，返回 base64 DataURL
 * @param options - 水印配置选项
 * @returns 水印图片的 base64 DataURL，无文字内容时返回空字符串
 */
export function drawTextWatermark(options: WatermarkOptions): string {
  const lines = getTextLines(options.text)
  if (!lines.length) return ''

  const fontSize = options.fontSize ?? 14
  const fontFamily = options.fontFamily ?? 'sans-serif'
  const color = options.color ?? 'rgba(0, 0, 0, 0.12)'
  const rotate = options.rotate ?? -30
  const opacity = options.opacity ?? 1
  const gapX = options.gapX ?? 120
  const gapY = options.gapY ?? 60
  const fontStr = `${fontSize}px ${fontFamily}`

  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  ctx.font = fontStr
  const { width: textWidth, height: textHeight } = measureTextSize(ctx, lines, fontSize)

  const rotateRad = (rotate * Math.PI) / 180
  const absSin = Math.abs(Math.sin(rotateRad))
  const absCos = Math.abs(Math.cos(rotateRad))

  const contentW = Math.ceil(textWidth * absCos + textHeight * absSin)
  const contentH = Math.ceil(textWidth * absSin + textHeight * absCos)
  const cellW = options.width || Math.max(gapX, contentW)
  const cellH = options.height || Math.max(gapY, contentH)

  canvas.width = cellW
  canvas.height = cellH

  ctx.clearRect(0, 0, cellW, cellH)
  ctx.save()
  ctx.translate(cellW / 2, cellH / 2)
  ctx.rotate(rotateRad)
  ctx.globalAlpha = opacity
  ctx.fillStyle = color
  ctx.font = fontStr
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  const lineHeight = fontSize + 4
  const startY = (-(lines.length - 1) * lineHeight) / 2

  lines.forEach((line, i) => {
    ctx.fillText(line, 0, startY + i * lineHeight)
  })

  ctx.restore()
  return canvas.toDataURL('image/png')
}

/**
 * 绘制图片水印，返回 base64 DataURL
 * @param options - 水印配置选项，必须包含 image 字段
 * @returns Promise<base64 DataURL>，加载失败或无图片时返回空字符串
 */
export function drawImageWatermark(options: WatermarkOptions): Promise<string> {
  return new Promise((resolve) => {
    if (!options.image) {
      resolve('')
      return
    }

    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      const rotate = options.rotate ?? -30
      const rotateRad = (rotate * Math.PI) / 180
      const absSin = Math.abs(Math.sin(rotateRad))
      const absCos = Math.abs(Math.cos(rotateRad))

      const imgW = options.imageWidth ?? 80
      const imgH = options.imageHeight ?? 80
      const contentW = Math.ceil(imgW * absCos + imgH * absSin)
      const contentH = Math.ceil(imgW * absSin + imgH * absCos)
      const gapX = options.gapX ?? 120
      const gapY = options.gapY ?? 60
      const cellW = options.width || Math.max(gapX, contentW)
      const cellH = options.height || Math.max(gapY, contentH)

      const canvas = document.createElement('canvas')
      canvas.width = cellW
      canvas.height = cellH
      const ctx = canvas.getContext('2d')
      if (!ctx) {
        resolve('')
        return
      }

      ctx.clearRect(0, 0, cellW, cellH)
      ctx.save()
      ctx.translate(cellW / 2, cellH / 2)
      ctx.rotate(rotateRad)
      ctx.globalAlpha = options.opacity ?? 1
      ctx.drawImage(img, -imgW / 2, -imgH / 2, imgW, imgH)
      ctx.restore()
      resolve(canvas.toDataURL('image/png'))
    }
    img.onerror = () => resolve('')
    img.src = options.image
  })
}
