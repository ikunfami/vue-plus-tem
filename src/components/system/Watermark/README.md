# Watermark 水印组件

基于 Canvas 绘制的水印组件，支持文字水印（单行/多行）和图片水印。水印以绝对定位覆盖层的形式叠加在 slot 内容之上，不受 slot 背景色影响。

核心绘制逻辑抽离在 `@/utils/watermark` 中，与 `v-watermark` 指令共用。

---

## 目录

- [基础用法](#基础用法)
- [Props](#props)
- [Slot](#slot)
- [与指令的区别](#与指令的区别)

---

## 基础用法

### 文字水印

```vue
<Watermark text="Art Design Pro" :gap-x="300" :gap-y="180" :font-size="16">
  <div>页面内容</div>
</Watermark>
```

### 多行文字水印

```vue
<Watermark
  :text="['Art Design Pro', '专注用户体验，视觉设计']"
  :gap-x="400"
  :gap-y="180"
  :font-size="16"
>
  <div>页面内容</div>
</Watermark>
```

### 图片水印

```vue
<Watermark
  image="/logo.png"
  :image-width="120"
  :image-height="32"
  :gap-x="240"
  :gap-y="120"
  :rotate="-15"
  :opacity="0.3"
>
  <div>页面内容</div>
</Watermark>
```

---

## Props

| 参数 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `text` | `string \| string[]` | `''` | 水印文字，支持单行字符串或字符串数组 |
| `image` | `string` | `''` | 图片水印 URL，优先级高于 `text` |
| `fontSize` | `number` | `14` | 字体大小 |
| `fontFamily` | `string` | `'sans-serif'` | 字体族 |
| `color` | `string` | `'rgba(0,0,0,0.12)'` | 文字颜色 |
| `rotate` | `number` | `-30` | 旋转角度（度），负数逆时针 |
| `gapX` | `number` | `120` | 水平间距 |
| `gapY` | `number` | `60` | 垂直间距 |
| `opacity` | `number` | `1` | 透明度 0~1 |
| `width` | `number` | `0` | 水印单元宽度（未设置则自动计算） |
| `height` | `number` | `0` | 水印单元高度（未设置则自动计算） |
| `imageWidth` | `number` | `80` | 图片水印宽度 |
| `imageHeight` | `number` | `80` | 图片水印高度 |
| `zIndex` | `number` | `1` | 水印覆盖层 z-index |

---

## Slot

默认插槽，用于放置需要覆盖水印的内容。水印层会以 `position: absolute; inset: 0; pointer-events: none` 的形式叠加在内容之上，不影响内容的交互和滚动。

---

## 与指令的区别

| 特性 | Watermark 组件 | `v-watermark` 指令 |
|---|---|---|
| 使用方式 | 包裹内容（slot） | 直接绑定到元素 |
| 水印位置 | 绝对定位覆盖层 | 元素背景图 |
| 内容背景色遮挡 | 不影响（覆盖层在上） | 可能被背景色覆盖 |
| 适用场景 | 需要确保水印始终可见 | 简单快速添加水印 |
