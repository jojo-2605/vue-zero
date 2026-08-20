import HomePage from '@/views/HomePage.vue'
import AboutPage from '@/views/AboutPage.vue'
import NewsPage from '@/views/NewsPage.vue'
import TodoPage from '@/views/TodoPage.vue'
import TheNewsPage from '@/views/TheNewsPage.vue'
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
      name: "news",
      path:'/news',
      component: NewsPage,
    },
    {
      name: "todo",
      path:'/todo',
      component: TodoPage,
    },
    {
      name: "one-news",
      path: "/news/:id",
      component: TheNewsPage
    }
  ],
})

export default router
