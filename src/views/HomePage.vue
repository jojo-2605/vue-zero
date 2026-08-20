<script setup>
import Counter from '@/components/TheCounter.vue'
import TheNews from '@/components/theNewsHome.vue'
</script>

<template>
  <div class="page">
    <section>
      <h2>My counter</h2>
      <Counter></Counter>
      <Counter></Counter>
      <Counter></Counter>
    </section>
    <section class="news">
      <h2>les News</h2>
      <TheNews author="Marcel" titre="news 1">Texte de la news 1</TheNews>
      <TheNews author="Henry" titre="news 2">Texte de la news 2</TheNews>
    </section>
  </div>
</template>

<style scoped>
</style>
