// helpers/template-manager.js

export class TemplateManager {
    /**
     * @param {ShadowRoot|HTMLElement} root - Donde se inyectará el contenido.
     * @param {HTMLTemplateElement|string} template - Template a usar.
     */
    constructor(root, template) {
      if (!(root instanceof ShadowRoot || root instanceof HTMLElement)) {
        throw new Error('El destino debe ser un ShadowRoot o un HTMLElement');
      }
  
      this.root = root;
      this.template = this._resolveTemplate(template);
      this._render();
    }
  
    _resolveTemplate(template) {
      if (template instanceof HTMLTemplateElement) {
        return template;
      }
  
      if (typeof template === 'string') {
        const tmpl = document.createElement('template');
        tmpl.innerHTML = template.trim();
        return tmpl;
      }
  
      throw new Error('El template debe ser un <template> o un string HTML');
    }
  
    _render() {
      const content = this.template.content.cloneNode(true);
      this.root.appendChild(content);
    }
  }
  
  // Ejemplo de uso (NO dentro del helper):
  // const template = `<div class="card"><slot name="titulo"></slot><slot></slot></div>`;
  // new TemplateManager(this.shadowRoot, template);
  