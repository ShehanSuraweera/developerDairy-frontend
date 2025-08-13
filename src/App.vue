<script setup lang="ts">
import NavBar from './components/NavBar.vue';

</script>

<template>
  <div id="app">
    <NavBar />
    <router-view />  <!-- This dynamically shows the correct component based on current route -->
  </div>
</template>
