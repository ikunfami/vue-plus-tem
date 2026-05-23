<template>
  <div class="page-container">
    <div class="button-bar">
      <el-button type="primary" plain @click="playSmallFireworks">
        <el-icon :size="20"><Star /></el-icon>
        <span>放个小礼花</span>
      </el-button>
      <el-button type="danger" plain @click="playRedPacket">
        <el-icon :size="20"><Present /></el-icon>
        <span>打开幸运红包</span>
      </el-button>
      <el-button type="warning" plain @click="playFireworksShow">
        <el-icon :size="20"><MagicStick /></el-icon>
        <span>璀璨烟火秀</span>
      </el-button>
      <el-button type="info" plain @click="playSnow">
        <el-icon :size="20"><Cloudy /></el-icon>
        <span>飘点小雪花</span>
      </el-button>
      <el-button type="success" plain @click="playBlizzard">
        <el-icon :size="20"><WindPower /></el-icon>
        <span>浪漫暴风雪</span>
      </el-button>
    </div>

    <el-card class="desc-card">
      <template #header>
        <span>礼花组件说明</span>
      </template>
      <el-descriptions :column="1" border>
        <el-descriptions-item label="显示时机">
          点击上方按钮即可触发对应的礼花特效，支持五种不同的视觉效果。
        </el-descriptions-item>
        <el-descriptions-item label="礼花样式">
          默认显示几何图形彩纸屑，支持彩色礼花、红包金币、烟花绽放、雪花飘落、暴风雪等多种样式。
        </el-descriptions-item>
        <el-descriptions-item label="配置文件">
          在页面源码中可自定义颜色、角度、数量、重力等参数，调整礼花效果。
        </el-descriptions-item>
        <el-descriptions-item label="快捷键">
          点击按钮即可播放，无需快捷键。支持连续点击叠加效果。
        </el-descriptions-item>
      </el-descriptions>
    </el-card>

    <el-card class="desc-card usage-card">
      <template #header>
        <span>canvas-confetti 使用说明</span>
      </template>

      <div class="usage-section">
        <h4>1. 安装依赖</h4>
        <el-tag type="info" class="code-block">npm install canvas-confetti</el-tag>
      </div>

      <div class="usage-section">
        <h4>2. 基本用法</h4>
        <pre class="code-pre" v-text="codeBasic" />
      </div>

      <div class="usage-section">
        <h4>3. 常用配置参数</h4>
        <el-table :data="confettiOptions" size="small" border>
          <el-table-column prop="param" label="参数" width="160" />
          <el-table-column prop="type" label="类型" width="120" />
          <el-table-column prop="desc" label="说明" />
          <el-table-column prop="default" label="默认值" width="140" />
        </el-table>
      </div>

      <div class="usage-section">
        <h4>4. 进阶示例 — 发射方向</h4>
        <pre class="code-pre" v-text="codeAdvanced" />
      </div>

      <div class="usage-section">
        <h4>5. 持续动画 — 雪花/暴风雪效果</h4>
        <pre class="code-pre" v-text="codeLoop" />
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import confetti from 'canvas-confetti'
import { Star, Present, MagicStick, Cloudy, WindPower } from '@element-plus/icons-vue'

// 1. 放个小礼花：先左边，再右边，最后中间，从底部向上迸发
function playSmallFireworks() {
  const colors = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff']
  const common = {
    particleCount: 60,
    spread: 55,
    startVelocity: 60,
    origin: { y: 1 },
    colors,
    gravity: 1.2,
    ticks: 150,
  }

  // 左边
  confetti({ ...common, angle: 60, origin: { x: 0, y: 1 } })

  // 右边
  setTimeout(() => {
    confetti({ ...common, angle: 120, origin: { x: 1, y: 1 } })
  }, 200)

  // 中间
  setTimeout(() => {
    confetti({ ...common, angle: 90, origin: { x: 0.5, y: 1 } })
  }, 1000)
}

// 2. 打开幸运红包：红色金色，从底部向上爆发
function playRedPacket() {
  const colors = ['#ff0000', '#ff4d4f', '#ffa502', '#ffd700', '#ff6348']
  const end = Date.now() + 1000

  ;(function frame() {
    confetti({
      particleCount: 6,
      angle: 70,
      spread: 55,
      startVelocity: 55,
      origin: { x: 0, y: 1 },
      colors,
      shapes: ['circle', 'square'],
      gravity: 1.2,
    })
    confetti({
      particleCount: 6,
      angle: 110,
      spread: 55,
      startVelocity: 55,
      origin: { x: 1, y: 1 },
      colors,
      shapes: ['circle', 'square'],
      gravity: 1.2,
    })

    if (Date.now() < end) {
      requestAnimationFrame(frame)
    }
  })()
}

// 3. 璀璨烟火秀：多轮从底部向上发射
function playFireworksShow() {
  const defaults = {
    startVelocity: 50,
    spread: 360,
    ticks: 80,
    zIndex: 0,
    gravity: 1,
    origin: { y: 1 },
  }
  const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min

  const interval = setInterval(() => {
    const particleCount = randomInRange(40, 80)
    confetti({
      ...defaults,
      particleCount,
      origin: { x: randomInRange(0.15, 0.35), y: 1 },
      colors: ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3'],
    })
    confetti({
      ...defaults,
      particleCount,
      origin: { x: randomInRange(0.65, 0.85), y: 1 },
      colors: ['#54a0ff', '#5f27cd', '#00d2d3', '#ff9f43'],
    })
  }, 500)

  setTimeout(() => clearInterval(interval), 3000)
}

