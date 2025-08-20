// perfil-header/perfil-header.js

import { BaseElemento } from '../../bases/base-elemento-interactivo.js';

export class PerfilHeader extends BaseElemento {
  static get is() {
    return 'perfil-header';
  }

  static get observedAttributes() {
    return ['template-url', 'estructural-url', 'visual-url'];
  }

  constructor() {
    super({ nombre: 'Usuario' });
  }

  set nombre(value) {
    this.state.nombre = value;
    this.updateView();
  }

  get nombre() {
    return this.state.nombre;
  }

  attachLogic() {
    const perfil = this.shadowRoot.querySelector('.perfil');
    if (!perfil) {
      console.warn('[perfil-header] ⚠️ No se encontró el elemento .perfil en el shadowRoot.');
      return;
    }

    perfil.addEventListener('click', () => {
      this.dispatchEvent(new CustomEvent('perfil-click', {
        detail: { nombre: this.state.nombre },
        bubbles: true,
        composed: true
      }));
    });
  }

  updateView() {
    const nombreSpan = this.shadowRoot.querySelector('.nombre');
    if (nombreSpan) {
      nombreSpan.textContent = this.state.nombre;
    }
  }
}

customElements.define(PerfilHeader.is, PerfilHeader);
