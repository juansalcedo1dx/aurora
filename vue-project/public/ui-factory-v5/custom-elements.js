// src/ui-factory/custom-elements.js

class ColorPickerCE extends HTMLElement {
    connectedCallback() {
      this.innerHTML = `
        <div style="padding: 10px; background-color: #f0f0f0; border: 1px solid #ccc; text-align: center;">
          <h3>Color Picker CE</h3>
          <input type="color" value="#007bff">
        </div>
      `;
    }
  }
  
  class ButtonCE extends HTMLElement {
    connectedCallback() {
      this.innerHTML = `
        <div style="padding: 10px; background-color: #e9ecef; border: 1px solid #ccc; text-align: center;">
          <h3>Button CE</h3>
          <button>Click Me</button>
        </div>
      `;
    }
  }
  
  class TextDisplayCE extends HTMLElement {
    connectedCallback() {
      this.innerHTML = `
        <div style="padding: 10px; background-color: #e2f0d9; border: 1px solid #ccc; text-align: center;">
          <h3>Text Display CE</h3>
          <p>Este es un texto de ejemplo.</p>
        </div>
      `;
    }
  }
  
  customElements.define('ce-color-picker', ColorPickerCE);
  customElements.define('ce-button', ButtonCE);
  customElements.define('ce-text-display', TextDisplayCE);
  
  console.log('Custom Elements registrados.');