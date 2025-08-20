<template>
  <demo-ce ref="ceRef"></demo-ce>
</template>

<script setup>
import { onMounted, ref } from 'vue'

const ceRef = ref(null)

onMounted(() => {
  ceRef.value?.addEventListener('ce-evento', e => {
    console.log('Evento recibido:', e.detail)
  })
})
</script>
