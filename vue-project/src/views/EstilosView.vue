<template>
  <zh7 class="page">
    <header ref="headerRef">
      <zh1>ZH1header</zh1>
      <zh2>ZH2header</zh2>
      <zh3>ZH3header</zh3>
    </header>

    <main ref="mainRef">
      <zh1>ZH1main</zh1>
      <zh2>ZH2main</zh2>
      <zh3>ZH3main</zh3>
    </main>

    <footer ref="footerRef">
      <zh1>ZH1footer</zh1>
      <zh2>ZH2footer</zh2>
      <zh3>ZH3footer</zh3>
    </footer>
  </zh7>
</template>

<script setup>
import { h, render, onMounted, ref } from 'vue'
import { componentes } from '../data/componentes.js'
import { layouts } from '../data/layouts.js'

const headerRef = ref(null)
const mainRef = ref(null)
const footerRef = ref(null)

// --- función para insertar estilos dinámicos ---
function aplicarEstiloLayout(cssFile) {
  if (!cssFile) return

  const existingLink = document.querySelector(`link[data-layout-css="${cssFile}"]`)
  if (!existingLink) {
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = cssFile
    link.setAttribute('data-layout-css', cssFile)
    document.head.appendChild(link)
  }
}

// --- función genérica para poblar layout ---
function poblarLayout(layoutName) {
  const layout = layouts[layoutName]
  if (!layout) return console.warn(`Layout ${layoutName} no existe`)

  // aplicar estilos si layout.cssFile existe
  if (layout.cssFile) aplicarEstiloLayout(layout.cssFile)

  for (const [section, zonas] of Object.entries(layout)) {
    const sectionRef =
      section === 'header' ? headerRef.value :
      section === 'main'   ? mainRef.value :
      footerRef.value

    if (!Array.isArray(zonas)) continue

    zonas.forEach(({ zona, idCE }) => {
      const target = sectionRef.querySelector(zona) // ej: 'zh1', 'zh2'...
      if (target) {
        const ctn = document.createElement('div')
        target.appendChild(ctn)
        const comp = componentes[idCE]
        if (comp) render(h(comp), ctn)
        else console.warn(`⚠ No se encontró componente para ${idCE}`)
      }
    })
  }
}

onMounted(() => {
  poblarLayout('homeLayout') // 👉 pasa aquí tu layout dinámicamente
})
</script>
