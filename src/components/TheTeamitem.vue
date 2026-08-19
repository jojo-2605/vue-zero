<script setup>
import btnDeleteTeam from "@/components/btnDeleteTeam.vue";
import { ref, computed } from 'vue';
  const props = defineProps(['index', 'item'])
  const emits = defineEmits(['toggle', 'delete'])

  const texte = computed(() => {
    return props.item.actif ? ref('Désactiver') : ref('activer')
  })

  const toggleActive = () => {
    emits('toggle', {index: props.index})
  } 

  const delEvent = () => {
    emits('delete',  {index: props.index})
  }
    
</script>

<template>
  <div class="team-item-data" :class="{active: item.actif}" :data-index="index">
    <dl>
      <dt>nom :</dt>
      <dd>{{ item.pseudo }}</dd>
      <dt>age :</dt>
      <dd>{{ item.ddn }}</dd>
      <dt>fonction :</dt>
      <dd>{{ item.function }}</dd>
    </dl>
    <button @click="toggleActive">{{ texte }}</button>
    <btnDeleteTeam @clique="delEvent">supprimer</btnDeleteTeam>
  </div>
</template>

<style scoped>
  .team-item-data{
    border:1px solid black;
    padding: 1rem;
    margin: 1rem;
  }
  .active{
    background-color: rgb(169, 255, 169);
  }
</style>