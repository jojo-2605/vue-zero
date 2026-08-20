<script setup>
  import { ref } from "vue"
  const props = defineProps(['item', 'index'])

  const emits = defineEmits(['dataForm'])

  const initialNewCommentState = () => ({
        pseudo: "",
        contenu: "",
        date: ''
  })

  const newComment = ref(initialNewCommentState())

  const inputData = () => {
    const date = new Date
    newComment.value.date = date.toISOString().split('T')[0]

    emits('dataForm', {
      data: {...newComment.value},
      index: props.index
    })
    newComment.value = initialNewCommentState()

  }

</script>

<template>
  <div>
    <section>
      <h2>{{ item.titre }}</h2>
      <p>
        {{ item.contenu }}
      </p>
      <p>{{ item.auteur }}</p>
      <hr>
      <ul>
        <li v-for="comment in item.commentaires">
          {{ comment.pseudo }} a commenté le {{ comment.date }} : {{ comment.contenu }}
        </li>
      </ul>
    </section>
    <form action="" @submit.prevent="inputData">
      <input type="text" placeholder="Pseudo" v-model.lazy="newComment.pseudo">
      <input type="text" placeholder="commentaire" v-model.lazy="newComment.contenu">
    <button>Envoyer</button>
    </form>
  </div>
</template>