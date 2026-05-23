import { createRouter, createWebHistory } from 'vue-router'
import MainPage from "@/views/MainPage.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Main',
      component: MainPage
    },
    {
      path: '/contacts',
      name: 'contacts',
      component: ()=> import('../views/ContactsPage.vue'),
    },
    {
      path: '/projects',
      name: 'projects',
      component: ()=> import('../views/ProjectsPage.vue'),
    },
    {
      path: '/catalogs',
      name: 'catalogs',
      component: ()=> import('../views/CatalogPage.vue'),
    },
    {
      path: '/users',
      name: 'users',
      component: ()=> import('../views/UserPage.vue'),
    }
  ],
})

export default router
