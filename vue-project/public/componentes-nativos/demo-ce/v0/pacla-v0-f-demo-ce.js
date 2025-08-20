// Este es el elemento externo, independiente de Vue
export class DemoCE extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `<button>Emitir evento</button>`;
    this.querySelector('button').addEventListener('click', () => {
      // 1. Cuando se hace clic, el Web Component emite un evento personalizado
      const evento = new CustomEvent('ce-evento', {
        detail: { id: 'ce-demo', mensaje: 'Evento CE La reputa que lo pario' },
        bubbles: true, // Esto permite que el evento "suba" y sea capturado por Vue
        composed: true // Útil para eventos que se originan en Shadow DOM, aunque aquí no se usa
      });
      this.dispatchEvent(evento);
    });
  }
}

// 2. Registramos el elemento personalizado en el navegador
customElements.define('demo-ce', DemoCE);