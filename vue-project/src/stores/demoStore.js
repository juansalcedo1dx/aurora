// src/stores/demoStore.js
import { defineStore } from 'pinia';

export const useDemoStore = defineStore('demoStore', {
  state: () => ({
    ultimoEvento: null
  }),
  actions: {
    // 3. Esta es la acción que será llamada para actualizar el estado
    registrarEvento(eventoPayload) {
      this.ultimoEvento = eventoPayload;
    }
  }
});