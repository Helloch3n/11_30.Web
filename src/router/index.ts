import { createRouter, createWebHistory } from 'vue-router'
import ChangePassword from '../views/ChangePassword.vue'
import ForgetPassword from '../views/ForgetPassword.vue';
import TestView from '../views/Test.vue';
import Index from '../views/Index.vue';
import EjiaNews from '../views/EjiaNews.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/change-password',
      name: 'change-password',
      component: ChangePassword
    },
    {
      path: '/forget-password',
      component: ForgetPassword
    },
    {
      path: '/test',
      name: 'test',
      component: TestView
    },
      {
      path: '/index',
      name: 'index',
      component: Index
    },
    {
      path: '/ejia-news',
      name: 'ejia-news',
      component: EjiaNews
    },
  ],
});

export default router
