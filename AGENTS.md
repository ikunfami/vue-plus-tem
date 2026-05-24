# vuePlusTemplate — AI 助手开发指南

> 本文档面向 AI 编程助手，用于快速理解本项目结构、技术栈与开发约定。修改项目架构或关键配置时，请同步更新本文件。

---

## 1. 项目概览

| 项 | 说明 |
|---|---|
| 名称 | vuePlusTemplate |
| 技术栈 | Vue 3 + TypeScript + Vite |
| Vue 版本 | 3.5.34（`<script setup>` 单文件组件） |
| 构建工具 | Vite 5.4.0 |
| TS 版本 | ~6.0.2 |
| 包管理器 | npm（存在 `package-lock.json`） |

### 核心依赖
- **vue-router** `^4.6.4` — 前端路由
- **pinia** `^3.0.4` + **pinia-plugin-persistedstate** `^4.7.1` — 状态管理（持久化）
- **axios** `^1.16.1` — HTTP 请求
- **dayjs** `^1.11.20` — 日期处理
- **sass** `^1.99.0` — CSS 预处理器
- **element-plus** — UI 组件库（按需自动导入）
- **@element-plus/icons-vue** — Element Plus 图标库（自动导入）

### 开发工具链
- **ESLint** 10 + **typescript-eslint** 8 + **eslint-plugin-vue** 10 + **eslint-plugin-prettier**
- **Prettier** 3.8.3
- **vue-tsc** — 生产构建前做类型检查
- **unplugin-auto-import** — 自动导入 Vue / Vue Router / Pinia / Element Plus API
- **unplugin-vue-components** — 组件自动按需注册（含 Element Plus 组件与图标）

---

## 2. 目录结构

```
vuePlusTemplate/
├── index.html                 # HTML 入口
├── vite.config.ts             # Vite 配置（含代理、SCSS 全局变量、自动导入）
├── tsconfig.app.json          # TS 应用配置（路径别名 @/*）
├── eslint.config.js           # ESLint flat config
├── package.json
├── src/
│   ├── main.ts                # 应用入口：createApp → use(pinia) → use(router) → mount
│   ├── App.vue                # 根组件（动态布局 + Element Plus 语言包配置）
│   ├── auto-imports.d.ts      # 自动导入类型声明（由 unplugin-auto-import 生成）
│   ├── components.d.ts        # 组件自动注册类型声明（由 unplugin-vue-components 生成）
│   ├── style.scss             # 全局基础样式（CSS 变量：--bg / --panel-bg / --accent 等）
│   ├── styles/
│   │   └── variables.scss     # SCSS 全局变量（已在 vite.config.ts 中自动注入）
│   ├── config/
│   │   └── index.ts           # 全局配置（系统名称、主题、布局、API、路由白名单等）
│   ├── router/
│   │   ├── index.ts           # Vue Router 实例（createWebHistory）
│   │   ├── routes.ts          # 静态路由（登录/注册/404/白名单）
│   │   └── guard.ts           # 路由守卫 + 动态路由加载
│   ├── store/
│   │   ├── index.ts           # Pinia 统一出口：导出 pinia 实例 + 所有 store
│   │   ├── pinia.ts           # pinia 实例创建（含 persistedstate 插件）
│   │   ├── app.ts             # 应用状态（主题/布局/语言/侧边栏/配置持久化）
│   │   ├── counter.ts         # 计数器示例 store
│   │   ├── test.ts            # 测试 store
│   │   ├── user.ts            # 用户状态（token/信息/权限/登出）
│   │   ├── menu.ts            # 菜单状态（动态路由菜单数据）
│   │   ├── tagView.ts         # 标签栏状态（缓存视图 / 访问记录）
│   │   └── customIcon.ts      # 自定义图标状态（增删改 / localStorage 持久化）
│   ├── layout/                # 布局组件
│   │   ├── index.vue          # 动态布局入口（根据 app.layoutType 切换）
│   │   ├── TopBottom.vue      # 顶部菜单 + 内容区
│   │   ├── LeftTopBottom.vue  # 左侧菜单 + 顶部导航 + 内容区
│   │   └── TopLeftRight.vue   # 顶部一级菜单 + 左侧二级菜单 + 内容区
│   ├── views/                 # 页面级组件（按页面文件夹组织）
│   │   ├── Home/index.vue
│   │   ├── Login/index.vue
│   │   ├── Register/index.vue
│   │   ├── Gateway/index.vue
│   │   ├── 404/index.vue
│   │   ├── Dashboard/         # 仪表盘（分析页/工作台）
│   │   ├── System/            # 系统管理（用户/角色/菜单/部门/日志/配置/上传）
│   │   ├── Product/           # 商品管理（列表/分类/品牌）
│   │   ├── Order/             # 订单管理（列表/退款）
│   │   ├── Statistics/        # 数据统计（销售/用户）
│   │   └── ComponentTest/     # 组件测试
│   ├── components/            # 公共业务组件（放在此处会被 unplugin-vue-components 自动注册）
│   │   └── system/
│   │       ├── BaseMenu/      # 菜单组件（垂直/水平）
│   │       ├── MenuItem/      # 菜单项递归渲染
│   │       ├── TopNavBar/     # 顶部导航栏（面包屑/全屏/消息/语言/主题/用户）
│   │       └── IconSelect/    # 图标选择器
│   ├── api/                   # API 接口
│   │   ├── user/              # 用户相关（登录/登出/信息/刷新Token/改密）
│   │   ├── menu/              # 菜单数据（按角色返回模拟动态路由）
│   │   ├── permission/        # 权限管理
│   │   ├── role/              # 角色管理
│   │   └── uploadKey/         # 上传Key管理/上传需求配置
│   └── utils/
│       ├── request.ts         # Axios 封装实例（拦截器/baseURL）
│       ├── http.ts            # HTTP 便捷方法（get/post/put/del）
│       ├── theme.ts           # 主题管理（light/dark/auto + 背景色应用）
│       ├── color.ts           # 主题色动态应用（Element Plus 变量）
│       ├── device.ts          # 设备信息解析（UA 解析 / Client Hints / IP 定位）
│       ├── dayjs.ts           # Dayjs 配置/入口
│       ├── loading.ts         # 页面加载动画
│       ├── progress.ts        # NProgress 进度条
│       ├── message.ts         # 消息提示封装
│       ├── storage.ts         # localStorage 封装
│       └── httpCode.ts        # HTTP 状态码处理
└── public/                    # 静态资源（直接复制到 dist）
```

