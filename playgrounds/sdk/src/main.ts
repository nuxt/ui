import './assets/css/main.css'

import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import ui from '@nuxt/ui/vue-plugin'

import App from './app.vue'
import { pages } from './pages'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: pages[0]!.to },
    ...pages.map(page => ({ path: page.to, component: page.component }))
  ]
})

createApp(App).use(router).use(ui).mount('#app')
