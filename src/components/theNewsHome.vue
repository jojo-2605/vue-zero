<script setup>
  const props = defineProps(['author', 'titre'])
</script>

<template>
  <section>
    <h2>{{ titre }}</h2>
    <p>
      <slot></slot>
    </p>
    <p class="author">{{ author }}</p>
  </section>
</template>

<style scoped>
  section{
  border: 1px solid red;
  padding: 1rem;
  margin: 1rem;
  }
  .author{
    text-align: right;
  }
</style>