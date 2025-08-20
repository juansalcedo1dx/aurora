import { ReactiveState } from '../helpers/reactive-state.js';
import { EventDispatcher } from '../helpers/event-dispatcher.js';
import { StyleManager } from '../helpers/style-manager-interactivo.js';
import { TemplateManager } from '../helpers/template-manager.js';
import { getTemplate } from '../helpers/template-loader.js';

export class BaseElemento extends HTMLElement {
  static get observedAttributes() {
    return ['template-url', 'estructural-url', 'visual-url', 'stylesheet-url', ...super.observedAttributes];
  }

  constructor(initialState = {}) {
    super(initialState);
    this._templateUrl = null;
    this._estructuraUrl = null;
    this._visualUrl = null;

    this._refs = {};
    this.attachShadow({ mode: 'open' });

    // Helpers comunes
    this.state = new ReactiveState(this, initialState).getState();
    this.events = new EventDispatcher(this);
    this.styleManager = new StyleManager(this.shadowRoot);
  }

  // === Getters y setters ===

  get templateUrl() {
    return this._templateUrl;
  }

  set templateUrl(value) {
    if (this._templateUrl !== value) {
      this._templateUrl = value;
      this.setAttribute('template-url', value);
    }
  }

  get estructuraUrl() {
    return this._estructuraUrl;
  }

  set estructuraUrl(value) {
    if (this._estructuraUrl !== value) {
      this._estructuraUrl = value;
      this.setAttribute('estructural-url', value);
    }
  }

  get visualUrl() {
    return this._visualUrl;
  }

  set visualUrl(value) {
    if (this._visualUrl !== value) {
      this._visualUrl = value;
      this.setAttribute('visual-url', value);
    }
  }

  // === Ciclo de vida ===

  connectedCallback() {
    this.templateUrl = this.getAttribute('template-url');
    this.estructuraUrl = this.getAttribute('estructural-url');
    this.visualUrl = this.getAttribute('visual-url');

    this.render();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    super.attributeChangedCallback?.(name, oldValue, newValue);
    if (oldValue === newValue) return;

    switch (name) {
      case 'template-url':
        this._templateUrl = newValue;
        this.render();
        break;
      case 'estructural-url':
        this._estructuraUrl = newValue;
        this.applyStylesFromAttributes();
        break;
      case 'visual-url':
        this._visualUrl = newValue;
        this.applyStylesFromAttributes();
        break;
      case 'stylesheet-url':
        this.applyStylesFromAttributes();
        break;
    }
  }

  // === Aplicación de estilos múltiples ===

  async applyStylesFromAttributes() {
    await this.styleManager.clearStyles();

    // Orden: estructura → visual → stylesheet-url
    const estructura = this.getAttribute('estructural-url');
    const visual = this.getAttribute('visual-url');
    const general = this.getAttribute('stylesheet-url');

    if (estructura) await this.styleManager.applyStyle(estructura);
    if (visual) await this.styleManager.applyStyle(visual);

    // Compatibilidad con el antiguo atributo
    if (!estructura && !visual && general) {
      console.warn(`[BaseElemento] Usando 'stylesheet-url' en lugar de estilos separados.`);
      await this.styleManager.applyStyle(general);
    }
  }

  // === Renderizado principal ===

  async render() {
    if (!this._templateUrl) {
      console.warn('[BaseElemento] No se ha definido el atributo "template-url".');
      return;
    }

    try {
      const templateNode = await getTemplate(this._templateUrl);
      const htmlString = templateNode.innerHTML;

      this.shadowRoot.innerHTML = '';
      new TemplateManager(this.shadowRoot, htmlString);

      this.attachLogic();
      await this.applyStylesFromAttributes();
      this.updateView();

    } catch (error) {
      console.error('Error al renderizar plantilla:', error);
      this.shadowRoot.innerHTML = `<p style="color:red;">Error al cargar la plantilla.</p>`;
    }
  }

  // === Punto de extensión para lógica del componente ===

  updateView(prop, value) {
    // Cada CE define su lógica personalizada si lo desea
  }
}
