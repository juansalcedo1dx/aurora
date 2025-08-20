// src/ui-factory/motor-ui.js

import { reactive } from 'vue';
import { asignacionesUI } from './asignaciones-ui.js';

// Este objeto reactivo contendrá la estructura final que Vue usará.
const estadoUI = reactive({});

export function componerUI() {
  // Copia las asignaciones iniciales al estado reactivo.
  Object.assign(estadoUI, asignacionesUI);
  
  // En este punto, puedes agregar lógica adicional. Por ejemplo,
  // si el usuario tiene un rol especial, puedes cambiar los CEs.
  
  console.log('UI compuesta inicialmente:', estadoUI);
}

// Función para actualizar un CE en una zona específica
export function actualizarCE(zona, idCE) {
  // Ejemplo de lógica: actualiza un CE en la zona 'main'
  if (estadoUI.main) {
    const asignacion = estadoUI.main.find(item => item.zona === zona);
    if (asignacion) {
      asignacion.idCE = idCE;
      console.log(`CE de la zona ${zona} actualizado a ${idCE}`);
    } else {
      console.error(`La zona ${zona} no fue encontrada en la sección principal.`);
    }
  }
}

// Devuelve el estado reactivo para que los componentes puedan usarlo.
export { estadoUI };