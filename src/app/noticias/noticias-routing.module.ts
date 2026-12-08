import { NgModule } from '@angular/core'
import { Routes } from '@angular/router'
import { NativeScriptRouterModule } from '@nativescript/angular'

import { NoticiasListadoComponent } from './noticias-listado/noticias-listado.component'
import { NoticiaDetalleComponent } from './noticia-detalle/noticia-detalle.component'

// Submódulo de ruteo propio del módulo Noticias (forChild)
const routes: Routes = [
  { path: '', component: NoticiasListadoComponent },
  { path: 'detalle/:id', component: NoticiaDetalleComponent },
]

@NgModule({
  imports: [NativeScriptRouterModule.forChild(routes)],
  exports: [NativeScriptRouterModule],
})
export class NoticiasRoutingModule {}
