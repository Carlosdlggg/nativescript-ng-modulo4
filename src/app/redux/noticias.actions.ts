import { createAction, props } from '@ngrx/store'
import { Noticia } from '~/app/domain/noticias.service'

export const agregarFavorito = createAction('[Noticias] Agregar favorito', props<{ noticia: Noticia }>())
export const quitarFavorito = createAction('[Noticias] Quitar favorito', props<{ id: number }>())
export const leerAhora = createAction('[Favoritos] Leer ahora', props<{ noticia: Noticia }>())
