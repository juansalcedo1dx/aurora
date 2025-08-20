import { useCeStore } from '@/stores/ceStore'

export function sincronizarErroresCE(motorCE) {
  const store = useCeStore()

  if (!motorCE || typeof motorCE.onError !== 'function') {
    throw new Error('❌ motorCE inválido o sin canal de errores')
  }

  motorCE.onError(({ id, mensaje }) => {
    if (!id || !mensaje) return
    store.registrarError(id, mensaje)
  })
}
