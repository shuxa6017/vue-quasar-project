import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router';
import routes from './routes';

// Router is in a dedicated module to keep `main.ts` clean
// and make it easy to extend with guards, scroll behavior, etc.

const router = createRouter({
  history: createWebHistory(),
  routes: routes as RouteRecordRaw[],
  scrollBehavior: () => ({ left: 0, top: 0 }),
});

export default router;


