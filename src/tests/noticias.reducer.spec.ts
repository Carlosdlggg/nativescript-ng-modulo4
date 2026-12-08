// NgRx incluye injectables parcialmente compilados: se carga el compilador JIT para las pruebas
import '@angular/compiler'

import { estadoInicial, noticiasReducer, NoticiasState } from '~/app/redux/noticias.reducer'
import { agregarFavorito, leerAhora, quitarFavorito } from '~/app/redux/noticias.actions'
import { Noticia } from '~/app/domain/noticias.service'

const noticia1: Noticia = { id: 1, titulo: 'NativeScript 9', resumen: 'Resumen 1', categoria: 'Tecnología' }
const noticia2: Noticia = { id: 2, titulo: 'Redux con NgRx', resumen: 'Resumen 2', categoria: 'Desarrollo' }

describe('noticiasReducer', () => {
  it('devuelve el estado inicial ante una acción desconocida', () => {
    const estado = noticiasReducer(undefined, { type: '[Test] Acción desconocida' })
    expect(estado).toEqual(estadoInicial)
    expect(estado.favoritos.length).toBe(0)
    expect(estado.leerAhora.length).toBe(0)
  })

  describe('agregarFavorito', () => {
    it('agrega una noticia a favoritos', () => {
      const estado = noticiasReducer(estadoInicial, agregarFavorito({ noticia: noticia1 }))
      expect(estado.favoritos).toEqual([noticia1])
    })

    it('no duplica una noticia que ya es favorita', () => {
      let estado = noticiasReducer(estadoInicial, agregarFavorito({ noticia: noticia1 }))
      estado = noticiasReducer(estado, agregarFavorito({ noticia: noticia1 }))
      expect(estado.favoritos.length).toBe(1)
    })

    it('no modifica el estado anterior (inmutabilidad)', () => {
      const anterior: NoticiasState = { favoritos: [], leerAhora: [] }
      const nuevo = noticiasReducer(anterior, agregarFavorito({ noticia: noticia2 }))
      expect(anterior.favoritos.length).toBe(0)
      expect(nuevo).not.toBe(anterior)
    })
  })

  describe('quitarFavorito', () => {
    it('quita la noticia indicada de favoritos', () => {
      const inicial: NoticiasState = { favoritos: [noticia1, noticia2], leerAhora: [] }
      const estado = noticiasReducer(inicial, quitarFavorito({ id: 1 }))
      expect(estado.favoritos).toEqual([noticia2])
    })
  })

  describe('leerAhora', () => {
    it('agrega la noticia a la lista de leer ahora', () => {
      const estado = noticiasReducer(estadoInicial, leerAhora({ noticia: noticia2 }))
      expect(estado.leerAhora).toEqual([noticia2])
      expect(estado.favoritos.length).toBe(0)
    })

    it('no duplica una noticia en leer ahora', () => {
      let estado = noticiasReducer(estadoInicial, leerAhora({ noticia: noticia2 }))
      estado = noticiasReducer(estado, leerAhora({ noticia: noticia2 }))
      expect(estado.leerAhora.length).toBe(1)
    })
  })
})
