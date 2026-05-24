# VuePlusTem

一个基于 Vue 3 + TypeScript + Vite 的中后台管理系统模板，集成 Element Plus、动态路由、多布局切换、国际化、主题系统等完整功能。

## 预览

![light-mode](https://via.placeholder.com/800x450/F3F6FB/333?text=Light+Mode)
![dark-mode](https://via.placeholder.com/800x450/16171d/fff?text=Dark+Mode)

## 技术栈

- **Vue 3.5** + `<script setup>` 组合式 API
- **TypeScript** ~6.0
- **Vite 5.4** 构建工具
- **Vue Router 4** 前端路由（history 模式 + 动态路由）
- **Pinia 3** 状态管理（持久化插件）
- **Element Plus 2.14** UI 组件库（按需自动导入）
- **Vue I18n 9** 国际化（简体中文 / 繁體中文 / English）
- **Axios** HTTP 请求封装
- **Sass** CSS 预处理器
- **ESLint 10** + **Prettier 3** 代码规范

## 功能特性

### 布局系统
- 支持三种布局模式自由切换：
  - `left-top-bottom` — 左侧菜单 + 顶部导航 + 内容区
  - `top-bottom` — 顶部水平菜单 + 内容区
  - `top-left-right` — 顶部一级菜单 + 左侧二级菜单 + 内容区
- 侧边栏可折叠
- 面包屑导航

### 主题系统
- 三种主题模式：亮色 / 暗夜 / 自动（跟随系统）
- 平滑的圆形扩散切换动画
- 自定义主题色（支持任意 HEX 颜色）
- 自定义背景色（亮色模式内容区背景，默认 `#F3F6FB`）
- 侧边栏与顶部导航面板背景独立控制

### 用户系统
- 登录 / 注册页面
- 登录页右侧悬浮测试账号按钮，点击一键切换 admin / user / test 账号
- 基于角色的动态菜单（admin / user / test 三种角色）
- Token 持久化
- 路由守卫（白名单、登录校验、动态路由加载）
- 退出登录

### 个人中心与设备管理
- 个人中心页面（个人信息 / 文章 / 应用 / 项目）
- 个人设置（基本设置 / 安全设置 / 个性化 / 账号绑定 / 新消息通知）
- 登录设备管理：查看当前设备、其他在线设备、登录历史记录
- 设备信息自动识别：通过 `navigator.userAgent` 和 Client Hints API 解析真实设备品牌、型号、浏览器、操作系统
- 支持单设备退出、删除记录、批量退出所有其他设备

### Mock 数据
- 集成 `vite-plugin-mock`，本地开发无需后端即可联调
- 覆盖用户、菜单、权限、角色、上传Key等常用接口

### 多标签页
- 首页标签始终固定在第一位
- 登录后自动添加首页标签
- 支持右键关闭 / 关闭其他 / 关闭全部
- 标签栏支持默认风格和 Chrome 风格切换

### 国际化
- 支持简体中文、繁體中文、English
- 顶部导航栏一键切换
- Element Plus 组件语言同步切换

### 其他
- 全屏切换
- 消息通知（红点提示）
- 系统设置抽屉（语言、布局、主题、颜色）
- 自定义图标管理（上传 / 重命名 / 删除，数据持久化到 localStorage）
- 图标选择器组件（支持 Element Plus 图标 + 自定义图标混选）
- 页面加载动画
- 进度条（NProgress）
- 路由切换动画

## 目录结构

```
├── public/                  # 静态资源
├── src/
│   ├── api/                 # API 接口
│   │   ├── user/            # 用户相关接口
│   │   └── menu/            # 菜单/路由数据
│   ├── components/          # 公共组件（自动注册）
│   │   └── system/          # 系统级组件
│   │       ├── BaseMenu/    # 菜单组件
│   │       ├── MenuItem/    # 菜单项递归组件
│   │       ├── TopNavBar/   # 顶部导航栏
│   │       └── IconSelect/  # 图标选择器
│   ├── config/              # 全局配置
│   ├── layout/              # 布局组件
│   │   ├── components/      # 三种布局实现
│   │   └── index.vue        # 动态布局入口
│   ├── router/              # 路由配置
│   │   ├── index.ts         # 路由实例
│   │   ├── routes.ts        # 静态路由
│   │   └── guard.ts         # 路由守卫 + 动态路由
│   ├── store/               # Pinia 状态管理
│   │   ├── app.ts           # 应用状态（主题/布局/语言）
│   │   ├── user.ts          # 用户状态
│   │   ├── menu.ts          # 菜单状态
│   │   └── customIcon.ts    # 自定义图标状态（增删改 / localStorage 持久化）
│   ├── utils/               # 工具函数
│   │   ├── request.ts       # Axios 封装
│   │   ├── http.ts          # HTTP 便捷方法
│   │   ├── theme.ts         # 主题管理
│   │   ├── color.ts         # 主题色应用
│   │   ├── device.ts        # 设备信息解析（UA / Client Hints / IP 定位）
│   │   ├── loading.ts       # 页面加载动画
│   │   └── progress.ts      # 进度条
│   ├── views/               # 页面视图
│   │   ├── Home/            # 首页
│   │   ├── Login/           # 登录
│   │   ├── Register/        # 注册
│   │   ├── Gateway/         # 门户页
│   │   ├── Dashboard/       # 仪表盘
│   │   ├── System/          # 系统管理
│   │   ├── Product/         # 商品管理
│   │   ├── Order/           # 订单管理
│   │   ├── Statistics/      # 数据统计
│   │   ├── ComponentTest/   # 组件测试
│   │   ├── Profile/         # 个人中心
│   │   ├── ProfileSettings/ # 个人设置
│   │   └── DeviceInfo/      # 设备信息（登录设备管理）
│   ├── App.vue              # 根组件
│   ├── main.ts              # 应用入口
│   └── style.scss           # 全局样式
├── .env                     # 环境变量
├── .env.development         # 开发环境
├── .env.production          # 生产环境
├── vite.config.ts           # Vite 配置
├── tsconfig.app.json        # TS 配置
├── eslint.config.js         # ESLint 配置
└── package.json
```

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

默认启动在 `http://localhost:3000`，自动打开浏览器。

### 构建生产环境

```bash
npm run build
```

### 代码检查与格式化

```bash
# ESLint 检查并自动修复
npm run lint

# Prettier 格式化
npm run format
```

## 配置说明

项目配置集中管理在 `src/config/index.ts`，主要配置项：

| 配置项 | 说明 | 默认值 |
|---|---|---|
| `app.systemName` | 系统名称 | `VuePlusTem` |
| `app.defaultLayout` | 默认布局 | `left-top-bottom` |
| `app.defaultTheme` | 默认主题模式 | `light` |
| `app.defaultThemeColor` | 默认主题色 | `#aa3bff` |
| `app.defaultBackgroundColor` | 亮色模式内容区背景色 | `#F3F6FB` |
| `app.defaultLocale` | 默认语言 | `zh-CN` |
| `app.showGlobalSearch` | 是否显示全局搜索 | `true` |
| `app.globalSearchStyle` | 全局搜索样式（`icon` 图标按钮 / `input` 输入框） | `icon` |
| `app.enableGuide` | 是否启用新用户登录指引 | `true` |
| `app.showWatermark` | 是否显示全局水印 | `true` |
| `api.main.baseURL` | 主 API 地址 | 读取 `VITE_API_BASE_URL` |
| `routes.whiteList` | 免登录路由白名单 | `['/','/login','/register','/404']` |

## 开发约定

- 组件放在 `src/components/` 下会被 **unplugin-vue-components** 自动注册，无需手动 `import`
- `ref`、`computed`、`useRoute`、`useRouter` 等由 **unplugin-auto-import** 全局自动导入
- 新增接口优先使用 `src/utils/http.ts` 的 `get/post/put/del`，不要直接 `import axios`
- 组件样式默认使用 `scoped`，全局样式变量在 `src/styles/variables.scss`

## 浏览器支持

- Chrome / Edge / Firefox / Safari 最新版本
- 不支持 IE

## License

MIT
