import { insertarCEenZonaSemantica } from './insertarCEenZonaSemantica.js';
import { BaseElemento } from '../bases/base-elemento-interactivo.js';
import { asignacionesCE } from './asignacionesCE.js';

async function cargarIndexCE() {
  const res = await fetch('./indexCE.json');
  if (!res.ok) throw new Error('No se pudo cargar indexCE.json');
  return await res.json();
}

export async function insertarTodosDesdeIndex() {
  const indexCE = await cargarIndexCE();

  for (const asignacion of asignacionesCE) {
    const { zona: tag, idCE } = asignacion;
    const ceInfo = indexCE[idCE];

    if (!ceInfo) {
      throw new Error(`idCE '${idCE}' no registrado en indexCE`);
    }

    const { claseJS, templateUrl, visualUrl } = ceInfo;
    const zona = document.querySelector(tag);

    if (!zona || !zona.tagName.startsWith('ZH')) {
      throw new Error(`Zona semántica inválida: ${tag}`);
    }

    const modulo = await import(claseJS);
    if (!modulo.default || typeof modulo.default !== 'function') {
      throw new Error(`El módulo '${claseJS}' no exporta una clase válida`);
    }

    const CEClass = modulo.default;
    const ce = new CEClass();
    ce.templateUrl = templateUrl;
    ce.visualUrl = visualUrl;

    if (!(ce instanceof BaseElemento)) {
      throw new Error(`CE inválido: '${idCE}' no es instancia de BaseElemento`);
    }

    insertarCEenZonaSemantica(ce, zona);
  }
}
