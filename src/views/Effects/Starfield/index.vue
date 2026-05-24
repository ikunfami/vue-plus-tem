<template>
  <div class="starfield-page">
    <canvas ref="canvasRef" class="starfield-canvas" />
    <div class="starfield-info">
      <h1>星空特效</h1>
      <p>移动鼠标与星星互动，点击画布产生星云爆发</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const canvasRef = ref<HTMLCanvasElement | null>(null)

interface Star {
  x: number
  y: number
  z: number
  size: number
  opacity: number
  speed: number
  twinkleSpeed: number
  twinkleOffset: number
}

interface ShootingStar {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
}

interface MouseStar {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  color: string
}

let animationId = 0
let stars: Star[] = []
let shootingStars: ShootingStar[] = []
let mouseStars: MouseStar[] = []
let mouseX = 0
let mouseY = 0

function initCanvas() {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  // 重置状态
  shootingStars = []
  mouseStars = []
  mouseX = 0
  mouseY = 0

  const resize = () => {
    const dpr = window.devicePixelRatio || 1
    canvas.width = canvas.offsetWidth * dpr
    canvas.height = canvas.offsetHeight * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  resize()
  window.addEventListener('resize', resize)

  // 初始化星星
  const starCount = 300
  stars = []
  for (let i = 0; i < starCount; i++) {
    stars.push(createStar(canvas.offsetWidth, canvas.offsetHeight))
  }

  // 鼠标事件
  const handleMouseMove = (e: MouseEvent) => {
    const rect = canvas.getBoundingClientRect()
    mouseX = e.clientX - rect.left
    mouseY = e.clientY - rect.top
  }

  const handleClick = (e: MouseEvent) => {
    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    for (let i = 0; i < 30; i++) {
      mouseStars.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 8,
        vy: (Math.random() - 0.5) * 8,
        life: 1,
        color: `hsl(${Math.random() * 60 + 200}, 80%, 70%)`,
      })
    }
  }

  canvas.addEventListener('mousemove', handleMouseMove)
  canvas.addEventListener('click', handleClick)

  const animate = () => {
    try {
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      ctx.clearRect(0, 0, w, h)

      // 渐变背景
      const gradient = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.max(w, h))
      gradient.addColorStop(0, '#0a0e27')
      gradient.addColorStop(0.5, '#050817')
      gradient.addColorStop(1, '#02040a')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, w, h)

      // 绘制星星
      const time = Date.now() * 0.001
      stars.forEach((star) => {
        // 鼠标引力
        const dx = mouseX - star.x
        const dy = mouseY - star.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 200 && dist > 0) {
          star.x += (dx / dist) * 0.3
          star.y += (dy / dist) * 0.3
        }

        // 缓慢移动
        star.y += star.speed
        if (star.y > h) {
          star.y = 0
          star.x = Math.random() * w
        }

        // 闪烁
        const twinkle = Math.sin(time * star.twinkleSpeed + star.twinkleOffset) * 0.5 + 0.5
        const alpha = star.opacity * (0.5 + twinkle * 0.5)

        // 视差大小
        const size = star.size * (1 + star.z * 0.5)

        ctx.beginPath()
        ctx.arc(star.x, star.y, Math.max(0, size), 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`
        ctx.fill()

        // 大星星加光晕
        if (size > 1.5) {
          ctx.beginPath()
          ctx.arc(star.x, star.y, Math.max(0, size * 3), 0, Math.PI * 2)
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.1})`
          ctx.fill()
        }
      })

      // 随机生成流星
      if (Math.random() < 0.01) {
        shootingStars.push({
          x: Math.random() * w,
          y: Math.random() * h * 0.3,
          vx: Math.random() * 3 + 2,
          vy: Math.random() * 2 + 1,
          life: 1,
          maxLife: 1,
        })
      }

      // 绘制流星
      shootingStars = shootingStars.filter((s) => s.life > 0)
      shootingStars.forEach((s) => {
        s.x += s.vx
        s.y += s.vy
        s.life -= 0.015

        const tailLen = 30
        const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * tailLen, s.y - s.vy * tailLen)
        grad.addColorStop(0, `rgba(255, 255, 255, ${Math.max(0, s.life)})`)
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)')

        ctx.beginPath()
        ctx.moveTo(s.x, s.y)
        ctx.lineTo(s.x - s.vx * tailLen, s.y - s.vy * tailLen)
        ctx.strokeStyle = grad
        ctx.lineWidth = 2
        ctx.stroke()

        ctx.beginPath()
        ctx.arc(s.x, s.y, 2, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0, s.life)})`
        ctx.fill()
      })

      // 绘制鼠标点击爆发的星星
      mouseStars = mouseStars.filter((s) => s.life > 0)
      mouseStars.forEach((s) => {
        s.x += s.vx
        s.y += s.vy
        s.vx *= 0.95
        s.vy *= 0.95
        s.life -= 0.02

        const radius = Math.max(0, 2 * s.life)
        ctx.beginPath()
        ctx.arc(s.x, s.y, radius, 0, Math.PI * 2)
        ctx.fillStyle = s.color.replace(')', `, ${Math.max(0, s.life)})`).replace('hsl', 'hsla')
        ctx.fill()
      })
    } catch (err) {
      console.error('Starfield animate error:', err)
    }

    animationId = requestAnimationFrame(animate)
  }

  animate()

  return () => {
    window.removeEventListener('resize', resize)
    canvas.removeEventListener('mousemove', handleMouseMove)
    canvas.removeEventListener('click', handleClick)
    cancelAnimationFrame(animationId)
  }
}

function createStar(w: number, h: number): Star {
  return {
    x: Math.random() * w,
    y: Math.random() * h,
    z: Math.random(),
    size: Math.random() * 1.5 + 0.3,
    opacity: Math.random() * 0.8 + 0.2,
    speed: Math.random() * 0.15 + 0.02,
    twinkleSpeed: Math.random() * 2 + 1,
    twinkleOffset: Math.random() * Math.PI * 2,
  }
}

onMounted(() => {
  const cleanup = initCanvas()
  onUnmounted(() => {
    cleanup?.()
    cancelAnimationFrame(animationId)
  })
})
</script>

<style scoped lang="scss">
.starfield-page {
  position: relative;
  width: 100%;
  height: calc(100vh - 140px);
  min-height: 400px;
  overflow: hidden;
  background: #02040a;
}

.starfield-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  cursor: crosshair;
}

.starfield-info {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  pointer-events: none;
  user-select: none;
  z-index: 1;

  h1 {
    margin: 0 0 12px;
    font-size: 48px;
    font-weight: 300;
    color: #fff;
    text-shadow: 0 0 20px rgba(255, 255, 255, 0.3);
    letter-spacing: 8px;
  }

  p {
    margin: 0;
    font-size: 14px;
    color: rgba(255, 255, 255, 0.5);
    letter-spacing: 2px;
  }
}
</style>
