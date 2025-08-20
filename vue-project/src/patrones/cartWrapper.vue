<template>
  <div>
    <h2>🛒 Producto en Venta</h2>
    <p>Nombre: <strong>{{ productName }}</strong></p>
    <p>Precio: <strong>${{ productPrice }}</strong></p>

    <add-to-cart-ce 
      
    ></add-to-cart-ce>

    <hr>
    
    <h3>Resumen del Carrito (en Pinia)</h3>
    <p>Total: <strong>${{ cartStore.total }}</strong></p>
    <p>Productos: {{ cartStore.items.length }}</p>
    <ul>
      <li v-for="item in cartStore.items" :key="item.id">
        Producto ID: {{ item.id }} - ${{ item.price }}
      </li>
    </ul>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useCartStore } from '../stores/cartStore.js';
import { ref } from 'vue';

const cartStore = useCartStore();

// Datos del producto (estos podrían venir de una API en un caso real)
const productId = ref('prod_123');
const productName = ref('Zapato Deportivo');
const productPrice = ref(59.99);

onMounted(() => {
  // 1. Buscamos el Web Component en el DOM
  const cartButton = document.querySelector('add-to-cart-ce');
  
  if (cartButton) {
    // 2. Escuchamos el evento `add-to-cart`
    cartButton.addEventListener('add-to-cart', (event) => {
      // 3. Llamamos a la acción de Pinia con los datos del evento
      cartStore.addItem(event.detail);
    });
  }
});
</script>
