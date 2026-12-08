import { createFeatureSelector, createSelector } from '@ngrx/store'
import { NoticiasState } from './noticias.reducer'

export interface AppState {
  noticias: NoticiasState
}

export const selectNoticias = createFeatureSelector<NoticiasState>('noticias')
export const selectFavoritos = createSelector(selectNoticias, (s) => s.favoritos)
export const selectLeerAhora = createSelector(selectNoticias, (s) => s.leerAhora)
