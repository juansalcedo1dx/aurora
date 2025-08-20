// La clase de nuestro selector de color
export class ColorPickerCE extends HTMLElement {
    connectedCallback() {
      this.innerHTML = `
        <style>
          .color-selector button {
            width: 50px;
            height: 50px;
            border: 1px solid #ccc;
            cursor: pointer;
            margin: 5px;
          }
        </style>
        <h3>Selector de Color</h3>
        <div class="color-selector">
          <button data-color="#FF5733" style="background-color: #FF5733;"></button>
          <button data-color="#33FF57" style="background-color: #33FF57;"></button>
          <button data-color="#5733FF" style="background-color: #5733FF;"></button>
        </div>
      `;
  
      // Escucha los clics en cualquier botón dentro del selector
      this.querySelectorAll('button').forEach(button => {
        button.addEventListener('click', () => {
          const selectedColor = button.dataset.color;
          // Crea y emite un evento con el color seleccionado
          const evento = new CustomEvent('color-selected', {
            detail: { color: selectedColor },
            bubbles: true
          });
          this.dispatchEvent(evento);
        });
      });
    }
  }
  
  // Registra el nuevo Web Component
  customElements.define('color-picker-ce', ColorPickerCE);