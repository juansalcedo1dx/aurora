// helpers/style-cache.js

export class StyleCache {
  #styleManager;
  #componentName;
  #loadedUrls = new Set();

  /**
   * NO USAR DIRECTAMENTE: usar createStyleCache() para instanciar.
   * @param {StyleManager} styleManager - Instancia de StyleManager.
   * @param {string} componentName - Nombre del componente (ej. "mi-boton-base").
   */
  constructor(styleManager, componentName) {
    if (!styleManager || !componentName) {
      throw new Error('StyleCache: se requiere StyleManager y componentName.');
    }

    this.#styleManager = styleManager;
    this.#componentName = componentName;
  }

  /**
   * Aplica el estilo dado por el atributo `stylesheet-url` o su fallback.
   * @param {string | null} url - URL desde `stylesheet-url`.
   */
  apply(url) {
    console.log(`[StyleCache] Intentando aplicar estilo: ${url}`);
    // resto igual
    const trimmedUrl = url?.trim() || null;

    const fallback = `../themes/${this.#componentName}.default.css`;

    if (trimmedUrl) {
      this.#tryApply(trimmedUrl)
        .catch(() => {
          console.warn(`[StyleCache] Fallback aplicado: ${fallback}`);
          this.#tryApply(fallback).catch(() => {
            console.error(`[StyleCache] FALLO también el fallback: ${fallback}`);
          });
        });
    } else {
      this.#tryApply(fallback).catch(() => {
        console.error(`[StyleCache] No se pudo aplicar estilo predeterminado: ${fallback}`);
      });
    }
  }

  async #tryApply(url) {
    console.log(`[StyleCache] Comprobando disponibilidad: ${url}`);
    // resto igual
    if (this.#loadedUrls.has(url)) {
      this.#styleManager.applyStyle(url);
      return;
    }

    const response = await fetch(url, { method: 'HEAD' });

    if (!response.ok) {
      throw new Error(`No se pudo cargar ${url}`);
    }

    this.#loadedUrls.add(url);
    this.#styleManager.applyStyle(url);
  }
}

/**
 * Fábrica async para crear una instancia de StyleCache.
 * @param {ShadowRoot} shadowRoot
 * @param {string} componentName
 * @returns {Promise<StyleCache>}
 */
export async function createStyleCache(shadowRoot, componentName) {
  const { StyleManager } = await import('./style-manager.js');
  const styleManager = new StyleManager(shadowRoot);
  return new StyleCache(styleManager, componentName);
}
