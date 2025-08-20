customElements.define('idioma-selector', class extends HTMLElement {
  async connectedCallback() {
    const templateUrl = this.getAttribute('template-url');
    const estructuralUrl = this.getAttribute('estructural-url');
    const visualUrl = this.getAttribute('visual-url');

    const [html, estructuralCSS, visualCSS] = await Promise.all([
      fetch(templateUrl).then(r => r.text()),
      fetch(estructuralUrl).then(r => r.text()),
      fetch(visualUrl).then(r => r.text())
    ]);

    const shadow = this.attachShadow({ mode: 'open' });

    const styleEstructural = document.createElement('style');
    styleEstructural.textContent = estructuralCSS;

    const styleVisual = document.createElement('style');
    styleVisual.textContent = visualCSS;

    const wrapper = document.createElement('div');
    wrapper.innerHTML = html;

    shadow.appendChild(styleEstructural);
    shadow.appendChild(styleVisual);
    shadow.appendChild(wrapper);

    const select = shadow.querySelector('#idioma');
    select.addEventListener('change', e => {
      this.dispatchEvent(new CustomEvent('idioma-cambiado', {
        detail: { idioma: e.target.value },
        bubbles: true,
        composed: true
      }));
    });
  }
});