---

## 3. 开发约定

### 3.1 代码风格（ESLint / Prettier）
- 使用 **单引号**、无分号（Prettier 自动处理）。
- Vue 组件名：**多词组件名规则已关闭**（`vue/multi-word-component-names: off`），允许 `Home`、`Login` 等单词名。
- TypeScript：允许使用 `any`（`@typescript-eslint/no-explicit-any: off`），但鼓励写明类型。
- **未使用的变量/参数会报错**：`noUnusedLocals: true`、`noUnusedParameters: true`。

### 3.2 Vue 单文件组件（SFC）
- 统一使用 `<script setup lang="ts">` + `<template>` + `<style scoped lang="scss">`。
- 模板中不需要手动导入 `ref`、`computed`、`useRouter`、`useRoute`、`useStore` 等，它们由 **unplugin-auto-import** 自动提供。
- 组件放在 `src/components/` 下会被 **unplugin-vue-components** 自动注册，页面中可直接以 `<MyComponent />` 使用，无需 `import`。

### 3.3 路径别名
- `@/` 指向 `src/`。
- 示例：`import Layout from '@/layout/index.vue'`。

### 3.4 状态管理（Pinia）
- 所有 Store 在 `src/store/` 下定义，按功能拆分为独立文件。
- `src/store/index.ts` 是统一出口，导出 pinia 实例以及所有 store 的 `useXxxStore` 函数。
- 部分 store 可能启用了 `pinia-plugin-persistedstate`，状态会自动持久化到 `localStorage`。

### 3.5 HTTP 请求
- 统一使用 `src/utils/request.ts` 封装的实例。
- API 层已按模块拆分：`user/`、`menu/`、`permission/`、`role/`，统一从 `src/api/index.ts` 导出。
- **Mock 数据**：项目集成了 `vite-plugin-mock`，本地开发时可通过环境变量 `VITE_USE_MOCK=true` 启用 `/mock` 目录下的模拟接口，无需后端即可联调。
- 已配置：
  - `baseURL` 读取环境变量 `import.meta.env.VITE_API_BASE_URL`
  - 请求拦截器自动注入 `Bearer token`（从 `localStorage` 取 `token`）
  - 响应拦截器直接返回 `response.data`，错误统一 `console.error`
- 便捷方法：`get<T>`、`post<T>`、`put<T>`、`del<T>`，泛型默认为 `unknown`。

