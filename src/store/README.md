# Pinia 状态管理

本项目使用 **Pinia** + **pinia-plugin-persistedstate** 进行状态管理，所有状态按功能拆分为独立 Store 文件。

## 📁 目录结构

```
src/store/
├── index.ts          # 统一出口：导出 pinia 实例 + 所有 useXxxStore
├── pinia.ts          # Pinia 实例创建（含 persistedstate 持久化插件）
├── app.ts            # 应用全局状态（主题/布局/语言/界面元素开关）
├── user.ts           # 用户状态（token/信息/权限/登出）
├── menu.ts           # 菜单状态（动态路由菜单数据）
├── tagView.ts        # 标签栏状态（缓存视图 / 访问记录）
├── customIcon.ts     # 自定义图标状态（增删改 / localStorage 持久化）
├── quickNav.ts       # 快捷导航状态
├── counter.ts        # 计数器示例 Store
└── test.ts           # 测试 Store
```

## 🏪 Store 说明

### `useAppStore` — 应用全局状态

管理系统的所有可配置项，数据持久化到 `localStorage`。

| 状态 | 类型 | 说明 |
|---|---|---|
| `systemName` | string | 系统名称 |
| `themeMode` | `'light' \| 'dark' \| 'auto'` | 主题模式 |
| `themeColor` | string | 主题色（HEX） |
| `defaultBackgroundColor` | string | 亮色模式内容区背景色 |
| `layoutType` | `'left-top-bottom' \| 'top-bottom' \| 'top-left-right'` | 布局类型 |
| `sidebarCollapsed` | boolean | 侧边栏是否折叠 |
| `locale` | `'zh-CN' \| 'zh-TW' \| 'en-US'` | 当前语言 |
| `showLanguageSwitch` | boolean | 是否显示语言切换 |
| `showThemeModeSwitch` | boolean | 是否显示主题模式切换 |
| `showFullscreenSwitch` | boolean | 是否显示全屏切换 |
| `showBreadcrumbSwitch` | boolean | 是否显示面包屑 |
| `showTagView` | boolean | 是否显示多标签栏 |
| `tagViewStyle` | `'default' \| 'chrome'` | 标签栏风格 |
| `showSidebarCollapseButton` | boolean | 是否显示侧边栏折叠按钮 |
| `showGlobalSearch` | boolean | 是否显示全局搜索 |
| `globalSearchStyle` | `'icon' \| 'input'` | 全局搜索样式 |
| `showRefreshButton` | boolean | 是否显示刷新按钮 |
| `showQuickNav` | boolean | 是否显示快捷导航 |
| `enableGuide` | boolean | 是否启用登录指引 |
| `hasShownGuide` | boolean | 是否已完成首次登录指引 |
| `lastGuideUserId` | string | 上次完成指引的用户 ID |
| `isNewLogin` | boolean | 本次是否为新登录（会话级，不持久化） |
| `version` | string | 系统版本 |
| `features` | object | 功能开关（进度条/路由守卫/自动刷新Token/错误上报/调试） |
| `message` | object | 消息提示配置（最大数量/显示时长） |
| `pagination` | object | 分页配置（默认页数/可选页数） |
| `upload` | object | 文件上传配置（最大大小/允许类型） |

**常用方法**：`setThemeMode` / `setThemeColor` / `setLayoutType` / `toggleSidebar` / `resetConfig`

> `resetConfig()` 可将所有配置恢复到 `config/index.ts` 中的系统默认值。

---

### `useUserStore` — 用户状态

| 状态 | 类型 | 说明 |
|---|---|---|
| `token` | string | 登录 Token |
| `userInfo` | object | 用户信息（id/username/nickname/avatar/email/phone/roles/permissions） |
| `isLoggedIn` | computed | 是否已登录（基于 token） |

**方法**：
- `setToken(token)` — 设置并持久化 token
- `setUserInfo(info)` — 更新用户信息
- `logout()` — 退出登录（清除 token、用户信息、标签页、重置动态路由、跳转登录页）
- `hasRole(role)` — 检查是否拥有某角色
- `hasPermission(permission)` — 检查是否拥有某权限

---

### `useMenuStore` — 菜单状态

| 状态 | 类型 | 说明 |
|---|---|---|
| `menuList` | MenuItem[] | 后端返回的原始菜单数据 |

**方法**：
- `setMenuList(list)` — 设置菜单数据
- `clearMenuList()` — 清空菜单数据

---

### `useTagViewStore` — 标签栏状态

| 状态 | 类型 | 说明 |
|---|---|---|
| `visitedViews` | RouteLocationNormalized[] | 已访问的路由标签列表 |
| `cachedViews` | string[] | 需要 keep-alive 缓存的视图名称 |

**方法**：
- `addView(view)` — 添加标签
- `updateVisitedView(view)` — 更新已访问标签
- `delView(view)` — 删除指定标签
- `delOthersViews(view)` — 关闭其他标签
- `delAllViews()` — 关闭所有标签

---

### `useCustomIconStore` — 自定义图标状态

| 状态 | 类型 | 说明 |
|---|---|---|
| `icons` | CustomIcon[] | 自定义图标列表 |

数据持久化到 `localStorage`（key: `vue_plus_custom_icons`）。

**方法**：`addIcon` / `updateIcon` / `removeIcon`

---

### `useQuickNavStore` — 快捷导航状态

| 状态 | 类型 | 说明 |
|---|---|---|
| `navs` | QuickNavItem[] | 快捷导航项列表 |

**方法**：`addNav` / `removeNav` / `updateNav`

---

### `useCounterStore` / `useTestStore` — 示例 Store

用于演示 Pinia 基础用法，可根据需要删除。

## 💡 使用示例

```typescript
// 在组件中直接使用（已由 unplugin-auto-import 全局可用）
const appStore = useAppStore()
const userStore = useUserStore()

// 读取状态
console.log(appStore.themeMode)
console.log(userStore.isLoggedIn)

// 修改状态
appStore.setThemeMode('dark')
userStore.setToken('xxx')

// 监听变化
watch(() => appStore.themeColor, (color) => {
  console.log('主题色变化:', color)
})
```

## 🔌 持久化配置

部分 Store 开启了 `persist: true`，状态会自动同步到 `localStorage`：

- ✅ `app.ts` — 用户个性化配置
- ✅ `user.ts` — token、用户信息
- ✅ `customIcon.ts` — 自定义图标
- ❌ `menu.ts` — 菜单数据（登录后重新获取）
- ❌ `tagView.ts` — 标签页（每次会话重新构建）

可在 `pinia.ts` 中修改持久化插件的全局配置。
