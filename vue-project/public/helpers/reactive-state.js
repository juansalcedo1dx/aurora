// helpers/reactive-state.js
export class ReactiveState {
  constructor(component, initialState = {}) {
    this.component = component;
    this.state = new Proxy(initialState, {
      set: (target, prop, value) => {
        const oldValue = target[prop];
        if (oldValue !== value) {
          target[prop] = value;

          // Prioriza updateView sobre render para evitar flashing
          if (typeof this.component.updateView === 'function') {
            this.component.updateView();
          } else if (typeof this.component.render === 'function') {
            this.component.render();
          }
        }
        return true;
      },
    });
  }

  getState() {
    return this.state;
  }
}
