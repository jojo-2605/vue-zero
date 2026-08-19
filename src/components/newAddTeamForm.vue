<script setup>
  import { ref } from "vue"

  const emits = defineEmits('addTeam')
  const initialNewTeamState = () => ({
    pseudo: '',
    function: '',
    ddn: '',
    actif: false,
  })
  const newTeam = ref(initialNewTeamState())

  const addTeam = (payload) => {
    emits('addTeam', newTeam.value)
    newTeam.value = initialNewTeamState()
  }
</script>

<template>
  <div>
  <h2>New team member</h2>
    <form action="" @submit.prevent="addTeam">
      <input type="text" placeholder="nom" v-model.lazy="newTeam.pseudo">
      <input type="text" placeholder="fonction" v-model.lazy="newTeam.function">
      <input type="date" v-model="newTeam.ddn">
      <button>Envoyer</button>
  </form>
 </div>
</template>