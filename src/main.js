import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import '@fontsource/libre-baskerville/400.css'
import '@fontsource/libre-baskerville/400-italic.css'
import '@fontsource-variable/inter'
import '@fontsource-variable/geist-mono'

import './assets/styles/variables.css'

createApp(App).use(router).mount('#app')
