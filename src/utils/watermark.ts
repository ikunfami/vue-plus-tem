/**
 * 水印绘制工具函数
 * 供 Watermark 组件和 v-watermark 指令共用
 */

export interface WatermarkOptions {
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

export function getTextLines(text?: string | string[]): string[] {
  if (!text) return []
  if (Array.isArray(text)) return text.filter(Boolean)
  return [text]
}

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
