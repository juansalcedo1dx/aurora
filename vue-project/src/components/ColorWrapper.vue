<template>
  <div>
    <h2>Componente Vue</h2>
    <color-picker-ce></color-picker-ce>
    
    <hr>
    
    <h3>Color seleccionado en Pinia:</h3>
    <div 
      :style="{ 
        backgroundColor: colorStore.selectedColor, 
        width: '100px', 
        height: '100px', 
        border: '1px solid black' 
      }"
    ></div>
    <p>{{ colorStore.selectedColor }}</p>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useColorStore } from '../stores/colorStore.js';

const colorStore = useColorStore();

onMounted(() => {
  // Buscamos la instancia del Web Component en el DOM
  const pickerElement = document.querySelector('color-picker-ce');

  if (pickerElement) {
    // Escuchamos el evento personalizado que emite
    pickerElement.addEventListener('color-selected', (event) => {
      // Llamamos a la acción de Pinia con los datos recibidos
      colorStore.setColor(event.detail.color);
    });
  }
});
</script>

