// helpers/event-spy.js

const historialEventos = [];

export function activarEspiaEventos(...nombresEventos) {
  nombresEventos.forEach(nombre => {
    window.addEventListener(nombre, (evt) => {
      console.log(`🟡 Evento detectado: "${evt.type}"`);
      console.log(`↳ Emitido por:`, evt.target);
      console.log(`↳ Detalle:`, evt.detail);
      console.log('---');

      // Guardar en historial
      historialEventos.push({
        tipo: evt.type,
        emisor: evt.target,
        detalle: evt.detail,
        fecha: new Date(),
      });
    });
  });
}

export function verHistorialEventos() {
  console.table(historialEventos.map(({ tipo, emisor, detalle, fecha }) => ({
    Tipo: tipo,
    Emisor: emisor.tagName || emisor.nodeName,
    Detalle: JSON.stringify(detalle),
    Fecha: fecha.toLocaleString(),
  })));
}
