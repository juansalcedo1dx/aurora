<template>
  <zh7 class="page">
    <header ref="headerRef">
      <zh1>ZH1</zh1>
      <zh2>ZH2</zh2>
      <zh3>ZH3</zh3>
    </header>

    <main ref="mainRef">
      <zh1>ZH1</zh1>
      <zh2>ZH2</zh2>
      <zh3>ZH3</zh3>
    </main>

    <footer ref="footerRef">
      <zh1>ZH1</zh1>
      <zh2>ZH2</zh2>
      <zh3>ZH3</zh3>
    </footer>
  </zh7>
</template>

<script setup>
import { h, render, onMounted, ref } from 'vue'
import ColorWrapper from '../components/ColorWrapper.vue'
import FormularioWrapper from '../components/FormularioWrapper.vue'
import SoloWrapper from '../components/SoloWrapper.vue'

const headerRef = ref(null)
const mainRef = ref(null)
const footerRef = ref(null)

onMounted(() => {
  // ---- Insertar en HEADER dentro de <zh2> ----
  const zh2Header = headerRef.value.querySelector('zh2')
  if (zh2Header) {
    const ctn = document.createElement('div')
    zh2Header.appendChild(ctn)
    render(h(ColorWrapper), ctn)
  }

  // ---- Insertar en MAIN dentro de <zh3> ----
  const zh3Main = mainRef.value.querySelector('zh3')
  if (zh3Main) {
    const ctn = document.createElement('div')
    zh3Main.appendChild(ctn)
    render(h(FormularioWrapper), ctn)
  }

  // ---- Insertar en FOOTER dentro de <zh1> ----
  const zh1Footer = footerRef.value.querySelector('zh1')
  if (zh1Footer) {
    const ctn = document.createElement('div')
    zh1Footer.appendChild(ctn)
    render(h(ColorWrapper, { msg: 'en el footer' }), ctn)
  }
  const zh2Footer = footerRef.value.querySelector('zh2')
  if (zh2Footer) {
    const ctn = document.createElement('div')
    zh2Footer.appendChild(ctn)
    render(h(SoloWrapper, { msg: 'en el footer' }), ctn)
  }
})
</script>


<style scoped>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.page {
  display: flex;
  flex-direction: column;
  height: 100vh; /* ocupa toda la pantalla */
}

/* El main crece para empujar el footer al final */
.page main {
  flex: 1;
}

/* Layout base para las secciones */
header, main, footer {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding: 0.5rem;
}

/* Colores de zonas principales */
header {
  background-color:red; /* rojo claro */
  border-bottom: 2px solid #ccc;
}

main {
  background-color: green; /* azul claro */
  border-bottom: 2px solid #ccc;
}

footer {
  background-color: yellow; /* verde claro */
}

/* Estilos de los elementos zh* */
header > zh1, header > zh2, header > zh3, header > zh4, header > zh5,
main > zh1, main > zh2, main > zh3, main > zh4, main > zh5,
footer > zh1, footer > zh2, footer > zh3, footer > zh4, footer > zh5,
header > div {
  flex: 1 1 auto;
  min-width: 120px;
  padding: 0.5rem;
  border: 1px solid #999;
  background-color: #fff; /* fondo neutro para que contraste */
  text-align: center;
  font-weight: bold;
}


/* ======= DESKTOP (≥1024px) ======= */
@media (min-width: 1024px) {
  header, main, footer {
    flex-wrap: nowrap;
  }

  header > *, main > *, footer > * {
    flex: 1 1 0;
  }
}

/* ======= TABLET (600px – 1023px) ======= */
@media (min-width: 600px) and (max-width: 1023px) {
  header > *, main > *, footer > * {
    flex: 1 1 45%; /* 2 columnas */
  }
}

/* ======= CELULAR (≤599px) ======= */
@media (max-width: 599px) {
  header > *, main > *, footer > * {
    flex: 1 1 100%; /* 1 columna */
  }
}
</style>
