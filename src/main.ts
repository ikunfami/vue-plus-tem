import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import 'element-plus/theme-chalk/dark/css-vars.css'
import './style.scss'
import './styles/scrollbar.scss'
import './vendor/driverjs/driver.css'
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
import { installPermission, installTrack, installWatermark } from './directives'

app.use(installPermission)
app.use(installTrack)
app.use(installWatermark)

hidePageLoading()
