<template>
  <main>
    <h1>Tu Carrito de Compras</h1>
    <div v-if="cartStore.items.length === 0">
      <p>Tu carrito está vacío.</p>
    </div>
    <div v-else>
      <ul>
        <li v-for="item in cartStore.items" :key="item.id">
          <span>{{ item.id }} - ${{ item.price.toFixed(2) }}</span>
          <button @click="cartStore.removeItem(item.id)">Eliminar</button>
        </li>
      </ul>
      <hr>
      <h3>Total: ${{ cartStore.total.toFixed(2) }}</h3>
    </div>
  </main>
</template>

<script setup>
import { useCartStore } from '../stores/cartStore.js';

const cartStore = useCartStore();
</script>