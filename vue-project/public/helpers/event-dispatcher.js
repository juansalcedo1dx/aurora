// helpers/event-dispatcher.js
export class EventDispatcher {
    constructor(element) {
      this.element = element;
    }
  
    emit(name, detail = {}, options = {}) {
      const event = new CustomEvent(name, {
        detail,
        bubbles: options.bubbles ?? true,
        composed: options.composed ?? true,
        cancelable: options.cancelable ?? false,
      });
      this.element.dispatchEvent(event);
    }
  }
  