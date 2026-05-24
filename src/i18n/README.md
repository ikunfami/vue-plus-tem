# 国际化（i18n）

本项目使用 **Vue I18n 9** 实现多语言支持，支持简体中文、繁體中文、English 三种语言。

## 📁 目录结构

```
src/i18n/
├── index.ts          # i18n 实例创建、语言切换逻辑
├── lang/             # 语言包目录
│   ├── zh-CN.ts      # 简体中文
│   ├── zh-TW.ts      # 繁體中文
│   └── en-US.ts      # English
└── README.md         # 本文档
```

## 🌍 支持的语言

| 标识 | 语言 | 文件名 |
|---|---|---|
| `zh-CN` | 简体中文 | `lang/zh-CN.ts` |
| `zh-TW` | 繁體中文 | `lang/zh-TW.ts` |
| `en-US` | English | `lang/en-US.ts` |

## 🔧 核心功能

### i18n 实例配置

在 `index.ts` 中创建 Vue I18n 实例：

- `legacy: false` — 使用组合式 API 模式
- `locale` — 默认语言，优先从 `localStorage` 读取上次设置
- `fallbackLocale: 'zh-CN'` — 缺失翻译时回退到简体中文
- `silentTranslationWarn: true` — 静默缺失翻译警告

### 语言切换

```typescript
import { setLocale } from '@/i18n'

// 切换语言（同时保存到 localStorage）
setLocale('en-US')
```

切换语言时会：
1. 更新 `i18n.global.locale`
2. 保存语言标识到 `localStorage`（key: `app-locale`）
3. 动态加载 Element Plus 对应语言包（刷新页面后生效）

### 在组件中使用

**模板中**：

```vue
<template>
  <span>{{ $t('settings.theme') }}</span>
</template>
```

**Script 中**：

```typescript
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()
console.log(t('settings.theme'))
```

## 📝 添加新翻译

在对应的语言文件中添加新的键值对：

```typescript
// src/i18n/lang/zh-CN.ts
export default {
  settings: {
    theme: '主题设置',
    language: '语言设置',
    // 新增翻译
    newKey: '新翻译内容',
  },
}
```

确保三种语言文件同步添加对应翻译。

## 🔗 与 Element Plus 语言包同步

`setLocale()` 中已配置动态导入 Element Plus 语言包：

```typescript
// element-plus/dist/locale/zh-cn.mjs
// element-plus/dist/locale/zh-tw.mjs
// element-plus/dist/locale/en.mjs
```

如需在运行时同步切换 Element Plus 组件语言，可在 `App.vue` 中使用 `<el-config-provider :locale="elLocale">` 绑定。

## 💡 最佳实践

1. **统一命名空间**：按页面或模块组织翻译键，如 `settings.xxx`、`login.xxx`、`menu.xxx`
2. **避免硬编码**：所有用户可见的文本都应通过 `$t()` 或 `t()` 获取
3. **保持同步**：新增翻译时同时在 `zh-CN.ts`、`zh-TW.ts`、`en-US.ts` 中添加
4. **默认值**：复杂插值使用 `t('key', { name: 'xxx' })` 形式
