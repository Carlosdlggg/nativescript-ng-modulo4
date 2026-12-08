import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule, NativeScriptFormsModule } from '@nativescript/angular'

import { NoticiasRoutingModule } from './noticias-routing.module'
import { NoticiasListadoComponent } from './noticias-listado/noticias-listado.component'
import { NoticiaDetalleComponent } from './noticia-detalle/noticia-detalle.component'

// Nuevo módulo de feature (cargado con lazy loading desde app-routing)
@NgModule({
  imports: [NativeScriptCommonModule, NativeScriptFormsModule, NoticiasRoutingModule],
  declarations: [NoticiasListadoComponent, NoticiaDetalleComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class NoticiasModule {}
