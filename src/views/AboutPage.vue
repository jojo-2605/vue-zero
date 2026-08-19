<script setup>
import addTeamForm from "@/components/newAddTeamForm.vue"
import TeamItem from "@/components/TheTeamitem.vue"
import { ref } from "vue";
  const team = ref([
    {
      pseudo: "Henri",
      function: "formateur",
      ddn: "1969-04-25",
      actif: true 
    },
    {
      pseudo: "Henri",
      function: "formateur",
      ddn: "1969-04-25",
      actif: true 
    },
    {
      pseudo: "Marcel",
      function: "formateur",
      ddn: "2000-06-25",
      actif: true 
    },
    {
      pseudo: "Sophie",
      function: "Directrice",
      ddn: "1978-08-25",
      actif: false 
    },
    {
      pseudo: "Valérie",
      function: "directrice",
      ddn: "1966-07-09",
      actif: false
    }
  ])

  

  const addTeam = (payload) => {
    team.value.push(payload)
  }

  const toggleActive = (payload) => {
    team.value[payload.index].actif = !team.value[payload.index].actif
  }
</script>

<template>
 <h1>About</h1>
 <ul class="team">
  <li class="team-item" v-for="(item, key) in team" :key="key">
    <TeamItem :item="item" :index="key" @toggle="toggleActive"></TeamItem>
  </li>
 </ul>
<addTeamForm @addTeam="addTeam"></addTeamForm>
</template>