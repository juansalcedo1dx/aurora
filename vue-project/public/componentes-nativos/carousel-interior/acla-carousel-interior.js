// 🔹 Datos definidos fuera del CE
const imagenesCarousel = [
    {
      src: 'https://images.pexels.com/photos/19474876/pexels-photo-19474876.jpeg',
      alt: 'Carrusel nocturno'
    },
    {
      src: 'https://images.pexels.com/photos/17658262/pexels-photo-17658262.jpeg',
      alt: 'Carrusel en feria'
    },
    {
      src: 'https://images.pexels.com/photos/17658261/pexels-photo-17658261.jpeg',
      alt: 'Carrusel antiguo'
    }
  ];
  
  import { BaseElemento } from '../../bases/base-elemento-interactivo.js';
  
  export class CarouselImagen extends BaseElemento {
    static get is() {
      return 'carousel-imagen';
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
      const container = this.shadowRoot.querySelector('.carousel');
      const controls = this.shadowRoot.querySelector('.controls');
  
      if (!container || !controls) {
        console.warn('[carousel-imagen] Elementos .carousel o .controls no encontrados');
        return;
      }
  
      // 🔹 Solo creación de elementos visuales
      imagenesCarousel.forEach((imgData, index) => {
        const slide = document.createElement('div');
        slide.classList.add('slide');
        if (index === 0) slide.classList.add('active');
  
        const img = document.createElement('img');
        img.src = imgData.src;
        img.alt = imgData.alt;
  
        slide.appendChild(img);
        container.insertBefore(slide, controls);
      });
  
      const slides = container.querySelectorAll('.slide');
      const nextBtn = container.querySelector('.next-btn');
      const prevBtn = container.querySelector('.prev-btn');
  
      const showSlide = (index) => {
        slides.forEach((slide, i) => {
          slide.classList.toggle('active', i === index);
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
  
  customElements.define(CarouselImagen.is, CarouselImagen);
  