<script setup>
const emits = defineEmits(['clique'])

const event = () => {
  emits("clique")
}
</script>

<template>
  <button @click="event"><slot></slot></button>
</template>