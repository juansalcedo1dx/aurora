// CeFlat.js (mejorado para patrón agnóstico)
import { ReactiveState } from '../helpers/reactive-state.js';
import { EventDispatcher } from '../helpers/event-dispatcher.js';
import { StyleManager } from '../helpers/style-manager.js';
import { TemplateManager } from '../helpers/template-manager.js';
import { getTemplate } from '../helpers/template-loader.js';


export class CeFlat extends HTMLElement {
    static get observedAttributes() {
      return ['stylesheet-url', 'template-url'];
    }
  
    constructor(initialState = {}) {
      super();
      this.attachShadow({ mode: 'open' });
  
      this.state = new ReactiveState(this, initialState).getState();
      this.events = new EventDispatcher(this);
      this.styleManager = new StyleManager(this.shadowRoot);
  
      this._templateUrl = null;
      this._refs = {};
    }
  
    connectedCallback() {
      this.applyStyleFromAttribute();
  
      this.templateUrl = this.getAttribute('template-url');
      if (this.templateUrl) {
        this.render();
      }
    }
  
    attributeChangedCallback(name, oldValue, newValue) {
      if (name === 'stylesheet-url' && oldValue !== newValue) {
        this.applyStyleFromAttribute();
      }
  
      if (name === 'template-url' && oldValue !== newValue) {
        this._templateUrl = newValue;
        this.render();
      }
    }
  
    get templateUrl() {
      return this._templateUrl;
    }
  
    set templateUrl(value) {
      if (this._templateUrl !== value) {
        this._templateUrl = value;
        this.setAttribute('template-url', value);
      }
    }

    get stylesheetUrl() {
        return this.getAttribute('stylesheet-url');
      }
      
    set stylesheetUrl(value) {
        if (this.getAttribute('stylesheet-url') !== value) {
          this.setAttribute('stylesheet-url', value);
          this.applyStyleFromAttribute();
        }
      }
      
  
    applyStyleFromAttribute() {
      const url = this.getAttribute('stylesheet-url');
      if (url) {
        this.styleManager.applyStyle(url);
      }
    }
  
    async render() {
      if (!this._templateUrl) {
        console.warn('No se ha definido el atributo "template-url".');
        return;
      }
  
      try {
        const templateNode = await getTemplate(this._templateUrl);
        const htmlString = templateNode.innerHTML;
  
        this.shadowRoot.innerHTML = '';
        new TemplateManager(this.shadowRoot, htmlString);
  
        this.attachLogic();
        this.applyStyleFromAttribute();
        this.updateView();
      } catch (error) {
        console.error('Error al renderizar plantilla:', error);
        this.shadowRoot.innerHTML = `<p style="color:red;">Error al cargar la plantilla.</p>`;
      }
    }
  
    attachLogic() {
      // Hook para subclases
    }
  
    updateView() {
      // Hook para subclases
    }
  
    updateView(prop, value) {
      // Cada CE define su lógica personalizada (si desea)
    }
  }
  