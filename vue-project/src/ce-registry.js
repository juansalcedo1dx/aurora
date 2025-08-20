// src/ce-registry.js
import { ceConfig } from './ce-config.js'

// Recorremos todas las categorías
Object.entries(ceConfig).forEach(([group, modules]) => {
  modules.forEach(async (path) => {
    try {
      await import(path)
      console.info(`✅ [${group}] Registrado: ${path}`)
    } catch (err) {
      console.error(`❌ Error cargando ${path}`, err)
    }
  })
})
