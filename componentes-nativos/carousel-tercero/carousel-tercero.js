//  partes/carousel-tercero.js

import { BaseElemento } from '../../bases/base-elemento-interactivo.js';

export class CarouselTercero extends BaseElemento {
  constructor() {
    super({ actual: 0, imagenes: [] });
  }

  static get observedAttributes() {
    return ['template-url', 'stylesheet-url'];
  }

  connectedCallback() {
    if (super.connectedCallback) super.connectedCallback();
    this.attachLogic();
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
    // No se modifica estructura visual que viene del template
    // Solo puede actualizar lógica si se requiere
  }

  attachLogic() {
    const lista = this.shadowRoot.querySelector('.list');
    if (!lista) return;

    const hammerArea = this.shadowRoot.querySelector('.swipe');
    if (!hammerArea) return;

    const items = lista.querySelectorAll('li');
    const maxIndex = items.length - 1;

    let actual = this.state.actual || 0;

    const setClases = () => {
      items.forEach(li => li.className = ''); // reset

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

    // Navegación click en prev y next
    lista.addEventListener('click', e => {
      const li = e.target.closest('li');
      if (!li) return;
      if (li.classList.contains('prev')) cambiarActual(actual - 1);
      else if (li.classList.contains('next')) cambiarActual(actual + 1);
    });

    // Hammer.js swipe
    const hammer = new Hammer(hammerArea);
    hammer.on('swipeleft', () => cambiarActual(actual + 1));
    hammer.on('swiperight', () => cambiarActual(actual - 1));
  }
}

customElements.define('carousel-tercero', CarouselTercero);
