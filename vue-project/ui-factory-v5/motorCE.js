import { asignacionesCE } from './asignacionesCE.js'
import { indexCE } from './indexCE.js'

/**
 * Renderiza todos los Custom Elements definidos en asignacionesCE usando indexCE.
 */
export function renderizarCEs() {
  Object.entries(asignacionesCE).forEach(([seccion, ces]) => {
    ces.forEach(({ zona, idCE }) => {
      renderizarCE(seccion, zona, idCE)
    })
  })
}

/**
 * Renderiza un CE en una sección/zona específica.
 * @param {string} seccion - Ej: 'header', 'main', 'footer'
 * @param {string} zona - Ej: 'zh1', 'zh2', etc.
 * @param {string} idCE - ID del CE en indexCE
 */
export function renderizarCE(seccion, zona, idCE) {
  const def = indexCE[idCE]
  if (!def) {
    console.error(`❌ No existe definición para el CE con id "${idCE}"`)
    return
  }

  const selector = `${seccion} ${zona}`
  const contenedor = document.querySelector(selector)

  if (!contenedor) {
    console.warn(`⚠ No se encontró el contenedor para "${selector}"`)
    return
  }

  cargarYAgregarCE(contenedor, def, idCE)
}

/**
 * Carga el módulo JS del CE y lo agrega al contenedor.
 */
function cargarYAgregarCE(contenedor, def, idCE) {
  import(/* @vite-ignore */ def.claseJS)
    .then(() => {
      const el = document.createElement(def.nombreCE)
      el.setAttribute('template-url', def.templateUrl)
      el.setAttribute('visual-url', def.visualUrl)
      contenedor.appendChild(el)
    })
    .catch(err => console.error(`❌ Error cargando CE "${idCE}":`, err))
}

/**
 * Actualiza un CE en una sección/zona específica.
 */
export function actualizarCE(seccion, zona, idCE) {
  const selector = `${seccion} ${zona}`
  const contenedor = document.querySelector(selector)

  if (!contenedor) {
    console.warn(`⚠ No se encontró el contenedor para "${selector}"`)
    return
  }

  while (contenedor.firstChild) {
    contenedor.removeChild(contenedor.firstChild)
  }

  renderizarCE(seccion, zona, idCE)
}
