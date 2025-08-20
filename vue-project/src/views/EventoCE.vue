<template>
  <div>
    <demo-ce @ce-evento="capturarEvento" />
    <pre>{{ eventos }}</pre>
  </div>
</template>

<script setup>
import { useCeStore } from '@/stores/ceStore'
const store = useCeStore()

function capturarEvento(e) {
  store.registrarEvento(e.detail)
}

const eventos = store.eventos
</script>
