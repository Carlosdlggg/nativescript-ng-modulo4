import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptHttpClientModule, NativeScriptModule, registerElement } from '@nativescript/angular'
import { NativeScriptUISideDrawerModule } from 'nativescript-ui-sidedrawer/angular'
import { StoreModule } from '@ngrx/store'

import { AppRoutingModule } from './app-routing.module'
import { AppComponent } from './app.component'
import { NoticiasService } from './domain/noticias.service'
import { NoticiasApiService } from './domain/noticias-api.service'
import { UsuarioService } from './domain/usuario.service'
import { FirebaseService } from './domain/firebase.service'
import { noticiasReducer } from './redux/noticias.reducer'

// Registro del componente del plugin pull to refresh para usarlo en las vistas
registerElement('PullToRefresh', () => require('@nativescript-community/ui-pulltorefresh').PullToRefresh)

@NgModule({
  bootstrap: [AppComponent],
  imports: [
    AppRoutingModule,
    NativeScriptModule,
    NativeScriptHttpClientModule,
    NativeScriptUISideDrawerModule,
    // Store de Redux (NgRx) con el estado de favoritos y "leer ahora"
    StoreModule.forRoot({ noticias: noticiasReducer }),
  ],
  declarations: [AppComponent],
  // Services registrados a nivel global (una instancia para toda la app)
  providers: [NoticiasService, NoticiasApiService, UsuarioService, FirebaseService],
  schemas: [NO_ERRORS_SCHEMA],
})
export class AppModule {}
