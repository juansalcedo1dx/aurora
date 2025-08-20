import { defineStore } from 'pinia';

export const useFormularioStore = defineStore('formularioStore', {
  state: () => ({
    datosEnviados: null,
    enviando: false,
    error: null,
  }),
  actions: {
    // 🟢 Acción modificada para simular el envío de datos
    async enviarDatosABD(payload) {
      this.enviando = true;
      this.error = null;
      try {
        // Simulamos una espera de 1 segundo para imitar una petición de red
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Los datos se guardan directamente en el estado
        this.datosEnviados = payload;
        console.log('Datos recibidos y guardados en Pinia:', this.datosEnviados);

      } catch (e) {
        // En caso de error, puedes manejarlo aquí
        this.error = 'Ocurrió un error simulado.';
        console.error('Error simulado:', e);
      } finally {
        this.enviando = false;
      }
    }
  }
});