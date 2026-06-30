import { createRouter, createWebHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'
import TutorsView from './views/TutorsView.vue'
import BookingView from './views/BookingView.vue'
import ProfileView from './views/ProfileView.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/tutors', component: TutorsView },
  { path: '/booking', component: BookingView },
  { path: '/profile', component: ProfileView },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})
