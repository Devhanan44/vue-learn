import { createRouter, createWebHistory } from 'vue-router'
import Aboutview from '@/views/AboutPage.vue'
import ConditionShow from '@/components/Conditionshow.vue'
import DashboardView from '@/views/Dashboard.vue'
import ProfileTab from '@/views/Dashboardprofile.vue'
import SettingsTab from '@/views/Dashboardsettings.vue'
const routes = [
  
  {
    path: '/',
    name: 'HeroSec',
    component: ConditionShow
  },
 
  {
    path:'/about',
    name: 'Aboutview',
    component: Aboutview

  },
  {
    path: '/dashboard',
    component: DashboardView,
    children: [
      // Path '/' likhne ka matlab hai '/dashboard'
      {
         path: 'profile', 
         component: ProfileTab 
        },
      // Path 'settings' ka matlab hai '/dashboard/settings' (shuru mein '/' na lagayein)
      { 
        path: 'settings',
         component: SettingsTab 
      }
    ]
  }
  // {
  //   path: '/dashboard',
  //   name: 'DashboardView',
  //   component: DashboardView,
  //   children: [
  //     {
  //       path: 'aboutprofile',
  //       name: 'AboutProfile',
  //       component: AboutProfile
  //     },
  //     {
  //       path: 'aboutproduct',
  //       name: 'AboutProduct',
  //       component: Aboutproduct
  //     }
  //   ]
  // }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routes,
})

export default router
