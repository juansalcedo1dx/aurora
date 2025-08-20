// La clase de nuestro botón del carrito
export class AddToCartCE extends HTMLElement {
    connectedCallback() {
      this.innerHTML = `<button>Añadir al Carrito</button>`;
  
      // Atributos que se pueden pasar al componente desde el HTML
      const productId = this.getAttribute('product-id') || 'no-id';
      const productPrice = parseFloat(this.getAttribute('product-price')) || 0;
  
      this.querySelector('button').addEventListener('click', () => {
        // Crea y emite un evento con los datos del producto
        const evento = new CustomEvent('add-to-cart', {
          detail: { 
            id: productId, 
            price: productPrice,
            timestamp: Date.now() // Ejemplo de un dato extra
          },
          bubbles: true
        });
        this.dispatchEvent(evento);
      });
    }
  }
  
  // Registra el nuevo Web Component
  customElements.define('add-to-cart-ce', AddToCartCE);