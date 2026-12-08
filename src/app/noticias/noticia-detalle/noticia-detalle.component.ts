import { Component, OnInit } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { RouterExtensions } from '@nativescript/angular'
import * as SocialShare from '@nativescript/social-share'

import { Noticia, NoticiasService } from '~/app/domain/noticias.service'
import { NoticiasApiService } from '~/app/domain/noticias-api.service'

@Component({
  standalone: false,
  selector: 'NoticiaDetalle',
  templateUrl: './noticia-detalle.component.html',
})
export class NoticiaDetalleComponent implements OnInit {
  noticia: Noticia | undefined

  constructor(
    private route: ActivatedRoute,
    private noticiasService: NoticiasService,
    private noticiasApi: NoticiasApiService,
    private routerExtensions: RouterExtensions,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'))
    // Primero busca en los resultados de la API; si no, en los datos locales
    this.noticia = this.noticiasApi.buscarEnCache(id) || this.noticiasService.buscarPorId(id)
  }

  // Social share (texto): comparte la noticia
  onCompartir(): void {
    if (this.noticia) {
      SocialShare.shareText(`${this.noticia.titulo}\n\n${this.noticia.resumen}`, this.noticia.titulo)
    }
  }

  onRegresar(): void {
    this.routerExtensions.back()
  }
}
