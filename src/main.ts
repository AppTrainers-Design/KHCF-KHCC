import { createApp } from 'vue'
import '@fontsource-variable/cairo'
import '@fontsource-variable/readex-pro'
import '@fontsource-variable/reem-kufi'
import './styles/main.css'
import App from './App.vue'
import { router } from './router'
import { i18n } from './i18n'

createApp(App).use(i18n).use(router).mount('#app')
