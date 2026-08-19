import HomePage from '@/views/HomePage.vue'
import AboutPage from '@/views/AboutPage.vue'
import FavoritesPage from '@/views/FavoritesPage.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      name: "home",
      path:'/',
      component: HomePage,
    },
    {
      name: "about",
      path:'/about',
      component: AboutPage,
    },
    {
      name: "favorites",
      path:'/favorites',
      component: FavoritesPage,
    },
  ],
})

export default router
