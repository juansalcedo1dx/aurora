<template>
  <div>
    <h2>Componente Vue</h2>
    <formulario-ce></formulario-ce>

    <hr>

    <div v-if="formularioStore.enviando">
      <p>Enviando datos...</p>
    </div>
    <div v-else-if="formularioStore.error">
      <p style="color: red;">{{ formularioStore.error }}</p>
    </div>
    <div v-else-if="formularioStore.datosEnviados">
      <h3>Datos guardados en la base de datos:</h3>
      <p><strong>Nombre:</strong> {{ formularioStore.datosEnviados.nombre }}</p>
      <p><strong>Email:</strong> {{ formularioStore.datosEnviados.email }}</p>
    </div>
    <p v-else>Completa el formulario y presiona "Enviar Datos".</p>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useFormularioStore } from '../stores/formularioStore.js';

const formularioStore = useFormularioStore();

onMounted(() => {
  const formElement = document.querySelector('formulario-ce');
  if (formElement) {
    formElement.addEventListener('formulario-enviado', (event) => {
      // 🟢 Ahora llamamos a la acción de Pinia que se encarga de la API
      formularioStore.enviarDatosABD(event.detail);
    });
  }
});
</script>