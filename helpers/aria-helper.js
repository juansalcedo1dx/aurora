// helpers/aria-helper.js
export class ARIAHelper {
    constructor(host, ariaConfig = {}) {
      this.host = host;
      this.ariaConfig = ariaConfig;
      this.applyAriaAttributes();
    }
  
    applyAriaAttributes() {
      for (const [key, value] of Object.entries(this.ariaConfig)) {
        const attrName = key === 'label' ? 'aria-label' : `aria-${key}`;
        const attrValue = typeof value === 'function' ? value() : value;
  
        if (attrValue != null) {
          this.host.setAttribute(attrName, attrValue);
        }
      }
    }
  
    update() {
      this.applyAriaAttributes();
    }
  }
  