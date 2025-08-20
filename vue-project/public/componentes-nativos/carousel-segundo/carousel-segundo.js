// partes/carousel-segundo.js
import { BaseElemento } from '../../bases/base-elemento-interactivo.js';

export class CarouselSegundo extends BaseElemento {
  constructor() {
    super({ imagenes: [] });
  }

  static get observedAttributes() {
    return ['template-url', 'stylesheet-url'];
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
    const { imagenes } = this.state;
    if (!imagenes.length) return;

    imagenes.forEach((img, i) => {
      const contenedor = this.shadowRoot.querySelector(`#slide-${i + 1}`);
      if (!contenedor) return;

      // Limpia el contenido previo (mantiene div intacto)
      contenedor.innerHTML = '';

      const imagen = document.createElement('img');
      imagen.src = img.url;
      imagen.alt = img.alt || '';

      contenedor.appendChild(imagen);
    });

    // Opción: emitir evento por la primera imagen cargada
    this.dispatchEvent(new CustomEvent('imagen-cambiada', {
      detail: {
        actual: 0,
        imagen: imagenes[0] || null,
      },
      bubbles: true,
      composed: true,
    }));
  }

  attachLogic() {
    const slides = this.shadowRoot.querySelector('.slides');
    const { imagenes } = this.state;

    if (!slides || !imagenes.length) return;

    slides.addEventListener('scroll', () => {
      const index = Math.round(slides.scrollLeft / slides.clientWidth);
      const imagen = imagenes[index];

      if (imagen) {
        this.dispatchEvent(new CustomEvent('imagen-cambiada', {
          detail: { actual: index, imagen },
          bubbles: true,
          composed: true,
        }));
      }
    });
  }
}

customElements.define('carousel-segundo', CarouselSegundo);
