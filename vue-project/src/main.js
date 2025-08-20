import { createApp } from 'vue'
import App from './App.vue'
import { createPinia } from 'pinia'
import { router } from './router'

const app = createApp(App)

app.use(createPinia()) // ← ACTIVACIÓN obligatoria antes de cualquier store
app.use(router)

app.mount('#vue-app')
