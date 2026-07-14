import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import ElementPlus from 'element-plus'
import router from './router' // <-- Importe o router que criamos!
import 'element-plus/dist/index.css'
import './style.css'

const app = createApp(App)

app.use(createPinia())
app.use(router) // <-- Avise ao Vue para usar o router!
app.use(ElementPlus)
app.mount('#app')
