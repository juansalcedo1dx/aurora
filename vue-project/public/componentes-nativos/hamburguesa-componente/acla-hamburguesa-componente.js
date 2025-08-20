// componentes/hamburguesa-componente.js

import { BaseElemento } from '../../bases/base-elemento-interactivo.js';

export class HamburguesaComponente extends BaseElemento {
  static get is() {
    return 'hamburguesa-componente';
  }

  static get observedAttributes() {
    return ['template-url', 'estructural-url', 'visual-url'];

  }

  constructor() {
    super();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === 'template-url') {
      console.log('📄 Template URL:', newValue);
    }
    if (name === 'estructural-url' || name === 'visual-url') {
      this.applyStylesFromAttributes();
    }
    super.attributeChangedCallback(name, oldValue, newValue);
  }

  connectedCallback() {
    super.connectedCallback();
    this.attachLogic();
  }

  attachLogic() {
    const menuBtn = this.shadowRoot.querySelector('.menu-btn');
    const closeBtn = this.shadowRoot.querySelector('.close-btn');
    const sidebar = this.shadowRoot.querySelector('.sidebar');

    if (menuBtn && closeBtn && sidebar) {
      menuBtn.addEventListener('click', () => {
        sidebar.classList.add('active');
      });

      closeBtn.addEventListener('click', () => {
        sidebar.classList.remove('active');
      });
    } else {
      console.warn('[hamburguesa-componente] Elementos no encontrados en la plantilla');
    }
  }

  updateView(prop, value) {
    // reactividad opcional
  }
}

customElements.define(HamburguesaComponente.is, HamburguesaComponente);
