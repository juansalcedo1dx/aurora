export class MiCarouselController {
    /**
     * @param {string|HTMLElement} target - Selector o referencia al CE <mi-carousel>
     * @param {Array<Object>} data - Arreglo de objetos de imagen (mock o reales)
     */
    constructor(target, data = []) {
      this._carousel = typeof target === 'string'
        ? document.querySelector(target)
        : target;
  
      this._data = data;
      this._onImagenCambiada = this._onImagenCambiada.bind(this);
    }
  
    /**
     * Inicia la instancia del controlador y asigna los datos al CE
     */
    iniciar() {
      if (!this._carousel) {
        console.warn('[MiCarouselController] ❌ No se encontró el componente.');
        return;
      }
  
      this._carousel.data = this._data;
  
      this._carousel.addEventListener('imagen-cambiada', this._onImagenCambiada);
    }
  
    /**
     * Limpia listeners y recursos si se necesitara
     */
    destruir() {
      if (this._carousel) {
        this._carousel.removeEventListener('imagen-cambiada', this._onImagenCambiada);
      }
    }
  
    /**
     * Listener personalizado para el evento 'imagen-cambiada'
     * @param {CustomEvent} e
     */
    _onImagenCambiada(e) {
      console.log('🔁 Imagen cambiada:', e.detail);
    }
  
    /**
     * Permite actualizar los datos del carrusel en tiempo real
     * @param {Array<Object>} nuevosDatos
     */
    actualizarDatos(nuevosDatos) {
      this._data = nuevosDatos;
      if (this._carousel) {
        this._carousel.data = nuevosDatos;
      }
    }
  
    /**
     * Métodos de control de navegación del CE
     */
    irAlSiguiente() {
      this._carousel?.next?.();
    }
  
    irAlAnterior() {
      this._carousel?.prev?.();
    }
  
    irAIndice(indice) {
      this._carousel?.goTo?.(indice);
    }
  
    obtenerEstadoActual() {
      return this._carousel?.state?.actual ?? null;
    }
  }
  