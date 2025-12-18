import { createRouter, createWebHistory } from 'vue-router'
import i18n from '@/i18n'

import DefaultLayout from '@/layouts/DefaultLayout.vue'
import Home from '@/views/Home.vue'
import Gallery from '@/views/Gallery.vue'
import Info from '@/views/Info.vue'
import Location from '@/views/Location.vue'
import Book from '@/views/Book.vue'

const routes = [
  {
    path: '/:locale(it|en)?',
    component: DefaultLayout,
    children: [
      { path: '', name: 'home', component: Home },
      { path: 'gallery', name: 'gallery', component: Gallery },
      { path: 'info', name: 'info', component: Info },
      { path: 'location', name: 'location', component: Location },
      { path: 'book', name: 'book', component: Book },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

router.beforeEach((to, _, next) => {
  const locale = to.params.locale || 'it'

  if (!['it', 'en'].includes(locale)) {
    return next('/it')
  }

  i18n.global.locale.value = locale
  next()
})

export default router
