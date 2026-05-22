import { createI18n } from 'vue-i18n'
import zhCN from './lang/zh-CN'
import zhTW from './lang/zh-TW'
import enUS from './lang/en-US'

const messages = {
  'zh-CN': zhCN,
  'zh-TW': zhTW,
  'en-US': enUS,
}

export type LocaleType = 'zh-CN' | 'zh-TW' | 'en-US'

// 从 localStorage 读取已保存的语言，默认简体中文
const savedLocale = localStorage.getItem('app-locale') as LocaleType | null
const defaultLocale: LocaleType = savedLocale && messages[savedLocale] ? savedLocale : 'zh-CN'

const i18n = createI18n({
  legacy: false,
  locale: defaultLocale,
  fallbackLocale: 'zh-CN',
  messages,
  silentTranslationWarn: true,
  silentFallbackWarn: true,
})

export function setLocale(lang: LocaleType) {
  i18n.global.locale.value = lang
  localStorage.setItem('app-locale', lang)
  // 同步 Element Plus 语言
  const elLangMap: Record<LocaleType, any> = {
    'zh-CN': undefined, // Element Plus 默认就是中文
    'zh-TW': undefined,
    'en-US': undefined,
  }
  // 动态导入 Element Plus 语言包
  const elLocaleImportMap: Record<LocaleType, () => Promise<any>> = {
    'zh-CN': () => import('element-plus/dist/locale/zh-cn.mjs'),
    'zh-TW': () => import('element-plus/dist/locale/zh-tw.mjs'),
    'en-US': () => import('element-plus/dist/locale/en.mjs'),
  }
  elLocaleImportMap[lang]?.().then((mod) => {
    if (mod.default) {
      // Element Plus 语言切换需要通过 ConfigProvider 或全局配置
      // 这里简单处理：刷新页面时生效，或者通过 app.config.globalProperties
    }
  })
}

export default i18n
