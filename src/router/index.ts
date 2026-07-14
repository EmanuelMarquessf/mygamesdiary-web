import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../pages/home/home.view.vue';
import PlatFormsView from '../pages/platforms/platform.view.vue';

const routes = [
  {
    path: '',
    name: 'Home',
    component: HomeView
  },
  {
    path: '/platforms',
    name: 'Platforms',
    component: PlatFormsView
  },
];


const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
