import Aboutpage from '@/views/AboutPage.vue'
import Homepage from '@/views/HomePage.vue'
import NotFound from '@/views/NotFound.vue'
import ProjectDetail from '@/views/ProjectDetail.vue'
import Projectpage from '@/views/ProjectPage.vue'
import path from 'path'
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    name: 'home',
    path: '/',
    component: Homepage
  },
  {
    name: 'about',
    path: '/about',
    component: Aboutpage
  },
  {
    name: 'projects',
    path: '/projects',
    component: Projectpage
  },
  {
    name: 'projectDetail',
    path: '/projects/:id',
    component: ProjectDetail
  },
  {
    name: 'notFound',
    path: '/:pathMatch(.*)*',
    component: NotFound
  }

]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
