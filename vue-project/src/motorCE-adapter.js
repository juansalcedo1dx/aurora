// vue-app/src/motorCE-adapter.js
import { renderizarCEs, actualizarCE, renderizarCE } from '../../ui-factory-v5/motorCE.js';

export function iniciarRenderizacion() {
  renderizarCEs();
}

export function actualizarComponente(seccion, zona, idCE) {
  actualizarCE(seccion, zona, idCE);
}

export function renderizarComponente(seccion, zona, idCE) {
  renderizarCE(seccion, zona, idCE);
}
