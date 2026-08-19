<script setup>
import { ref } from "vue";
import NewsItem from "@/components/TheNewsStore.vue"
import { useNewsStore } from "@/stores/news"
const newsStore = useNewsStore()

const news = ref(newsStore.allNews)

const newComment = (payload) => {
  //console.log(payload);
  newsStore.addComment(payload.data, payload.index)
}

</script>
  
<template>
  <h1>Les News</h1>
  <div v-for="(item, index) in news">
    <NewsItem :item="item" :index="index" @dataForm="newComment"></NewsItem>
  </div>
</template>