### 3.6 样式
- 组件级样式默认使用 `scoped`。
- 全局 SCSS 变量定义在 `src/styles/variables.scss`，已在 `vite.config.ts` 中通过 `additionalData` 自动注入到所有 `<style lang="scss">` 中，无需手动 `@import`。
- **CSS 变量体系**（定义在 `src/style.scss`）：
  - `--bg` — 内容区背景色（亮色默认 `#F3F6FB`，暗色 `#16171d`）
  - `--panel-bg` — 面板背景色（侧边栏/顶部导航，亮色 `#fff`，暗色 `#16171d`）
  - `--accent` — 主题强调色
  - `--text` / `--text-h` / `--border` / `--shadow` — 文字/标题/边框/阴影
- **背景色初始化**：`main.ts` 调用 `initTheme()` 时会根据当前模式应用 `config.app.defaultBackgroundColor`；暗色模式下会自动移除 `--bg` 内联样式，让 `:root.dark` 的暗色变量生效。

---

## 4. 关键配置说明

### 4.1 Vite（`vite.config.ts`）
- **端口**：开发服务器运行在 `3000`，启动时自动打开浏览器。
- **代理**：`/api` 被代理到 `http://localhost:8080`，changeOrigin 为 true。
  - 如需修改后端地址，编辑 `vite.config.ts` 中的 `server.proxy`。
- **自动导入**：
  - `vue`、`vue-router`、`pinia` 的 API 自动导入。
  - **Element Plus 组件与 API（如 `ElMessage`、`ElMessageBox`）自动按需导入。**
  - **Element Plus 图标自动按需导入。**
  - 类型声明文件：`src/auto-imports.d.ts`。
  - ESLint 全局变量文件：`.eslintrc-auto-import.json`（由插件自动生成）。
- **组件自动注册**：
  - 本地组件 + Element Plus 组件 + Element Plus 图标均自动注册。
  - 类型声明文件：`src/components.d.ts`。

### 4.2 主题与布局系统
- **三种布局**：`left-top-bottom`（默认）/ `top-bottom` / `top-left-right`，在 `app.layoutType` 中切换。
- **三种主题模式**：`light` / `dark` / `auto`，切换时有圆形扩散过渡动画（View Transition API）。
- **动态主题色**：通过 `applyPrimaryColor()` 修改 `--el-color-primary*` 和 `--accent` 系列变量。
- **动态背景色**：亮色模式内容区背景由 `appStore.defaultBackgroundColor` 控制（默认 `#F3F6FB`），通过 `applyBackgroundColor()` 应用到 `--bg` 变量；暗色模式下自动移除 `--bg` 内联样式，让 `:root.dark` 的暗色变量生效。面板（侧边栏/顶部）始终使用 `--panel-bg`（亮色 `#fff`）。
- **全局搜索**：`app.showGlobalSearch` 控制是否显示，`app.globalSearchStyle` 控制样式（`icon` 图标按钮 / `input` 输入框），支持 `Ctrl+K` 快捷键唤起。配置同步在系统设置抽屉、系统配置页面和个人设置个性化板块。
- **登录指引**：`app.enableGuide` 控制是否启用新用户登录指引，默认 `true`。关闭后登录不再唤起指引流程。
- **设备信息管理**：`/device-info` 固定路由，展示当前在线设备、其他设备及登录历史。当前设备信息通过 `navigator.userAgent` / `navigator.userAgentData`（Client Hints）实时解析，IP 和位置通过 `ipapi.co` 获取。

### 4.3 TypeScript（`tsconfig.app.json`）
- 继承 `@vue/tsconfig/tsconfig.dom.json`。
- `paths`: `{ "@/*": ["./src/*"] }`。
- `noUnusedLocals` 与 `noUnusedParameters` 开启，意味着构建/类型检查时未使用的变量会导致报错。

### 4.4 环境变量
- 项目使用 `import.meta.env`。
- 如需自定义环境变量，新建 `.env` / `.env.local` / `.env.production` 等文件，变量必须以 `VITE_` 开头才能在客户端代码中访问。
- 当前 `request.ts` 使用：`import.meta.env.VITE_API_BASE_URL`。

### 4.5 路由与菜单
- **静态路由**：登录、注册、404、首页等固定路由在 `src/router/routes.ts` 中定义。
- **动态路由**：登录后由路由守卫根据用户角色调用 `getMenuList()` 获取菜单数据，动态生成路由并添加到 router。
- **菜单数据**：`src/api/menu/index.ts` 中按角色（admin / user / test）返回模拟数据，实际项目可替换为真实 API。

---

## 5. 常用命令

