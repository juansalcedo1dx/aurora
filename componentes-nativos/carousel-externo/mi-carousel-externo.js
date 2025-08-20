// partes/mi-carousel-externo.js
import { BaseElemento } from '../../bases/base-elemento-interactivo.js';

export class MiCarousel extends BaseElemento {
  constructor() {
    super({ actual: 0, imagenes: [] });
  }

  static get observedAttributes() {
    return ['template-url', 'stylesheet-url'];
  }

  connectedCallback() {
    // Puede usarse para inicializaciones futuras si se requiere
  }

  set data(imagenes) {
    if (Array.isArray(imagenes) && imagenes.length > 0) {
      this.state.imagenes = imagenes;
      this.state.actual = 0;
      this.updateView();
    }
  }

  get data() {
    return this.state.imagenes;
  }

  updateView() {
    const { imagenes } = this.state;
    const root = this.shadowRoot;
    if (!root || imagenes.length === 0) return;

    const slidesContainer = root.querySelector('.slides');
    const navContainer = root.querySelector('.nav');
    const radiosContainer = root.querySelector('.radios');

    if (!slidesContainer || !navContainer || !radiosContainer) return;

    // Limpiar contenido anterior
    slidesContainer.innerHTML = '';
    navContainer.innerHTML = '';
    radiosContainer.innerHTML = '';

    // Generar nuevos slides, radios e indicadores
    imagenes.forEach((img, index) => {
      // Slide
      const slide = document.createElement('div');
      slide.className = 'slide';
      slide.style.backgroundImage = `url(${img.url})`;
      slide.style.backgroundSize = 'cover';
      slide.style.backgroundPosition = 'center';
      slidesContainer.appendChild(slide);

      // Radio input
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'carousel';
      radio.id = `slide${index + 1}`;
      if (index === 0) radio.checked = true;
      radiosContainer.appendChild(radio);

      // Label nav
      const label = document.createElement('label');
      label.setAttribute('for', `slide${index + 1}`);
      navContainer.appendChild(label);

      // Listener
      radio.addEventListener('change', () => {
        if (radio.checked) {
          this.state.actual = index;
          this.dispatchEvent(new CustomEvent('imagen-cambiada', {
            detail: { actual: index, imagen: img },
            bubbles: true,
            composed: true,
          }));
        }
      });
    });
  }

  attachLogic() {
    // Toda la lógica está integrada en updateView()
  }
}

customElements.define('mi-carousel', MiCarousel);
