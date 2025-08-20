<template>
  <div>
    <h2>Comunicación con Web Component</h2>
    
    <product-card-ce> </product-card-ce>
   

    <hr>
    
    <div v-if="demoStore.ultimoEvento">
      <p>ID del evento: {{ demoStore.ultimoEvento.id }}</p>
      <p>Mensaje: {{ demoStore.ultimoEvento.mensaje }}</p>
    </div>
    <p v-else>Presiona el botón del elemento externo para ver el evento.</p>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
// ⚠️ No uses esta importación. Elimínala.
// import '@&ui/factory/DemoCE.js';

// Si no lo tenías, asegúrate de importar el store de Pinia.
import { useDemoStore } from '@/stores/demoStore'; 

const demoStore = useDemoStore();



</script>