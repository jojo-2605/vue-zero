<script setup>
import { ref, computed } from "vue";
import addTeamForm from "@/components/newAddTeamForm.vue"
import TeamItem from "@/components/TheTeamitem.vue"
import { useTeamStore } from "@/stores/teams"

const teamStore = useTeamStore()

const team = ref(teamStore.allTeam)


const filtre = ref('')

const teamFiltred = computed(() => {
  const recherche = filtre.value.toLowerCase()

  if (recherche.length <= 3) {
    return team.value
  }

  return team.value.filter((item) => {
    return (
      item.pseudo.toLowerCase().includes(recherche) ||
      item.function.toLowerCase().includes(recherche)
    )
  })
})
  

  const addTeam = (payload) => {
    teamFilter.value.push(payload)
  }

  const toggleActive = (payload) => {
    teamStore.toggleActif(payload.index)
  }

  const deleteTeam = (paylaod) => {
    teamStore.delTeams(paylaod.index)
  }  
</script>

<template>
 <h1>About</h1>
 <input type="search" v-model="filtre">
 <ul class="team">
  <li class="team-item" v-for="(item, key) in teamFiltred" :key="key">
    <TeamItem :item="item" :index="key" @toggle="toggleActive" @delete="deleteTeam"></TeamItem>
  </li>
 </ul>
<addTeamForm @addTeam="addTeam"></addTeamForm>
</template>