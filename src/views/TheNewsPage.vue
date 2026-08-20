<script setup>
  import { useRoute } from 'vue-router'
  import { useNewsStore } from '@/stores/news';
  import theNews from '@/components/theNews.vue';
  const newsStore = useNewsStore()
  const route = useRoute()

  const id = Number(route.params.id)

  const news = newsStore.idNews(id)
</script>
<template>

  <theNews :item="news" :index="id"></theNews>
</template>