import { defineStore } from 'pinia'

export const useTeamStore = defineStore('team', {
  state: () => ({
    team: [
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
  ]
  }),
  getters: {
    allTeam: (state) => {
      return state.team
    },
    allFormateur: (state) => {
      return state.team
    },
  },
  actions: {
    toggleActif(index) {
      this.team[index].actif = !this.team[index].actif
    },
    delTeams(index) {
      this.team.splice(index, 1)
    }
  }
})