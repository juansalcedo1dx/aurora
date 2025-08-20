// La clase de nuestro formulario personalizado
export class FormularioCE extends HTMLElement {
    connectedCallback() {
      this.innerHTML = `
        <h3>Formulario Autónomo</h3>
        <form>
          <label for="nombre">Nombre:</label><br>
          <input type="text" id="nombre" name="nombre"><br><br>
          <label for="email">Email:</label><br>
          <input type="email" id="email" name="email"><br><br>
          <button type="submit">Enviar Datos</button>
        </form>
      `;
  
      const form = this.querySelector('form');
      form.addEventListener('submit', (event) => {
        // Previene el comportamiento por defecto de recargar la página
        event.preventDefault();
  
        const nombre = this.querySelector('#nombre').value;
        const email = this.querySelector('#email').value;
  
        // Crea el evento personalizado con los datos del formulario
        const evento = new CustomEvent('formulario-enviado', {
          detail: { nombre, email },
          bubbles: true
        });
  
        // Emite el evento
        this.dispatchEvent(evento);
      });
    }
  }
  
  // Registra el nuevo Web Component
  customElements.define('formulario-ce', FormularioCE);