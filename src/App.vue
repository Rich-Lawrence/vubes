<!--
To add this to my server, run npm install, then npm run build. after this copy the dist folder contents from the local project (phpStormProjects/vuebes/dist) to the server (spork/public/vuebes).
served at richlawrence.co.uk/spork/public/vuebes
Will need to update router links to have full URL: history: createWebHistory('/spork/public/vuebes/')
-->


<script setup>
import Child from './components/Child.vue'
import Navbar from './components/Navbar.vue'
</script>

<template>
    <Navbar />
    <router-view />
</template>

<style>

html, body, #app {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

#app {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  min-height: 100%;
}
</style>