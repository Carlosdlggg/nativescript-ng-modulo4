import { Injectable } from '@angular/core'
import { ApplicationSettings } from '@nativescript/core'

const CLAVE_USUARIO = 'nombreUsuario'

/** Lee y guarda el nombre de usuario de forma persistente con ApplicationSettings. */
@Injectable()
export class UsuarioService {
  obtenerNombre(): string {
    return ApplicationSettings.getString(CLAVE_USUARIO, 'Invitado')
  }

  guardarNombre(nombre: string): void {
    ApplicationSettings.setString(CLAVE_USUARIO, nombre.trim())
  }
}
