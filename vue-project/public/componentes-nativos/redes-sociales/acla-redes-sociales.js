/* generado según patrón idioma-selector */
class RedesSociales extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
    }
  
    connectedCallback() {
      const templateUrl = this.getAttribute('template-url');
      const estructuralUrl = this.getAttribute('estructural-url');
      const visualUrl = this.getAttribute('visual-url');
  
      Promise.all([
        fetch(templateUrl).then(r => r.text()),
        fetch(estructuralUrl).then(r => r.text()),
        fetch(visualUrl).then(r => r.text())
      ]).then(([html, cssEstructural, cssVisual]) => {
        const style = `<style>${cssEstructural + cssVisual}</style>`;
        this.shadowRoot.innerHTML = style + html;
  
        this.shadowRoot.querySelectorAll('a[data-red]').forEach(a => {
          a.addEventListener('click', e => {
            e.preventDefault();
            const nombreRed = a.getAttribute('data-red');
            const url = a.getAttribute('href');
            this.dispatchEvent(new CustomEvent('red-social-click', {
              detail: { nombreRed, url },
              bubbles: true,
              composed: true
            }));
          });
        });
      });
    }
  }
  
  customElements.define('redes-sociales', RedesSociales);
  