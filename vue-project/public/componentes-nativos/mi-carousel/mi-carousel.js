import { BaseElemento } from '../../bases/base-elemento-interactivo.js';

export class MiCarousel extends BaseElemento {
  constructor() {
    super({ actual: 0, imagenes: [] });
  }

  set data(imagenes) {
    if (Array.isArray(imagenes)) {
      this.state.imagenes = imagenes;
      this.state.actual = 0;
      this.updateView();
    }
  }

  get data() {
    return this.state.imagenes;
  }

  updateView() {
    const { imagenes, actual } = this.state;
    const refs = this._refs;

    if (!refs.imagen || !imagenes.length) return;

    const img = imagenes[actual];
    refs.imagen.src = img.url;
    refs.imagen.alt = img.alt;
    refs.titulo.textContent = img.titulo;
    refs.descripcion.textContent = img.descripcion || '';
    refs.link.href = img.link;
    refs.link.textContent = 'Ver más';

    this.dispatchEvent(new CustomEvent('imagen-cambiada', {
      detail: { actual, imagen: img },
      bubbles: true,
      composed: true
    }));
  }

  attachLogic() {
    this._refs = {
      imagen: this.shadowRoot.querySelector('#img'),
      titulo: this.shadowRoot.querySelector('#titulo'),
      descripcion: this.shadowRoot.querySelector('#descripcion'),
      link: this.shadowRoot.querySelector('#link'),
      prevBtn: this.shadowRoot.querySelector('#prev'),
      nextBtn: this.shadowRoot.querySelector('#next'),
    };

    this._refs.prevBtn.addEventListener('click', () => this.prev());
    this._refs.nextBtn.addEventListener('click', () => this.next());
  }

  prev() {
    const total = this.state.imagenes.length;
    if (total === 0) return;
    this.state.actual = (this.state.actual - 1 + total) % total;
    this.updateView();
  }

  next() {
    const total = this.state.imagenes.length;
    if (total === 0) return;
    this.state.actual = (this.state.actual + 1) % total;
    this.updateView();
  }

  goTo(index) {
    if (index >= 0 && index < this.state.imagenes.length) {
      this.state.actual = index;
      this.updateView();
    }
  }
}

customElements.define('mi-carousel', MiCarousel);
