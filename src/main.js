import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import '@fontsource-variable/inter'
import '@fontsource-variable/geist-mono'

import './assets/styles/variables.css'

createApp(App).use(router).mount('#app')
