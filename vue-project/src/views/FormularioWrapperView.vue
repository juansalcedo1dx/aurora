<template>
  <main>
    <h1>Página de Inicio</h1>
    <p>Esta es la vista principal de nuestra SPA. ¡Manejada por Vue!</p>
    
    <FormularioWrapper />
  </main>
</template>

<script setup>
// Importamos el componente que creamos en el paso anterior
import FormularioWrapper from '../components/FormularioWrapper.vue';
</script>