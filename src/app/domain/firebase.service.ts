import { Injectable } from '@angular/core'
import { firebase } from '@nativescript/firebase-core'
import '@nativescript/firebase-messaging'
import { BehaviorSubject } from 'rxjs'

import { mostrarToast } from '~/app/shared/toast'

/**
 * Integración con Firebase Cloud Messaging.
 * - Inicializa Firebase (usa App_Resources/Android/src/google-services.json del proyecto propio).
 * - Obtiene el token del dispositivo para enviar notificaciones desde la consola de Firebase.
 * - Muestra cada notificación entrante con un Toast.
 */
@Injectable()
export class FirebaseService {
  readonly token$ = new BehaviorSubject<string>('Obteniendo token...')

  async iniciar(): Promise<void> {
    try {
      await firebase().initializeApp()
      const messaging = firebase().messaging()

      await messaging.requestPermission()
      await messaging.registerDeviceForRemoteMessages()

      const token = await messaging.getToken()
      this.actualizarToken(token)

      messaging.onToken((nuevo) => this.actualizarToken(nuevo))

      // Notificaciones entrantes (app abierta): se muestran con un Toast
      messaging.onMessage((mensaje) => {
        const titulo = mensaje.notification?.title || 'Notificación'
        const cuerpo = mensaje.notification?.body || JSON.stringify(mensaje.data || {})
        mostrarToast(`${titulo}: ${cuerpo}`)
      })

      // Notificación tocada desde la bandeja del sistema
      messaging.onNotificationTap((mensaje) => {
        mostrarToast(`Abriste: ${mensaje.notification?.title || 'notificación'}`)
      })
    } catch (e) {
      console.log('Error al iniciar Firebase', e)
      this.token$.next('No se pudo obtener el token (revisa google-services.json)')
    }
  }

  private actualizarToken(token: string): void {
    // Se imprime en consola para copiarlo y enviar una notificación de prueba desde Firebase
    console.log('FIREBASE TOKEN:', token)
    this.token$.next(token)
  }
}
