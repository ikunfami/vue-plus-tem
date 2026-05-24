# 自定义指令

存放 Vue 全局自定义指令，每个指令模块自包含并通过 `install(app)` 注册。

---

## 目录结构

```
directives/
├── index.ts          # 统一导出各模块的 install 函数
├── permission.ts     # 权限/角色控制指令
├── track.ts          # 埋点追踪指令
├── watermark.ts      # 水印指令
└── README.md         # 本文档
```

---

## 注册方式

各指令在 `main.ts` 中通过 `app.use()` 注册：

```ts
import { installPermission, installTrack, installWatermark } from './directives'

app.use(installPermission)
app.use(installTrack)
app.use(installWatermark)
```

---

## v-permission / v-role — 权限控制

根据当前用户的权限码或角色码控制元素的显示/隐藏。

### 使用

```vue
<!-- 有权限才显示 -->
<el-button v-permission="'user:create'">新增用户</el-button>

<!-- 有角色才显示 -->
<el-button v-role="'admin'">管理员操作</el-button>
```

### 特性

- 响应式：用户权限/角色变化时自动重新判断
- 无权限时通过 `display: none` 隐藏元素

---

## v-track — 事件埋点

绑定到元素上，自动监听点击（或自定义事件），记录用户行为埋点。

### 基础用法

```vue
<!-- 字符串简写：事件标识 -->
<button v-track="'submit_order'">提交订单</button>

<!-- 对象形式：带名称和附加数据 -->
<el-button v-track="{ event: 'login', name: '微信登录', data: { type: 'wechat' } }">
  微信登录
</el-button>
```

### 自定义触发事件

默认监听 `click`，可通过 `arg` 指定其他事件：

```vue
<!-- mouseenter 时触发 -->
<div v-track:mouseenter="'hover_banner'">Banner</div>
```

### 修饰符

```vue
<!-- .once：只触发一次 -->
<el-button v-track.once="'download'">下载报告</el-button>

<!-- .stop：阻止事件冒泡 -->
<el-button v-track.stop="'click_btn'">点击</el-button>
```

### 数据说明

埋点会记录以下字段：

| 字段 | 说明 |
|------|------|
| `event` | 事件标识 |
| `name` | 事件名称/描述 |
| `target` | 元素标签名（如 `button`） |
| `path` | 当前页面路径 |
| `fullPath` | 当前完整 URL |
| `data` | 附加数据（JSON 字符串） |
| `clickTime` | 点击时间戳 |

---

## v-watermark — 水印

为元素添加文字或图片水印背景。

### 文字水印

```vue
<div v-watermark="{ text: '机密', color: '#ccc', rotate: 30 }">
  内容区域
</div>
```

### 图片水印

```vue
<div v-watermark="{ image: '/logo.png', imageWidth: 100, imageHeight: 50 }">
  内容区域
</div>
```

### 配置项

| 参数 | 类型 | 说明 |
|------|------|------|
| `text` | `string \| string[]` | 文字内容 |
| `image` | `string` | 图片 URL |
| `fontSize` | `number` | 字体大小 |
| `fontFamily` | `string` | 字体 |
| `color` | `string` | 文字颜色 |
| `rotate` | `number` | 旋转角度（度） |
| `gapX` | `number` | 水平间距 |
| `gapY` | `number` | 垂直间距 |
| `opacity` | `number` | 透明度 |
| `width` | `number` | 水印画布宽度 |
| `height` | `number` | 水印画布高度 |
| `imageWidth` | `number` | 图片宽度 |
| `imageHeight` | `number` | 图片高度 |

---

## 新增指令

1. 在 `directives/` 下新建 `xxx.ts`
2. 实现指令逻辑
3. 导出 `install(app: App)` 函数并在内部调用 `app.directive('xxx', directive)`
4. 在 `directives/index.ts` 中导出 `installXxx`
5. 在 `main.ts` 中 `app.use(installXxx)` 注册
