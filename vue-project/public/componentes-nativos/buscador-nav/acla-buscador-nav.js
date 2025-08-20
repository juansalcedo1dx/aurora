// buscador-nav/buscador-nav.js

import { BaseElemento } from '../../bases/base-elemento-interactivo.js';

export class BuscadorNav extends BaseElemento {
  static get is() {
    return 'buscador-nav';
  }

  static get observedAttributes() {
    return ['template-url', 'estructural-url', 'visual-url'];
  }

  constructor() {
    super({ termino: '' });
  }

  attachLogic() {
    const form = this.shadowRoot.querySelector('form');
    const input = this.shadowRoot.querySelector('input');

    if (!form || !input) {
      console.warn('[buscador-nav] ⚠️ No se encontró <form> o <input> en el shadowRoot.');
      return;
    }

    form.addEventListener('submit', e => {
      e.preventDefault();
      const termino = input.value.trim();
      this.state.termino = termino;
      this.dispatchEvent(new CustomEvent('busqueda-realizada', {
        detail: { termino },
        bubbles: true,
        composed: true
      }));
    });
  }

  updateView() {
    const input = this.shadowRoot.querySelector('input');
    if (input) input.value = this.state.termino;
  }
}

customElements.define(BuscadorNav.is, BuscadorNav);
