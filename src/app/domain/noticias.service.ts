import { Injectable } from '@angular/core'

export interface Noticia {
  id: number
  titulo: string
  resumen: string
  categoria: string
}

/**
 * Servicio global de noticias.
 * Se registra en `providers` de AppModule, por lo que existe una sola
 * instancia compartida por toda la app (inyección de dependencias global).
 */
@Injectable()
export class NoticiasService {
  readonly categorias = ['Tecnología', 'Desarrollo', 'UI', 'Estilos', 'General']

  private noticias: Noticia[] = [
    { id: 1, titulo: 'NativeScript 9 disponible', resumen: 'Nueva versión del framework con mejoras de rendimiento.', categoria: 'Tecnología' },
    { id: 2, titulo: 'Angular en mobile', resumen: 'Cómo reutilizar componentes Angular en apps nativas.', categoria: 'Desarrollo' },
    { id: 3, titulo: 'Side Drawer', resumen: 'Navegación lateral con RadSideDrawer y rutas modulares.', categoria: 'UI' },
    { id: 4, titulo: 'Estilos por plataforma', resumen: 'Archivos .android.css y .ios.css para personalizar cada SO.', categoria: 'Estilos' },
    { id: 5, titulo: 'ListView y FlexboxLayout', resumen: 'Plantillas anidadas para listados eficientes.', categoria: 'UI' },
    { id: 6, titulo: 'Animaciones en NativeScript', resumen: 'Rotar, escalar y cambiar color de vistas con animate().', categoria: 'UI' },
  ]

  private titulosAleatorios = [
    'Nuevo plugin de la comunidad',
    'Tips de rendimiento en ListView',
    'Formularios con validadores propios',
    'Gestos: doubleTap y longPress',
    'Splash screen personalizado',
    'Two way binding con ngModel',
  ]

  buscarTodas(): Noticia[] {
    return this.noticias
  }

  buscar(termino: string): Noticia[] {
    const t = (termino || '').trim().toLowerCase()
    if (!t) {
      return [...this.noticias]
    }
    return this.noticias.filter(
      (n) => n.titulo.toLowerCase().includes(t) || n.categoria.toLowerCase().includes(t),
    )
  }

  buscarPorId(id: number): Noticia | undefined {
    return this.noticias.find((n) => n.id === id)
  }

  agregar(titulo: string): void {
    const id = this.siguienteId()
    this.noticias.push({ id, titulo, resumen: 'Noticia agregada desde la app.', categoria: 'General' })
  }

  /** Agrega una noticia aleatoria (usada por el pull to refresh). */
  agregarAleatoria(): Noticia {
    const titulo = this.titulosAleatorios[Math.floor(Math.random() * this.titulosAleatorios.length)]
    const categoria = this.categorias[Math.floor(Math.random() * this.categorias.length)]
    const noticia: Noticia = {
      id: this.siguienteId(),
      titulo,
      resumen: 'Noticia generada al deslizar hacia abajo (pull to refresh).',
      categoria,
    }
    this.noticias.unshift(noticia)
    return noticia
  }

  cambiarCategoria(id: number, categoria: string): void {
    const noticia = this.buscarPorId(id)
    if (noticia) {
      noticia.categoria = categoria
    }
  }

  private siguienteId(): number {
    return this.noticias.reduce((max, n) => Math.max(max, n.id), 0) + 1
  }
}
