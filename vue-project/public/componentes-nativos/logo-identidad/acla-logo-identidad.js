// componentes/logo-identidad.js

import { BaseElemento } from '../../bases/base-elemento-interactivo.js';

export class LogoIdentidad extends BaseElemento {
  static get is() {
    return 'logo-identidad';
  }

  static get observedAttributes() {
    return ['template-url', 'estructural-url', 'visual-url'];
  }

  constructor() {
    super();
  }

  attachLogic() {
    const logo = this.shadowRoot.querySelector('.logo');
    if (!logo) {
      console.warn('[logo-identidad] ⚠️ No se encontró el elemento .logo en el shadowRoot.');
      return;
    }

    logo.addEventListener('click', () => {
      console.log('[logo-identidad] 🖱️ Logo clickeado');
      this.dispatchEvent(new CustomEvent('logo-click', {
        detail: { mensaje: 'Se hizo clic en el logo' },
        bubbles: true,
        composed: true
      }));
    });
  }

  updateView() {
    // Aquí podrías usar this.state si el logo tuviera variantes dinámicas
  }
}

customElements.define(LogoIdentidad.is, LogoIdentidad);
