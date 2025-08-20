// partes/carousel-cuarto.js

import { BaseElemento } from '../../bases/base-elemento-sincro.js';

export class CarouselCuarto extends BaseElemento {
  constructor() {
    super({ actual: 0, imagenes: [] });
  }

  static get observedAttributes() {
    return ['template-url', 'estructural-url', 'visual-url'];
  }

  connectedCallback() {
    super.connectedCallback?.();
    // No llamamos attachLogic aquí, ya lo hace BaseElemento después del render
  }

  set data(imagenes) {
    if (Array.isArray(imagenes)) {
      this.state.imagenes = imagenes;
      this.updateView();
    }
  }

  get data() {
    return this.state.imagenes;
  }

  updateView() {
    // Aquí puedes agregar lógica reactiva si lo deseas
    // Por ejemplo, actualizar dinámicamente contenido según this.state.actual
  }

  attachLogic() {
    const lista = this.shadowRoot.querySelector('.list');
    const hammerArea = this.shadowRoot.querySelector('.swipe');

    if (!lista || !hammerArea) {
      console.warn('[CarouselCuarto] No se encontraron elementos .list o .swipe en el template.');
      return;
    }

    const items = lista.querySelectorAll('li');
    const maxIndex = items.length - 1;
    let actual = this.state.actual || 0;

    const setClases = () => {
      items.forEach(li => li.className = '');

      if (!items[actual]) return;

      items[actual].classList.add('act');

      if (actual > 0) items[actual - 1].classList.add('prev');
      if (actual < maxIndex) items[actual + 1].classList.add('next');
      if (actual > 1) items[actual - 2].classList.add('hide');
      if (actual < maxIndex - 1) items[actual + 2].classList.add('new-next');
    };

    const cambiarActual = (nuevo) => {
      if (nuevo < 0 || nuevo > maxIndex) return;
      actual = nuevo;
      this.state.actual = actual;
      setClases();
      this.dispatchEvent(new CustomEvent('imagen-cambiada', {
        detail: { actual },
        bubbles: true,
        composed: true
      }));
    };

    setClases();

    lista.addEventListener('click', e => {
      const li = e.target.closest('li');
      if (!li) return;
      if (li.classList.contains('prev')) cambiarActual(actual - 1);
      else if (li.classList.contains('next')) cambiarActual(actual + 1);
    });

    if (typeof Hammer !== 'undefined') {
      const hammer = new Hammer(hammerArea);
      hammer.on('swipeleft', () => cambiarActual(actual + 1));
      hammer.on('swiperight', () => cambiarActual(actual - 1));
    } else {
      console.warn('[CarouselCuarto] Hammer.js no está disponible.');
    }
  }
}

customElements.define('carousel-cuarto', CarouselCuarto);
