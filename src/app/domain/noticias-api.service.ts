import { Injectable } from '@angular/core'
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http'
import { Observable } from 'rxjs'
import { tap } from 'rxjs/operators'

import { config } from '~/app/config'
import { Noticia } from './noticias.service'

/**
 * Service encargado de la comunicación HTTP con la API Express (vía Ngrok).
 * Los componentes no hacen solicitudes http directamente: usan este service.
 */
@Injectable()
export class NoticiasApiService {
  private cache: Noticia[] = []

  constructor(private http: HttpClient) {}

  buscar(termino: string): Observable<Noticia[]> {
    const params = new HttpParams().set('q', termino || '')
    // Header para evitar la página de advertencia de ngrok
    const headers = new HttpHeaders({ 'ngrok-skip-browser-warning': 'true' })
    return this.http
      .get<Noticia[]>(`${config.apiUrl}/api/noticias`, { params, headers })
      .pipe(tap((resultado) => (this.cache = resultado)))
  }

  buscarEnCache(id: number): Noticia | undefined {
    return this.cache.find((n) => n.id === id)
  }
}
