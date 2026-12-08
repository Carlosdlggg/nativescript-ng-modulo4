import { Component, OnInit } from '@angular/core'
import { Store } from '@ngrx/store'
import { Observable } from 'rxjs'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application, Page } from '@nativescript/core'

import { Noticia } from '~/app/domain/noticias.service'
import { UsuarioService } from '~/app/domain/usuario.service'
import { AppState, selectLeerAhora } from '~/app/redux/app.state'

@Component({
  standalone: false,
  selector: 'Home',
  templateUrl: './home.component.html',
})
export class HomeComponent implements OnInit {
  nombreUsuario = ''
  // Listado reactivo: se actualiza solo cada vez que cambia el store (select de Redux)
  leerAhora$: Observable<Noticia[]>

  constructor(private store: Store<AppState>, private usuarioService: UsuarioService, private page: Page) {
    this.leerAhora$ = this.store.select(selectLeerAhora)
  }

  ngOnInit(): void {
    this.nombreUsuario = this.usuarioService.obtenerNombre()
    this.page.on(Page.navigatingToEvent, () => (this.nombreUsuario = this.usuarioService.obtenerNombre()))
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
