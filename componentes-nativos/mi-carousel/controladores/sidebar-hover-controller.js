// controladores/sidebar-hover-controller.js

export class SidebarHoverController {
  /**
   * @param {string|HTMLElement} target - Selector o instancia del CE <sidebar-hover-interactivo>
   */
  constructor(target) {
    this._sidebarEl = typeof target === 'string'
      ? document.querySelector(target)
      : target;

    this._sidebarNode = null;
    this._intentos = 0;
    this._MAX_INTENTOS = 20;
  }

  /**
   * Inicia la lógica de interacción
   */
  iniciar() {
    if (!this._sidebarEl) {
      console.warn('[sidebar-hover-interactivo] ❌ No se encontró el componente.');
      return;
    }

    this._esperarRenderizado().then(() => {
      this._inicializarEventos();
    });
  }

  /**
   * Espera hasta que #sidebar esté disponible en el shadowRoot
   */
  _esperarRenderizado() {
    return new Promise((resolve, reject) => {
      const intentar = () => {
        this._sidebarNode = this._sidebarEl.shadowRoot?.querySelector('#patrol');

        if (this._sidebarNode) {
          resolve();
        } else if (this._intentos++ < this._MAX_INTENTOS) {
          requestAnimationFrame(intentar);
        } else {
          console.warn('[sidebar-hover-interactivo] ❌ No se encontró #sidebar tras múltiples intentos');
          reject();
        }
      };

      intentar();
    });
  }

  /**
   * Conecta los eventos con cada item del sidebar
   */
  _inicializarEventos() {
    this._sidebarNode.querySelectorAll('[data-accion]').forEach(el => {
      el.addEventListener('click', e => {
        e.preventDefault();
        const accion = el.getAttribute('data-accion');
        this._manejarAccion(accion);
      });
    });
  }

  /**
   * Lógica según la acción seleccionada
   * @param {string} accion
   */
  _manejarAccion(accion) {
    console.log('🎯 Acción seleccionada desde sidebar:', accion);
    // Aquí puedes hacer más cosas, como:
    // - Navegar
    // - Modificar el contenido
    // - Emitir eventos
    // - Llamar métodos externos
  }

  destruir() {
    // En caso de necesitar limpieza futura
  }
}
