import { NgModule } from '@angular/core'
import { Routes } from '@angular/router'
import { NativeScriptRouterModule } from '@nativescript/angular'

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  {
    path: 'home',
    loadChildren: () => import('~/app/home/home.module').then((m) => m.HomeModule),
  },
  {
    path: 'browse',
    loadChildren: () => import('~/app/browse/browse.module').then((m) => m.BrowseModule),
  },
  {
    path: 'search',
    loadChildren: () => import('~/app/search/search.module').then((m) => m.SearchModule),
  },
  {
    path: 'featured',
    loadChildren: () => import('~/app/featured/featured.module').then((m) => m.FeaturedModule),
  },
  {
    path: 'noticias',
    loadChildren: () => import('~/app/noticias/noticias.module').then((m) => m.NoticiasModule),
  },
  {
    path: 'favoritos',
    loadChildren: () => import('~/app/favoritos/favoritos.module').then((m) => m.FavoritosModule),
  },
  {
    path: 'nativos',
    loadChildren: () => import('~/app/nativos/nativos.module').then((m) => m.NativosModule),
  },
  {
    path: 'mapa',
    loadChildren: () => import('~/app/mapa/mapa.module').then((m) => m.MapaModule),
  },
  {
    path: 'settings',
    loadChildren: () => import('~/app/settings/settings.module').then((m) => m.SettingsModule),
  },
]

@NgModule({
  imports: [NativeScriptRouterModule.forRoot(routes)],
  exports: [NativeScriptRouterModule],
})
export class AppRoutingModule {}
