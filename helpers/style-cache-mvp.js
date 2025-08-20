export class StyleCacheMVP {
    #styleManager;
    #componentName;
    #loadedUrls = new Set();
  
    constructor(styleManager, componentName) {
      if (!styleManager || !componentName) {
        throw new Error('StyleCacheMVP: se requiere StyleManager y componentName.');
      }
      this.#styleManager = styleManager;
      this.#componentName = componentName;
    }
  
    async apply(url) {
      console.log(`[StyleCacheMVP] Intentando aplicar estilo: ${url}`);
  
      const trimmedUrl = url?.trim() || null;
      const fallbackUrl = `../styles/${this.#componentName}.default.css`;
  
      try {
        if (trimmedUrl) {
          await this.#tryApply(trimmedUrl);
        } else {
          // Si no hay URL válida, usar fallback directamente
          await this.#tryApply(fallbackUrl);
        }
      } catch (e) {
        console.warn(`[StyleCacheMVP] Falló la URL inicial, intentando fallback: ${fallbackUrl}`);
        try {
          await this.#tryApply(fallbackUrl);
        } catch (e2) {
          console.error(`[StyleCacheMVP] FALLO también el fallback: ${fallbackUrl}`);
        }
      }
    }
  
    async #tryApply(url) {
      console.log(`[StyleCacheMVP] Comprobando disponibilidad: ${url}`);
  
      if (this.#loadedUrls.has(url)) {
        this.#styleManager.applyStyle(url);
        return;
      }
  
      const response = await fetch(url, { method: 'HEAD' });
      if (!response.ok) throw new Error(`No se pudo cargar ${url}`);
  
      this.#loadedUrls.add(url);
      this.#styleManager.applyStyle(url);
    }
  }
  
  export async function createStyleCacheMVP(shadowRoot, componentName) {
    const { StyleManager } = await import('./style-manager.js');
    const styleManager = new StyleManager(shadowRoot);
    return new StyleCacheMVP(styleManager, componentName);
  }
  