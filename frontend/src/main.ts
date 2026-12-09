import 'virtual:uno.css'
import './styles/index.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createAppRouter } from './router'
import App from './App.vue'

const pinia = createPinia()
const router = createAppRouter(pinia)
const app = createApp(App).use(pinia).use(router)

void router.isReady().then(() => app.mount('#app'))
