// helpers/style-manager.js (Flujo: Constructor -> Default, Connected -> Custom)
export class StyleManager {
    #shadowRoot;
    #managedLinkElement = null;

    constructor(shadowRoot) {
        if (!shadowRoot || typeof shadowRoot.appendChild !== 'function') {
            throw new Error('StyleManager: Se requiere un ShadowRoot válido.');
        }
        this.#shadowRoot = shadowRoot;
    }

    /**
     * Aplica una única hoja de estilos al Shadow DOM, reemplazando la anterior si existía.
     * @param {string | null} url La URL de la hoja de estilos a aplicar. Si es null, se remueve el estilo actual.
     */
    applyStyle(url) {
        // console.log(`[StyleManager] applyStyle llamado con URL: ${url} para host: ${this.#shadowRoot.host.id || this.#shadowRoot.host.tagName}`);

        // Remover el link anterior gestionado por esta instancia, si existe.
        if (this.#managedLinkElement && this.#managedLinkElement.parentNode === this.#shadowRoot) {
            // console.log(`[StyleManager] Removiendo link previo: ${this.#managedLinkElement.href}`);
            this.#shadowRoot.removeChild(this.#managedLinkElement);
            this.#managedLinkElement = null;
        }

        const effectiveUrl = url?.trim() || null;

        if (effectiveUrl) {
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = effectiveUrl; // El navegador resuelve la URL

            link.onload = () => {
                // console.log(`[StyleManager] ÉXITO al cargar: ${link.href} para host: ${this.#shadowRoot.host.id || this.#shadowRoot.host.tagName}`);
                this.#managedLinkElement = link; // Guardar el link que cargó exitosamente
            };

            link.onerror = () => {
                console.warn(`[StyleManager] ERROR al cargar hoja de estilos: ${link.href} para host: ${this.#shadowRoot.host.id || this.#shadowRoot.host.tagName}`);
                if (link.parentNode === this.#shadowRoot) { // Asegurarse que aún es hijo antes de remover
                    this.#shadowRoot.removeChild(link);
                }
                // Si el link que falló era el que teníamos como "gestionado", lo reseteamos.
                // Esto es importante para que un intento posterior con una URL válida (o la misma) pueda proceder.
                if (this.#managedLinkElement === link) {
                    this.#managedLinkElement = null;
                }
            };

            this.#shadowRoot.appendChild(link);
            // No se establece #managedLinkElement aquí, sino en onload.
            // Si se establece aquí, y luego hay un error, podría quedar una referencia a un link que no está en el DOM.
            // console.log(`[StyleManager] <link href="${link.href}"> añadido. Esperando carga.`);
        } else {
            // console.log(`[StyleManager] No se proporcionó URL o se pasó null. Estilo gestionado (si existía) removido.`);
        }
    }
}