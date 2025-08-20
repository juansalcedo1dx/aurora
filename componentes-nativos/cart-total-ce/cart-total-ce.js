// La clase de nuestro componente de total del carrito
export class CartTotalCE extends HTMLElement {
    static get observedAttributes() {
      return ['total'];
    }
  
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this.shadowRoot.innerHTML = `
        <style>
          div {
            font-size: 1.5rem;
            font-weight: bold;
            color: #2c3e50;
          }
        </style>
        <div id="total-display">Total: $0.00</div>
      `;
      this.totalDisplay = this.shadowRoot.getElementById('total-display');
    }
  
    attributeChangedCallback(name, oldValue, newValue) {
      if (name === 'total') {
        const formattedTotal = parseFloat(newValue).toFixed(2);
        this.totalDisplay.textContent = `Total: $${formattedTotal}`;
      }
    }
  }
  
  // Registra el nuevo Web Component
  customElements.define('cart-total-ce', CartTotalCE);