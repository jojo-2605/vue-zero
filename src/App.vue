<script setup>
  import {RouterLink, RouterView} from 'vue-router'
</script>
<template>
  <div>
    <h1>Ma première App Vue</h1>
  </div>
  <nav class="nav">
    <RouterLink to="/">Home</RouterLink>
    <RouterLink to="/about">About</RouterLink>
    <RouterLink to="/news">News</RouterLink>
    <RouterLink to="/todo">Todo</RouterLink>
  </nav>

  <div class="wrapper">
    <RouterView></RouterView>
  </div>
</template>

<style>
  .nav {
    display: flex;
    gap: 1rem;
  }
</style>