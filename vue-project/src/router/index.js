import { createRouter, createWebHistory } from 'vue-router'

// import CartView from '../views/CartView.vue'; // 🟢 Importación correcta

const routes = [
  // Ejemplo de ruta subordinada
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/HomeView.vue')
  },
  {
    path: '/evento-ce',
    name: 'EventoCE',
    component: () => import('../views/EventoCE.vue')
  },
  {
    path: '/motor',
    name: 'MotorApp',
    component: () => import('../views/MotorAppView.vue')
  },
  {
    path: '/demo',
    name: 'DemoCE',
    component: () => import('../views/DemoCEView.vue')
  },
  {
    path: '/form',
    name: 'Form',
    component: () => import('../views/FormularioWrapperView.vue')
  },
  {
    path: '/color',
    name: 'Color',
    component:() => import('../views/ColorView.vue')
  },
  // {
  //   path: '/product',
  //   name: 'product',
  //   component: () => import('../views/ProductView.vue')
  // },
  // {
  //   path: '/cart',
  //   name: 'cart',
  //   component: () => import('../views/CartView.vue')
  // },
  {
    path: '/prov2',
    name: 'prov2',
    component: () => import('../views/ProductView-v2.vue')
  }, 
  {
    // 👈 Aquí se define la nueva ruta
    path: '/layout',
    name: 'layout',
    component: () => import('../views/layoutUIView.vue')
  },
  // {
  //   path: '/metodo',
  //   name: 'Metodo',
  //   component:() => import('../views/MetodoView.vue')
  // }, 
  {
    path: '/puto',
    name: 'puto',
    component: () => import('../views/PutoView.vue')
  },
  {
    path: '/pruebas',
    name: 'pruebas',
    component: () => import('../views/PruebasView.vue')
  },
  {
    path: '/estilos',
    name: 'estilos',
    component: () => import('../views/EstilosView.vue')
  },

]

export const router = createRouter({
  history: createWebHistory(),
  routes

})
