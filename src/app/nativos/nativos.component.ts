import { Component } from '@angular/core'
import { Observable } from 'rxjs'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application, ImageAsset, ImageSource } from '@nativescript/core'
import * as camera from '@nativescript/camera'
import * as SocialShare from '@nativescript/social-share'

import { FirebaseService } from '~/app/domain/firebase.service'
import { mostrarToast } from '~/app/shared/toast'

@Component({
  standalone: false,
  selector: 'Nativos',
  templateUrl: './nativos.component.html',
})
export class NativosComponent {
  token$: Observable<string>
  foto: ImageAsset | null = null
  private fotoSource: ImageSource | null = null

  constructor(private firebaseService: FirebaseService) {
    this.token$ = this.firebaseService.token$
  }

  // Plugin camera: toma una fotografía con la cámara del dispositivo
  async onTomarFoto(): Promise<void> {
    if (!camera.isAvailable()) {
      mostrarToast('Este dispositivo no tiene cámara disponible')
      return
    }
    try {
      await camera.requestPermissions()
      const asset = await camera.takePicture({ width: 800, height: 800, keepAspectRatio: true, saveToGallery: false })
      this.foto = asset
      this.fotoSource = await ImageSource.fromAsset(asset)
      mostrarToast('Foto tomada')
    } catch (e) {
      mostrarToast('No se pudo tomar la foto')
      console.log('Error cámara', e)
    }
  }

  // Social share (imagen): comparte la foto tomada con la cámara
  onCompartirFoto(): void {
    if (!this.fotoSource) {
      mostrarToast('Primero toma una foto')
      return
    }
    SocialShare.shareImage(this.fotoSource, 'Foto desde la app de Noticias')
  }

  // Social share (imagen): comparte el logo de la app (recurso de App_Resources)
  onCompartirLogo(): void {
    const logo = ImageSource.fromResourceSync('logo')
    if (logo) {
      SocialShare.shareImage(logo, 'Logo de la app de Noticias')
    }
  }

  // Social share (texto): comparte el token de Firebase (útil para pruebas)
  onCompartirToken(): void {
    SocialShare.shareText(this.firebaseService.token$.value, 'Token de Firebase')
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
