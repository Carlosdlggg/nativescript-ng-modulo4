import { Component, ElementRef, OnInit, ViewChild } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application, Color, Dialogs, ItemEventData, View } from '@nativescript/core'
import { PullToRefresh } from '@nativescript-community/ui-pulltorefresh'

import { Store } from '@ngrx/store'

import { Noticia, NoticiasService } from '~/app/domain/noticias.service'
import { NoticiasApiService } from '~/app/domain/noticias-api.service'
import { AppState } from '~/app/redux/app.state'
import { agregarFavorito } from '~/app/redux/noticias.actions'
import { mostrarToast } from '~/app/shared/toast'

@Component({
  standalone: false,
  selector: 'Search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css'],
})
export class SearchComponent implements OnInit {
  // Two way binding con [(ngModel)] en el formulario de búsqueda
  termino = ''
  resultados: Noticia[] = []

  @ViewChild('iconoBuscar', { static: false }) iconoBuscar: ElementRef
  @ViewChild('iconoHeader', { static: false }) iconoHeader: ElementRef

  cargando = false

  constructor(
    private noticiasService: NoticiasService,
    private noticiasApi: NoticiasApiService,
    private store: Store<AppState>,
    private routerExtensions: RouterExtensions,
  ) {}

  ngOnInit(): void {
    this.consultarApi('')
  }

  onBuscar(valido: boolean): void {
    this.animarIconoBuscar()
    if (!valido) {
      mostrarToast('Escribe al menos 3 caracteres')
      return
    }
    this.consultarApi(this.termino, true)
  }

  // La solicitud http la hace el service; el componente solo se suscribe al resultado
  private consultarApi(termino: string, avisar = false, alTerminar?: () => void): void {
    this.cargando = true
    this.noticiasApi.buscar(termino).subscribe({
      next: (resultado) => {
        this.resultados = resultado
        this.cargando = false
        if (avisar) {
          mostrarToast(`Se encontraron ${resultado.length} noticias`)
        }
        alTerminar && alTerminar()
      },
      error: (err) => {
        this.cargando = false
        // Si la API no responde se usan los datos locales como respaldo
        this.resultados = this.noticiasService.buscar(termino)
        mostrarToast('No se pudo conectar con la API, revisa la URL de Ngrok en config.ts')
        console.log('Error API', err && err.message)
        alTerminar && alTerminar()
      },
    })
  }

  // Ícono de favorito: despacha la acción al store de Redux
  onFavorito(noticia: Noticia): void {
    this.store.dispatch(agregarFavorito({ noticia }))
    mostrarToast(`"${noticia.titulo}" agregada a favoritos`)
  }

  // Navegación del listado a la vista de detalle con RouterExtensions.navigate
  onItemTap(event: any): void {
    const args = <ItemEventData>event
    const noticia = this.resultados[args.index]
    this.routerExtensions.navigate(['/noticias/detalle', noticia.id], {
      transition: { name: 'slide' },
    })
  }

  // Pull to refresh: vuelve a consultar la API
  onPullToRefresh(args: any): void {
    const pullRefresh = <PullToRefresh>args.object
    this.consultarApi(this.termino, true, () => (pullRefresh.refreshing = false))
  }

  // Diálogo de tipo "action" que modifica el atributo categoria del objeto
  onCambiarCategoria(noticia: Noticia): void {
    Dialogs.action({
      title: `Categoría de "${noticia.titulo}"`,
      cancelButtonText: 'Cancelar',
      actions: this.noticiasService.categorias,
    }).then((resultado) => {
      if (resultado && resultado !== 'Cancelar') {
        noticia.categoria = resultado
        this.resultados = [...this.resultados]
        mostrarToast(`Categoría cambiada a ${resultado}`)
      }
    })
  }

  // Gesto doble tap sobre el ícono del encabezado: ordena la lista de la A a la Z
  onDoubleTapHeader(): void {
    this.resultados = [...this.resultados].sort((a, b) => a.titulo.localeCompare(b.titulo))
    this.animarIconoHeader()
    mostrarToast('Lista ordenada de la A a la Z')
  }

  // Gesto long press sobre el ícono del encabezado: limpia la búsqueda
  onLongPressHeader(): void {
    this.termino = ''
    this.consultarApi('')
    this.animarIconoHeader()
    mostrarToast('Búsqueda reiniciada')
  }

  // Animación: rotación del ícono de búsqueda
  private animarIconoBuscar(): void {
    const icono = <View>this.iconoBuscar.nativeElement
    icono.rotate = 0
    icono.animate({ rotate: 360, duration: 600 })
  }

  // Animación: cambio de color y escala del ícono del encabezado
  private animarIconoHeader(): void {
    const icono = <View>this.iconoHeader.nativeElement
    icono
      .animate({ backgroundColor: new Color('#ff9800'), scale: { x: 1.3, y: 1.3 }, duration: 300 })
      .then(() => icono.animate({ backgroundColor: new Color('#007aff'), scale: { x: 1, y: 1 }, duration: 300 }))
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