// 4. 飘点小雪花：白色纸屑从顶部缓慢飘落
function playSnow() {
  const duration = 2500
  const end = Date.now() + duration

  ;(function frame() {
    confetti({
      particleCount: 4,
      startVelocity: 2,
      ticks: 400,
      origin: { x: Math.random(), y: 0 },
      colors: ['#ffffff', '#dfe6e9', '#b2bec3'],
      shapes: ['circle'],
      gravity: 0.4,
      scalar: 0.8,
      drift: randomInRange(-0.5, 0.5),
    })

    if (Date.now() < end) {
      requestAnimationFrame(frame)
    }
  })()
}

// 5. 浪漫暴风雪：大量白色纸屑从顶部密集飘落
function playBlizzard() {
  const duration = 3000
  const end = Date.now() + duration

  ;(function frame() {
    confetti({
      particleCount: 10,
      startVelocity: 3,
      ticks: 500,
      origin: { x: Math.random(), y: 0 },
      colors: ['#ffffff', '#f5f6fa', '#dcdde1', '#ecf0f1'],
      shapes: ['circle', 'square'],
      gravity: 0.6,
      scalar: randomInRange(0.6, 1.4),
      drift: randomInRange(-1, 1),
    })

    if (Date.now() < end) {
      requestAnimationFrame(frame)
    }
  })()
}

function randomInRange(min: number, max: number) {
  return Math.random() * (max - min) + min
}

const codeBasic = `import confetti from 'canvas-confetti'

// 最简单的调用
confetti()

// 自定义参数
confetti({
  particleCount: 100,
  spread: 70,
  origin: { y: 0.6 }
})`

const codeAdvanced = `// 从左下角发射
confetti({ angle: 60, origin: { x: 0, y: 1 } })

// 从右下角发射
confetti({ angle: 120, origin: { x: 1, y: 1 } })

// 自定义形状与颜色
confetti({
  shapes: ['circle', 'square'],
  colors: ['#ff0000', '#00ff00', '#0000ff']
})`

const codeLoop = `const end = Date.now() + 3000

;(function frame() {
  confetti({
    particleCount: 5,
    origin: { x: Math.random(), y: 0 },
    colors: ['#ffffff'],
    shapes: ['circle'],
    gravity: 0.5,
    drift: 0.5,
  })
  if (Date.now() < end) requestAnimationFrame(frame)
})()`

const confettiOptions = [
  { param: 'particleCount', type: 'number', desc: '发射的纸屑粒子数量', default: '50' },
  { param: 'angle', type: 'number', desc: '发射角度（0 = 右, 90 = 上, 180 = 左）', default: '90' },
  { param: 'spread', type: 'number', desc: '粒子扩散角度范围', default: '45' },
  { param: 'startVelocity', type: 'number', desc: '粒子初始速度', default: '45' },
  {
    param: 'origin',
    type: 'object',
    desc: '发射原点位置 { x, y }，范围 0~1',
    default: '{ x: 0.5, y: 0.5 }',
  },
  {
    param: 'colors',
    type: 'string[]',
    desc: '粒子颜色数组，如 ["#ff0000", "#00ff00"]',
    default: '默认调色板',
  },
  {
    param: 'shapes',
    type: 'string[]',
    desc: '粒子形状，可选 square / circle',
    default: '["square", "circle"]',
  },
  { param: 'gravity', type: 'number', desc: '重力系数，越大下落越快', default: '1' },
  { param: 'scalar', type: 'number', desc: '粒子大小缩放比例', default: '1' },
  { param: 'drift', type: 'number', desc: '水平漂移系数，正数向右，负数向左', default: '0' },
  { param: 'ticks', type: 'number', desc: '粒子存活帧数', default: '200' },
  { param: 'zIndex', type: 'number', desc: 'Canvas 层级', default: '100' },
]
</script>

<style scoped lang="scss">
.page-container {
  padding: 20px;
}

.button-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 20px;

  .el-button {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 12px 20px;
    font-size: 14px;

    .el-icon {
      font-size: 20px;
    }
  }
}

.desc-card {
  margin-bottom: 20px;

  :deep(.el-card__header) {
    font-weight: 500;
    color: var(--text-h);
  }
}

.usage-section {
  margin-bottom: 24px;

  &:last-child {
    margin-bottom: 0;
  }

  h4 {
    margin: 0 0 10px;
    font-size: 15px;
    font-weight: 500;
    color: var(--text-h);
  }
}

.code-block {
  font-family: 'Courier New', monospace;
  font-size: 13px;
  padding: 6px 12px;
}

.code-pre {
  margin: 0;
  padding: 14px 16px;
  background: var(--code-bg, #f5f7fa);
  border: 1px solid var(--border);
  border-radius: 6px;
  font-family: 'Courier New', monospace;
  font-size: 13px;
  line-height: 1.7;
  color: var(--text);
  white-space: pre-wrap;
  word-break: break-all;
}
</style>
