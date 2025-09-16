import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/login', component: () => import('@/views/login/loginPage.vue') },
    {
      path: '/',
      component: () => import('@/views/layout/layoutPage.vue'),
      children: [
        {
          path: '/',
          component: () => import('@/views/index/indexPage.vue'),
        },
        {
          path: '/profile',
          component: () => import('@/views/profile/profilePage.vue'),
        },
        {
          path: '/user',
          component: () => import('@/views/user/userManagement.vue'),
        },

        {
          path: '/content',
              component: () => import('@/views/content/newsManagement.vue'),
        },
        {
          path: '/resourceVenue',
          component: () => import('@/views/resource/resourceVenue.vue'),
        },
        {
          path: '/resourceEquipment',
          component: () => import('@/views/resource/resourceEquipment.vue'),
        },
      ],
    },
  ],
})

export default router
