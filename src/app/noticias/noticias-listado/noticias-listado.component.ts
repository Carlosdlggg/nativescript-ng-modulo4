import { Component, OnInit } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application, isAndroid } from '@nativescript/core'

import { Noticia, NoticiasService } from '~/app/domain/noticias.service'

@Component({
  standalone: false,
  selector: 'NoticiasListado',
  templateUrl: './noticias-listado.component.html',
  // Se resuelve a noticias-listado.component.android.css o .ios.css según la plataforma
  styleUrls: ['./noticias-listado.component.css'],
})
export class NoticiasListadoComponent implements OnInit {
  noticias: Noticia[] = []
  plataforma = 'iOS'
  nuevoTitulo = ''

  // El servicio llega por inyección de dependencias (instancia global de AppModule)
  constructor(private noticiasService: NoticiasService, private routerExtensions: RouterExtensions) {}

  ngOnInit(): void {
    this.noticias = this.noticiasService.buscarTodas()

    // Asignación que solo ocurre cuando la app corre en Android
    if (isAndroid) {
      this.plataforma = 'Android'
    }
  }

  onAgregar(): void {
    if (this.nuevoTitulo.trim()) {
      this.noticiasService.agregar(this.nuevoTitulo.trim())
      this.nuevoTitulo = ''
    }
  }

  onVerDetalle(id: number): void {
    this.routerExtensions.navigate(['/noticias/detalle', id], { transition: { name: 'slide' } })
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
