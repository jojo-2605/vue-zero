import { defineStore } from 'pinia'

const urlApi = "https://ingrwf13-default-rtdb.europe-west1.firebasedatabase.app/todos.json"

export const useTodoStore = defineStore('news', {
  state: () => ({
    todos: []
  }),
  getters: {
    allTodos: (state) => {
      return state.todos
    }
  },
  actions: {
    async getApiTodo() {
      await fetch(urlApi)
        .then((res) => res.json())
        .then((res) => {
          const tableau = Object.entries(res).map(([id, item]) => ({
            id,
            ...item,
          }))
          this.todos = tableau
        })
        .catch((err) => {
          console.log(err)
        })
    },
    async toggleDone(id, payload) {
      const body = {
        done: payload,
      }
      await fetch(`${urlApi}/${id}.json`, )
    }
  }
})