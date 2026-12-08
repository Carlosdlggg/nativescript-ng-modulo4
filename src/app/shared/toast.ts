import { ToastDuration, ToastPosition, Toasty } from '@triniwiz/nativescript-toasty'

/** Muestra un toast con el plugin nativescript-toasty. */
export function mostrarToast(texto: string): void {
  new Toasty({ text: texto, duration: ToastDuration.SHORT, position: ToastPosition.BOTTOM }).show()
}
