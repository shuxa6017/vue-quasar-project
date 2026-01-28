import { RouteRecordRaw } from 'vue-router';

// Route records are split into this file to keep router configuration declarative.
// All page components are lazy-loaded for better initial load performance.

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('../layouts/MainLayout.vue'),
    children: [
      {
        path: '',
        name: 'home',
        component: () => import('../pages/HomePage.vue'),
      },
      {
        path: 'items',
        name: 'items.list',
        component: () => import('../pages/ItemsListPage.vue'),
      },
      {
        path: 'items/create',
        name: 'items.create',
        component: () => import('../pages/ItemCreatePage.vue'),
      },
      {
        path: 'items/:id/edit',
        name: 'items.edit',
        component: () => import('../pages/ItemEditPage.vue'),
        props: true,
      },
    ],
  },
  {
    path: '/:catchAll(.*)*',
    name: 'not-found',
    component: () => import('../pages/ErrorNotFound.vue'),
  },
];

export default routes;


