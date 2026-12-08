import { createReducer, on } from '@ngrx/store'
import { Noticia } from '~/app/domain/noticias.service'
import { agregarFavorito, leerAhora, quitarFavorito } from './noticias.actions'

export interface NoticiasState {
  favoritos: Noticia[]
  leerAhora: Noticia[]
}

export const estadoInicial: NoticiasState = {
  favoritos: [],
  leerAhora: [],
}

export const noticiasReducer = createReducer(
  estadoInicial,
  on(agregarFavorito, (state, { noticia }) =>
    state.favoritos.some((n) => n.id === noticia.id)
      ? state
      : { ...state, favoritos: [...state.favoritos, noticia] },
  ),
  on(quitarFavorito, (state, { id }) => ({
    ...state,
    favoritos: state.favoritos.filter((n) => n.id !== id),
  })),
  on(leerAhora, (state, { noticia }) =>
    state.leerAhora.some((n) => n.id === noticia.id)
      ? state
      : { ...state, leerAhora: [...state.leerAhora, noticia] },
  ),
)
