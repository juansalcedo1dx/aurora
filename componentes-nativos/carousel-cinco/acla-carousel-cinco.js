// componentes/carousel-componente.js

import { BaseElemento } from '../../bases/base-elemento-interactivo.js';

export class CarouselComponente extends BaseElemento {
  static get is() {
    return 'carousel-componente';
  }

  static get observedAttributes() {
    return ['template-url', 'estructural-url', 'visual-url'];
  }

  constructor() {
    super();
    this.currentSlideIndex = 0;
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
    const slides = this.shadowRoot.querySelectorAll('.slide');
    const nextBtn = this.shadowRoot.querySelector('.next-btn');
    const prevBtn = this.shadowRoot.querySelector('.prev-btn');

    if (!slides.length || !nextBtn || !prevBtn) {
      console.warn('[carousel-componente] Elementos no encontrados en la plantilla');
      return;
    }

    const showSlide = (index) => {
      slides.forEach((slide, i) => {
        slide.style.display = i === index ? 'block' : 'none';
      });
    };

    showSlide(this.currentSlideIndex);

    nextBtn.addEventListener('click', () => {
      this.currentSlideIndex = (this.currentSlideIndex + 1) % slides.length;
      showSlide(this.currentSlideIndex);
    });

    prevBtn.addEventListener('click', () => {
      this.currentSlideIndex =
        (this.currentSlideIndex - 1 + slides.length) % slides.length;
      showSlide(this.currentSlideIndex);
    });
  }

  updateView(prop, value) {
    // reactividad opcional
  }
}

customElements.define(CarouselComponente.is, CarouselComponente);
