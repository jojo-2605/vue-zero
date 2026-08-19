<script setup>
  import { ref } from 'vue'
  import { useTeamStore } from "@/stores/teams"
  const teamStore = useTeamStore()

  const teams = ref(teamStore.allTeam)
</script>

<template>
  <h1>Favoris</h1>
  
</template>