import { defineStore } from 'pinia';

export const useColorStore = defineStore('colorStore', {
  state: () => ({
    selectedColor: '#FFFFFF' // Color inicial
  }),
  actions: {
    // Acción para actualizar el color
    setColor(color) {
      this.selectedColor = color;
      console.log('Nuevo color guardado en Pinia:', this.selectedColor);
    }
  }
});