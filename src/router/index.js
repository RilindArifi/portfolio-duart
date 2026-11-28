import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import AboutView from '@/views/AboutView.vue'
import FunView from '@/views/FunView.vue'
import ProjectDetailView from '@/views/ProjectDetailView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/about', name: 'about', component: AboutView },
    { path: '/fun', name: 'fun', component: FunView },
    { path: '/work/:slug', name: 'project-detail', component: ProjectDetailView },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) {
      // The router works out the position itself, so it skips the target's
      // scroll-margin-top where a plain anchor jump would honour it. Read it
      // off the element and pass it as the offset, so a hash lands in the same
      // place whichever page it was reached from.
      const el = document.querySelector(to.hash)
      if (!el) return { top: 0 }
      const top = parseFloat(getComputedStyle(el).scrollMarginTop) || 0
      return { el: to.hash, top, behavior: 'smooth' }
    }
    return { top: 0 }
  },
})

export default router
