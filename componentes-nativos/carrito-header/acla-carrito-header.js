// componentes/carrito-header.js

import { BaseElemento } from '../../bases/base-elemento-interactivo.js';

export default class CarritoHeader extends BaseElemento {
  static get is() {
    return 'carrito-header';
  }

  static get observedAttributes() {
    return ['template-url', 'estructural-url', 'visual-url'];
  }

  constructor() {
    super({ cantidad: 0 });
  }

  set cantidad(value) {
    this.state.cantidad = Number(value) || 0;
    this.updateView();
  }

  get cantidad() {
    return this.state.cantidad;
  }

  attachLogic() {
    const icono = this.shadowRoot.querySelector('.carrito');
    if (!icono) {
      console.warn('[carrito-header] ⚠️ No se encontró el elemento .carrito en el shadowRoot.');
      return;
    }

    icono.addEventListener('click', () => {
      this.dispatchEvent(new CustomEvent('carrito-click', {
        detail: { cantidad: this.state.cantidad },
        bubbles: true,
        composed: true
      }));
    });
  }

  updateView() {
    const contador = this.shadowRoot.querySelector('.contador');
    if (contador) {
      contador.textContent = this.state.cantidad;
    }
  }
}

customElements.define(CarritoHeader.is, CarritoHeader);
