export class AttributeSync {
    constructor(host, config = {}) {
      this.host = host;
      this.config = config;
  
      for (const [key, options] of Object.entries(config)) {
        const attrName = this._toKebabCase(key);
  
        Object.defineProperty(host, key, {
          get: () => {
            const attrValue = host.getAttribute(attrName);
            return this._coerceFromAttr(attrValue, options.type);
          },
          set: (value) => {
            const attrValue = this._coerceToAttr(value, options.type);
            if (options.reflect) {
              if (value === false || value == null) {
                host.removeAttribute(attrName);
              } else {
                host.setAttribute(attrName, attrValue);
              }
            }
          }
        });
  
        // Establecer valor por defecto si no está definido
        if (!host.hasAttribute(attrName) && 'default' in options) {
          host[key] = options.default;
        }
      }
    }
  
    _toKebabCase(str) {
      return str.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
    }
  
    _coerceFromAttr(attrValue, type) {
      if (type === Boolean) return attrValue !== null;
      if (type === Number) return Number(attrValue);
      if (type === Object || type === Array) {
        try {
          return JSON.parse(attrValue);
        } catch {
          return type === Object ? {} : [];
        }
      }
      return attrValue;
    }
  
    _coerceToAttr(value, type) {
      if (type === Boolean) return value ? '' : null;
      if (type === Object || type === Array) {
        return JSON.stringify(value);
      }
      return String(value);
    }
  }
  