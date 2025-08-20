class ProductCardCE extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    const products = [
      { id: 1, name: 'Test Product' },
      { id: 2, name: 'Advanced Widget' },
      { id: 3, name: 'Modular Gear' }
    ];

    const template = `
      <style>
        article { padding: 1rem; border: 1px solid #ccc; margin-bottom: 1rem; }
        button { margin-top: 0.5rem; }
      </style>
      ${products.map(p => `
        <article>
          <h3>${p.name}</h3>
          <button data-id="${p.id}" data-name="${p.name}">Add to Cart</button>
        </article>
      `).join('')}
    `;

    this.shadowRoot.innerHTML = template;

    this.shadowRoot.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = parseInt(btn.getAttribute('data-id'));
        const name = btn.getAttribute('data-name');
        this.dispatchEvent(new CustomEvent('add-to-cart', {
          bubbles: true,
          detail: { id, name }
        }));
      });
    });
  }
}

customElements.define('product-card-ce', ProductCardCE);
