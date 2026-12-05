<script setup>
import { RouterLink, RouterView } from 'vue-router'

</script>

<template>
  <div>
    <h2>Dashboard</h2>

    
      <RouterLink to="/dashboard/profile">Profile</RouterLink>
      <RouterLink to="/dashboard/settings">Settings</RouterLink>
    

    <!-- Inner route (ProfileTab ya SettingsTab) yahan dikhega -->
    <div class="sub-content">
      <RouterView />
    </div>
  </div>
</template>
