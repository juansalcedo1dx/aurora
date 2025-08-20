import { BaseElemento } from '../../bases/base-elemento-interactivo.js';

export class BotonResaltado extends BaseElemento {

  static get is() {
    return 'boton-resaltado';
  }

  static get observedAttributes() {
    return ['template-url', 'estructural-url', 'visual-url'];
  }

  constructor() {
    super();
  }



    
  attachLogic() {
    const boton = this.shadowRoot.querySelector('button');
    if (!boton) {
      console.warn('[boton-evento] ⚠️ No se encontró el <button> en el shadowRoot.');
      return;
    }

    boton.addEventListener('click', () => {
      console.log('[boton-evento] 🔘 Botón clickeado');
      this.dispatchEvent(new CustomEvent('boton-click', {
        detail: { mensaje: 'Se hizo clic en el botón del CE' },
        bubbles: true,
        composed: true
      }));
    });
  }

c
  updateView() {
    // Se puede usar this.state para reflejar cambios visuales si hiciera falta
  }

 
}

customElements.define(BotonResaltado.is, BotonResaltado);
