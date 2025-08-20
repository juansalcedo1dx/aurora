// La clase ProductCardCE se define como un Web Component clásico
class ProductCardCE extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
    }
  
    connectedCallback() {
      this.shadowRoot.innerHTML = `
        <style>
          article { padding: 1rem; border: 1px solid #ccc; margin-bottom: 1rem; }
        </style>
        <article>
          <h3>Product Title</h3>
          <button id="add-btn">Add to Cart</button>
        </article>
      `;
  
      this.shadowRoot.querySelector('#add-btn').addEventListener('click', () => {
        this.dispatchEvent(new CustomEvent('add-to-cart', { bubbles: true, detail: { id: 1, name: 'Test Product' } }));
      });
    }
  }
  
// Aquí se define el Web Component y se le asigna una etiqueta
customElements.define('product-card-ce', ProductCardCE);
  
