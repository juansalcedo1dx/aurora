import { defineStore } from 'pinia';

export const useCartStore = defineStore('cartStore', {
  state: () => ({
    items: []
  }),
  actions: {
    addItem(product) {
      this.items.push(product);
      console.log('Producto agregado al carrito:', product);
    }
  }
});
