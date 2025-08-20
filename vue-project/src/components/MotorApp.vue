<template>
  <div>
    <h1>Vue operativo</h1>
    <button @click="abrirCE">Abrir sistema externo</button>
  </div>
</template>

<script setup>
function abrirCE() {
  window.open('/ui-factory-v5/index-motor.html', '_blank')
}
</script>