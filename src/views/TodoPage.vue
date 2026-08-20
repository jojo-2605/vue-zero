<script setup>
  import { useTodoStore } from '@/stores/todo';
  import { storeToRefs } from 'pinia';
  import { ref, onMounted } from 'vue';
  const todosStore = useTodoStore()

  //const { allTodos: todos } = storeToRefs(todosStore)

  const todos = ref([])

  onMounted(async () => {
    await todosStore.getApiTodo()
    todos.value = todosStore.allTodos
  })

  const toggleDone = async (id, done) => {
    done = !done
    await todosStore.toggleDone(id, done)
  }
</script>

<template>
  <h1>Todo</h1>
  {{ todos }}
  <ul>
    <li v-for="(todo, index) in todos" :key="key" data>
      {{ todo.tabel }}
      <button @click="toggleDone" class="del">{{ todo.done ? 'Not done' : 'Done' }}</button>
    </li>
  </ul>
</template>