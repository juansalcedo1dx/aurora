import { defineStore } from 'pinia'

export const useCeStore = defineStore('ce', {
  state: () => ({
    eventos: []
  }),
  actions: {
    registrarEvento(payload) {
      this.eventos.push(payload)
    }
  }
})
