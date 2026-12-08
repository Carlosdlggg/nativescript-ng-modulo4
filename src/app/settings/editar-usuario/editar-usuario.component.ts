import { Component, OnInit } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'

import { UsuarioService } from '~/app/domain/usuario.service'
import { mostrarToast } from '~/app/shared/toast'

@Component({
  standalone: false,
  selector: 'EditarUsuario',
  templateUrl: './editar-usuario.component.html',
})
export class EditarUsuarioComponent implements OnInit {
  nombre = ''

  constructor(private usuarioService: UsuarioService, private routerExtensions: RouterExtensions) {}

  ngOnInit(): void {
    this.nombre = this.usuarioService.obtenerNombre()
  }

  // Guarda el nombre de forma persistente con ApplicationSettings
  onGuardar(): void {
    if (this.nombre.trim().length < 3) {
      mostrarToast('El nombre debe tener al menos 3 caracteres')
      return
    }
    this.usuarioService.guardarNombre(this.nombre)
    mostrarToast('Nombre guardado')
    this.routerExtensions.back()
  }

  onCancelar(): void {
    this.routerExtensions.back()
  }
}
