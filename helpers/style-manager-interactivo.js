export class StyleManager {
  #shadowRoot;
  #managedLinks = new Set(); // Almacena todos los <link> agregados por este manager

  constructor(shadowRoot) {
    if (!shadowRoot || typeof shadowRoot.appendChild !== 'function') {
      throw new Error('StyleManager: Se requiere un ShadowRoot válido.');
    }
    this.#shadowRoot = shadowRoot;
  }

  /**
   * Limpia todos los estilos previamente aplicados por este StyleManager.
   */
  async clearStyles() {
    for (const link of this.#managedLinks) {
      if (link.parentNode === this.#shadowRoot) {
        this.#shadowRoot.removeChild(link);
      }
    }
    this.#managedLinks.clear();
  }

  /**
   * Aplica una hoja de estilos externa, agregándola sin remover otras previamente aplicadas.
   * @param {string} url URL del archivo CSS.
   */
  async applyStyle(url) {
    const trimmedUrl = url?.trim();
    if (!trimmedUrl) return;

    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = trimmedUrl;

    link.onload = () => {
      this.#managedLinks.add(link);
      // console.log(`[StyleManager] Estilo cargado: ${link.href}`);
    };

    link.onerror = () => {
      console.warn(`[StyleManager] Error al cargar hoja de estilo: ${link.href}`);
      if (link.parentNode === this.#shadowRoot) {
        this.#shadowRoot.removeChild(link);
      }
    };

    this.#shadowRoot.appendChild(link);
  }
}
