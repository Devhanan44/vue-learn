import { createRouter, createWebHistory } from 'vue-router'
import Aboutview from '@/views/AboutPage.vue'
import ConditionShow from '@/views/Conditionshow.vue'
import Contactview from "@/views/contact.vue"
import HomePageview from "@/views/HomePage.vue"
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
 path:'/contact',
    name: 'Contactview',
    component: Contactview
},
{
path:"/homepage",
name:"HomePage",
component: HomePageview
}



]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routes,
})

export default router
