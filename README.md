# NativeScript + Angular — Módulo 4: capacidades nativas y pruebas automáticas

Proyecto del módulo 4 del curso **Desarrollo de Aplicaciones Mobile Multiplataforma con NativeScript, Angular y Redux** (Coursera – Universidad Austral).

Continúa el proyecto de los módulos anteriores (template [`template-drawer-navigation-ng`](https://github.com/NativeScript/template-drawer-navigation-ng), API Express en `server/` y Redux con NgRx). Lo nuevo está en las secciones **Cámara y compartir** y **Mapa** del side drawer, en el detalle de cada noticia y en `src/tests/`.

## Cómo correrlo

```bash
npm install
ns run android
```

- Firebase: proyecto propio `noticias-nativescript`, configurado en `App_Resources/Android/src/google-services.json`. Al abrir la app, el token se muestra en **Cámara y compartir** y se imprime en consola (`FIREBASE TOKEN: ...`). Con ese token se envía una notificación de prueba desde la consola de Firebase (Messaging → Nueva campaña → Enviar mensaje de prueba).
- Google Maps: API key propia (restringida a *Maps SDK for Android*) en `App_Resources/Android/src/main/AndroidManifest.xml`.

## Pruebas

```bash
npm run test:unit   # Jasmine + Karma en Chrome headless, genera reports/junit/TESTS-noticias.xml
npm test            # ns test android: mismas pruebas en el emulador/dispositivo (karma.conf.js)
```

Resultado de la última ejecución: **7 de 7 pruebas exitosas**. El reporte generado por karma-junit-reporter está en [`reports/junit/TESTS-noticias.xml`](reports/junit/TESTS-noticias.xml).

## Dónde está cada punto de la consigna

| # | Requisito | Archivo(s) |
|---|-----------|-----------|
| 1 | Token de Firebase con claves propias, para enviar notificaciones desde la consola | `App_Resources/Android/src/google-services.json` (proyecto propio) y `src/app/domain/firebase.service.ts` (`getToken()`); el token se ve en **Cámara y compartir** y en la consola |
| 2 | Toast con las notificaciones entrantes | `firebase.service.ts` → `messaging.onMessage(...)` llama a `mostrarToast()` |
| 3 | social-share con texto | `src/app/noticias/noticia-detalle/` → botón **Compartir noticia** (`shareText`); también **Compartir token** en `src/app/nativos/` |
| 4 | social-share con imagen | `src/app/nativos/nativos.component.ts` → **Compartir logo** (`shareImage`) |
| 5 | Plugin camera para tomar fotos | `nativos.component.ts` → `camera.takePicture()` |
| 6 | La foto de la cámara se puede compartir | `nativos.component.ts` → **Compartir foto** (`shareImage` con la foto tomada) |
| 7 | Plugin de Google Maps con cuenta propia | `@nativescript/google-maps`, módulo `src/app/mapa/` y API key propia en `AndroidManifest.xml` |
| 8 | Marker en el mapa | `src/app/mapa/mapa.component.ts` → `map.addMarker(...)` (3 markers en CDMX) |
| 9 | Suite de Jasmine que prueba un reducer de Redux | `src/tests/noticias.reducer.spec.ts` (prueba `noticiasReducer`: favoritos y leer ahora) |
| 10 | Karma JUnit Reporter configurado y archivo de salida generado | `karma.conf.js` y `karma.headless.conf.js` (`reporters: ['progress', 'junit']`) → `reports/junit/TESTS-noticias.xml` |
