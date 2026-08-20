import { defineStore } from 'pinia'

export const useNewsStore = defineStore('news', {
  state: () => ({
    news: [
      {
        titre: " New 1",
        contenu: "Texte de la new 1",
        auteur: "P. Charlier",
        commentaires: [
          {
            pseudo: "Pierre",
            contenu: "lorem",
            date: '2026-08-09'
          },
          {
            pseudo: "Pierre",
            contenu: "lorem",
            date: '2026-08-09'
          },
        ]
      },
      {
        titre: " New 2",
        contenu: "Texte de la new 2",
        auteur: "J. Mayeur",
        commentaires: [
            {
            pseudo: "Pierre",
            contenu: "lorem",
            date: '2026-08-09'
          },
        ]
      }
    ]
  }),
  getters: {
    //expose le tableau 'news' du state pour l'utilisateur dans les composants
   allNews: (state) => {
      return state.news
    },
    idNews: (state) => {
      return (index) => state.news[index]
    }
  },
  actions: {
    addComment(data, index) {
      //console.log(data)
      //console.log(index)
      //console.log(this.news[key].commentaires)
      this.news[index].commentaires.push(data)
    }
  }
})