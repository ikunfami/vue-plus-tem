import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import 'element-plus/theme-chalk/dark/css-vars.css'
import './style.scss'
import './styles/scrollbar.scss'
import { initTheme } from './utils/theme'
import App from './App.vue'
import router from './router'
import pinia from './store'
import i18n from './i18n'
import { setupRouterGuard } from './router/guard'

initTheme()

const app = createApp(App)

app.use(ElementPlus)
app.use(pinia)
setupRouterGuard(router)
app.use(router)
app.use(i18n)

app.mount('#app')

import { hidePageLoading } from './utils/loading'
import { permission as vPermission, role as vRole } from './directives/permission'
import vWatermark from './directives/watermark'

app.directive('permission', vPermission)
app.directive('role', vRole)
app.directive('watermark', vWatermark)

hidePageLoading()
