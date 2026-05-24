/**
 * 主题色动态应用工具
 * 通过修改 CSS 变量实现 Element Plus 主题色切换
 */

/**
 * 应用 Element Plus 主题色
 * 动态更新 CSS 变量，包括主色和衍生色（light-3 ~ light-9、dark-2）
 * @param color - 主题色 HEX 值，如 '#aa3bff'
 */
export function applyPrimaryColor(color: string) {
  const el = document.documentElement

  /**
   * 混合两个 HEX 颜色
   * @param base - 基础颜色
   * @param mixColor - 要混合的颜色
   * @param weight - 基础颜色权重（0-100）
   * @returns 混合后的 HEX 颜色
   */
  const mix = (base: string, mixColor: string, weight: number) => {
    /**
     * 将 HEX 转换为 RGB 数组
     * @param h - 6 位 HEX 颜色字符串
     * @returns [r, g, b] 数组
     */
    const hex2rgb = (h: string) => {
      const r = parseInt(h.slice(1, 3), 16)
      const g = parseInt(h.slice(3, 5), 16)
      const b = parseInt(h.slice(5, 7), 16)
      return [r, g, b]
    }
    const [r1, g1, b1] = hex2rgb(base)
    const [r2, g2, b2] = hex2rgb(mixColor)
    const ratio = weight / 100
    const r = Math.round(r1 * ratio + r2 * (1 - ratio))
    const g = Math.round(g1 * ratio + g2 * (1 - ratio))
    const b = Math.round(b1 * ratio + b2 * (1 - ratio))
    return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`
  }

  // Element Plus 主题色变量
  el.style.setProperty('--el-color-primary', color)
  el.style.setProperty('--el-color-primary-light-3', mix(color, '#ffffff', 70))
  el.style.setProperty('--el-color-primary-light-5', mix(color, '#ffffff', 50))
  el.style.setProperty('--el-color-primary-light-7', mix(color, '#ffffff', 30))
  el.style.setProperty('--el-color-primary-light-8', mix(color, '#ffffff', 20))
  el.style.setProperty('--el-color-primary-light-9', mix(color, '#ffffff', 10))
  el.style.setProperty('--el-color-primary-dark-2', mix(color, '#000000', 80))

  // 系统 accent 变量（使用 color-mix 让衍生色自动跟随）
  el.style.setProperty('--accent', color)
}
