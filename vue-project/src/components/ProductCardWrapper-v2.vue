<template>
  <div>
    <h2>Componente ProductCardCE</h2>
    <product-card-ce></product-card-ce>

    <hr>

    <h3>Carrito en Pinia:</h3>
    <ul>
      <li v-for="item in cartStore.items" :key="item.id">
        {{ item.name }}
      </li>
    </ul>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useCartStore } from '../stores/cartStore-v2.js';

const cartStore = useCartStore();

onMounted(() => {
  const productCard = document.querySelector('product-card-ce');

  if (productCard) {
    productCard.addEventListener('add-to-cart', (event) => {
      cartStore.addItem(event.detail);
    });
  }
});
</script>
