import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/science', name: 'science', component: () => import('../views/ScienceView.vue') },
    { path: '/technology', name: 'technology', component: () => import('../views/TechnologyView.vue') },
    { path: '/engineering', name: 'engineering', component: () => import('../views/EngineeringView.vue') },
    { path: '/art', name: 'art', component: () => import('../views/ArtView.vue') },
    { path: '/math', name: 'math', component: () => import('../views/MathView.vue') },
    { path: '/court', name: 'court', component: () => import('../views/CourtView.vue') },
    { path: '/qrcodes', name: 'qrcodes', component: () => import('../views/QRCodesView.vue') },
  ],
})

export default router
