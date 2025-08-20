import { BaseElemento } from '../../bases/base-elemento-interactivo.js'; // Ajustá la ruta si es necesario


export function insertarCEenZonaSemantica(ce, zona) {
  if (!(ce instanceof BaseElemento)) {
    throw new Error('CE inválido');
  }

  if (!zona || !zona.tagName.startsWith('ZH')) {
    throw new Error('Zona semántica inválida');
  }

  zona.appendChild(ce);
}