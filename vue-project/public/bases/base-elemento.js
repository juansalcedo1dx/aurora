// base/base-elemento-interactivo.js (mejorado para patrón agnóstico)
import { ReactiveState } from '../helpers/reactive-state.js';
import { EventDispatcher } from '../helpers/event-dispatcher.js';
import { StyleManager } from '../helpers/style-manager.js';
import { TemplateManager } from '../helpers/template-manager.js';
import { getTemplate } from '../helpers/template-loader.js';



export class BaseElemento extends HTMLElement {
    static get observedAttributes() {
        return ['template-url', ...super.observedAttributes];
      }
    
  constructor(initialState = {}) {
    super(initialState);
    this._templateUrl = null;
    this._refs = {};
    this.attachShadow({ mode: 'open' });
     // Helpers comunes
    this.state = new ReactiveState(this, initialState).getState();
    this.events = new EventDispatcher(this);
    this.styleManager = new StyleManager(this.shadowRoot);



   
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
  connectedCallback() {
   
    this.templateUrl = this.getAttribute('template-url');
    this.render();
  }
  
  attributeChangedCallback(name, oldValue, newValue) {
    super.attributeChangedCallback?.(name, oldValue, newValue);
    if (name === 'template-url' && oldValue !== newValue) {
      this._templateUrl = newValue;
      this.render();
    }
  }

    


  // Estilos externos desde atributo 'stylesheet-url'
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


  // Placeholder seguro
  updateView(prop, value) {
    // Cada CE define su lógica personalizada (si desea)
  }



 

 
}