```bash
# 安装依赖
npm install

# 启动开发服务器（localhost:3000，自动打开浏览器）
npm run dev

# 类型检查 + 生产构建
npm run build

# 预览生产构建
npm run preview

# ESLint 检查并自动修复
npm run lint

# Prettier 格式化（src 目录下 vue/ts/tsx/js/json/css/scss/md）
npm run format
```

---

## 6. AI 助手注意事项

1. **不要手动 import `ref`、`computed`、`watch`、`useRoute`、`useRouter`、`useXxxStore` 等** —— 它们已经通过 `unplugin-auto-import` 全局可用；额外 import 虽不会报错，但属于多余代码。
2. **组件注册** —— 如果新建公共组件放在 `src/components/` 下，不需要在页面里 `import`；如果放在其他目录，需要手动导入。
3. **SCSS 变量** —— 在 `<style lang="scss">` 中可直接使用 `variables.scss` 中定义的变量，无需再 `@use '@/styles/variables.scss' as *;`（Vite 已自动注入）。
4. **请求封装** —— 新增接口调用时，优先使用 `src/utils/request.ts` 的 `get/post/put/del`，不要直接 `import axios from 'axios'`。
5. **布局切换** —— `src/layout/` 下有三种布局模板，通过 `app.layoutType` 在 `src/layout/index.vue` 中动态切换；系统设置抽屉中可直接切换体验。
6. **背景色与面板色分离** —— 内容区用 `--bg`，侧边栏/顶部用 `--panel-bg`。修改 `appStore.defaultBackgroundColor` 只会影响内容区，面板保持白色（亮色模式）。暗色模式下背景色由 CSS 变量 `:root.dark` 统一接管。
7. **路由历史模式** —— 使用 `createWebHistory`，部署到非根路径时需要配置 `BASE_URL`。
8. **Element Plus 组件使用** —— Element Plus 组件（如 `<el-button>`、`<el-card>` 等）和反馈类 API（如 `ElMessage.success()`、`ElMessageBox.confirm()`）均已通过 `unplugin-vue-components` / `unplugin-auto-import` 自动按需导入，**无需手动 `import` 组件或样式**。图标（如 `Plus`、`Search`）如直接在模板或 `<script setup>` 中使用，同样会自动导入；若需在 JS 中显式引用（如 `:icon="Plus"`），则需手动 `import { Plus } from '@element-plus/icons-vue'`。
9. **自定义图标共享** —— 自定义图标通过 `useCustomIconStore` 统一管理，数据持久化到 `localStorage`（key：`vue_plus_custom_icons`）。`IconSelect` 组件与图标管理页面共享同一状态，增删改后自动同步刷新。
10. **全局搜索配置** —— `showGlobalSearch` / `globalSearchStyle` 等配置项在 `config/index.ts` 定义，由 `app.ts` store 管理，同步作用于顶部导航栏、系统设置抽屉、系统配置页面和个人设置个性化板块。
11. **登录页测试账号** —— 登录页右侧悬浮按钮可唤起测试账号 Dialog，点击卡片自动填充用户名密码并提示切换成功。
12. **TagView 首页置顶** —— 多标签页中首页始终排在第一位；若标签栏中无首页，路由切换后会自动添加。
13. **登录指引开关** —— `config.app.enableGuide` 控制是否启用新用户登录指引，`app.ts` store 同步管理 `enableGuide` / `setEnableGuide`。关闭后登录不再唤起指引，切换账号也不会重新触发。
14. **设备信息解析** —— `src/utils/device.ts` 提供 `parseDeviceInfo()` 从 `navigator.userAgent` 和 `navigator.userAgentData`（Client Hints API）解析真实设备名称、品牌、型号、浏览器、操作系统。注意：`userAgentData.brands` 返回的是**浏览器品牌**，不是设备品牌，设备型号应使用 `getHighEntropyValues(['model'])`。PC 端（Windows/Linux）通常无法获取品牌和型号，会返回空字符串。IP 和地理位置通过 `fetchIpLocation()` 调用 `ipapi.co` 获取。

---

> 最后更新：2026-05-24（新增上传管理页面（支持 uploadUrl 上传地址 / 上传Key配置接口）；新增上传测试页面 / 接口文档-上传Key模块；新增 `showWatermark` 水印开关；新增设备信息管理页面 / `device.ts` UA 解析工具 / `enableGuide` 登录指引开关配置 / 登录页测试账号悬浮按钮 / TagView 首页置顶 / Mock 数据服务；完善系统管理页面（用户/角色/权限/菜单/上传）；API 层重构简化）
