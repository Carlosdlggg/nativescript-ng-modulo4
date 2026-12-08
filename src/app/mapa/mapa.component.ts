import { Component } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application } from '@nativescript/core'
import { CameraUpdate, GoogleMap, MapReadyEvent, MarkerTapEvent } from '@nativescript/google-maps'

import { mostrarToast } from '~/app/shared/toast'

interface Lugar {
  titulo: string
  descripcion: string
  lat: number
  lng: number
}

@Component({
  standalone: false,
  selector: 'Mapa',
  templateUrl: './mapa.component.html',
})
export class MapaComponent {
  private mapa: GoogleMap

  lugares: Lugar[] = [
    { titulo: 'Palacio de Bellas Artes', descripcion: 'Centro Histórico, CDMX', lat: 19.4352, lng: -99.1412 },
    { titulo: 'Ángel de la Independencia', descripcion: 'Paseo de la Reforma, CDMX', lat: 19.427, lng: -99.1677 },
    { titulo: 'Zócalo', descripcion: 'Plaza de la Constitución, CDMX', lat: 19.4326, lng: -99.1332 },
  ]

  // Google Maps listo: se centra la cámara y se agregan los markers
  onMapReady(event: any): void {
    const args = <MapReadyEvent>event
    this.mapa = args.map
    const primero = this.lugares[0]
    this.mapa.moveCamera(CameraUpdate.fromCoordinate({ lat: primero.lat, lng: primero.lng }, 14))

    for (const lugar of this.lugares) {
      this.mapa.addMarker({
        position: { lat: lugar.lat, lng: lugar.lng },
        title: lugar.titulo,
        snippet: lugar.descripcion,
      })
    }
  }

  onMarkerTap(event: any): void {
    const args = <MarkerTapEvent>event
    mostrarToast(args.marker.title)
  }

  onIrA(lugar: Lugar): void {
    this.mapa?.animateCamera(CameraUpdate.fromCoordinate({ lat: lugar.lat, lng: lugar.lng }, 16))
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
