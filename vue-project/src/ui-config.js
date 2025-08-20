// ui-config.js
export const uiMap = {
    // Configuración del emisor
    'boton-carrito': {
      tag: 'add-to-cart-ce',
      filePath: '/componentes-nativos/add-to-cart-ce.js',
      eventName: 'add-to-cart',
      storeAction: 'cartStore.addItem'
    },
    'selector-color': {
      tag: 'color-picker-ce',
      filePath: '/componentes-nativos/color-picker-ce.js',
      eventName: 'color-selected',
      storeAction: 'colorStore.setColor'
    }
  };