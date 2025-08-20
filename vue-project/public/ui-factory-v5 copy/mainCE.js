import { asignacionesCE } from './asignacionesCE.js';
import { indexCE } from './indexCE.js';

Object.entries(asignacionesCE).forEach(([seccion, ces]) => {
  ces.forEach(({ zona, idCE }) => {
    const def = indexCE[idCE];
    if (!def) {
      console.error(`No existe definición para el CE con id ${idCE}`);
      return;
    }

    const selector = `${seccion} ${zona}`;
    const contenedor = document.querySelector(selector);

    if (!contenedor) {
      console.warn(`No se encontró el contenedor para ${selector}`);
      return;
    }

    import(def.claseJS)
      .then(() => {
        const el = document.createElement(def.nombreCE);
        el.setAttribute('template-url', def.templateUrl);
        el.setAttribute('visual-url', def.visualUrl);
        contenedor.appendChild(el);
      })
      .catch(err => console.error(`Error cargando ${idCE}:`, err));
  });
});
