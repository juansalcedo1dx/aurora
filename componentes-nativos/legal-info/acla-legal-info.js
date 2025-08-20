customElements.define('legal-info', class extends HTMLElement {
  async connectedCallback() {
    const root = this.shadowRoot || this.attachShadow({ mode: 'open' });

    // Cargar template externo
    const templateURL = this.getAttribute('template-url');
    const templateHTML = await fetch(templateURL).then(res => res.text());
    root.innerHTML = templateHTML;

    // Cargar estilos estructurales
    const estructuralURL = this.getAttribute('estructural-url');
    if (estructuralURL) {
      const estructuralCSS = await fetch(estructuralURL).then(res => res.text());
      const style = document.createElement('style');
      style.textContent = estructuralCSS;
      root.appendChild(style);
    }

    // Cargar estilos visuales
    const visualURL = this.getAttribute('visual-url');
    if (visualURL) {
      const visualCSS = await fetch(visualURL).then(res => res.text());
      const style = document.createElement('style');
      style.textContent = visualCSS;
      root.appendChild(style);
    }

    // Listeners deterministas
    root.querySelectorAll('.legal-link').forEach(el => {
      el.addEventListener('click', () => {
        const nombreLegal = el.dataset.nombre;
        const url = el.dataset.url;
        this.dispatchEvent(new CustomEvent('legal-link-click', {
          bubbles: true,
          composed: true,
          detail: { nombreLegal, url }
        }));
      });
    });
  }
});
