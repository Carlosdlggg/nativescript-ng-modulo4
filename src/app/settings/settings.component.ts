import { Component, OnInit } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application, Page } from '@nativescript/core'

import { UsuarioService } from '~/app/domain/usuario.service'
import { config } from '~/app/config'

@Component({
  standalone: false,
  selector: 'Settings',
  templateUrl: './settings.component.html',
})
export class SettingsComponent implements OnInit {
  nombreUsuario = ''
  apiUrl = config.apiUrl

  constructor(private usuarioService: UsuarioService, private routerExtensions: RouterExtensions, private page: Page) {}

  ngOnInit(): void {
    this.leerUsuario()
    // Al regresar de la pantalla de edición se vuelve a leer el valor persistido
    this.page.on(Page.navigatingToEvent, () => this.leerUsuario())
  }

  // Lectura persistente del nombre de usuario (ApplicationSettings)
  private leerUsuario(): void {
    this.nombreUsuario = this.usuarioService.obtenerNombre()
  }

  onEditar(): void {
    this.routerExtensions.navigate(['/settings/editar'], { transition: { name: 'slide' } })
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
