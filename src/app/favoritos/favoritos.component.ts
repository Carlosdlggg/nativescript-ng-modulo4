import { Component } from '@angular/core'
import { Store } from '@ngrx/store'
import { Observable } from 'rxjs'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application } from '@nativescript/core'

import { Noticia } from '~/app/domain/noticias.service'
import { AppState, selectFavoritos } from '~/app/redux/app.state'
import { leerAhora, quitarFavorito } from '~/app/redux/noticias.actions'
import { mostrarToast } from '~/app/shared/toast'

@Component({
  standalone: false,
  selector: 'Favoritos',
  templateUrl: './favoritos.component.html',
})
export class FavoritosComponent {
  // Los favoritos se leen del store de Redux
  favoritos$: Observable<Noticia[]>

  constructor(private store: Store<AppState>) {
    this.favoritos$ = this.store.select(selectFavoritos)
  }

  // "Leer ahora": despacha un action al store de Redux
  onLeerAhora(noticia: Noticia): void {
    this.store.dispatch(leerAhora({ noticia }))
    mostrarToast(`"${noticia.titulo}" agregada a Leer ahora (ver Inicio)`)
  }

  onQuitar(noticia: Noticia): void {
    this.store.dispatch(quitarFavorito({ id: noticia.id }))
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
