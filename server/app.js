const express = require('express')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

const noticias = [
  { id: 1, titulo: 'NativeScript 9 disponible', resumen: 'Nueva versión del framework con mejoras de rendimiento.', categoria: 'Tecnología' },
  { id: 2, titulo: 'Angular en mobile', resumen: 'Cómo reutilizar componentes Angular en apps nativas.', categoria: 'Desarrollo' },
  { id: 3, titulo: 'Side Drawer', resumen: 'Navegación lateral con RadSideDrawer y rutas modulares.', categoria: 'UI' },
  { id: 4, titulo: 'Estilos por plataforma', resumen: 'Archivos .android.css y .ios.css para personalizar cada SO.', categoria: 'Estilos' },
  { id: 5, titulo: 'ListView y FlexboxLayout', resumen: 'Plantillas anidadas para listados eficientes.', categoria: 'UI' },
  { id: 6, titulo: 'Animaciones en NativeScript', resumen: 'Rotar, escalar y cambiar color de vistas con animate().', categoria: 'UI' },
  { id: 7, titulo: 'Redux con NgRx', resumen: 'Manejo del estado de la app con actions, reducers y selectors.', categoria: 'Desarrollo' },
  { id: 8, titulo: 'ApplicationSettings', resumen: 'Guardar configuraciones del usuario de forma persistente.', categoria: 'Tecnología' },
  { id: 9, titulo: 'Express + Ngrok', resumen: 'Exponer una API local a internet para probar desde el celular.', categoria: 'Backend' },
  { id: 10, titulo: 'HttpClient en NativeScript', resumen: 'Consumir servicios REST desde un service de Angular.', categoria: 'Desarrollo' },
]

// GET /api/noticias?q=texto  -> filtra por título o categoría (querystring)
// GET /api/noticias?categoria=UI -> filtra por categoría exacta
app.get('/api/noticias', (req, res) => {
  const q = (req.query.q || '').toString().trim().toLowerCase()
  const categoria = (req.query.categoria || '').toString().trim().toLowerCase()

  let resultado = noticias
  if (q) {
    resultado = resultado.filter(
      (n) => n.titulo.toLowerCase().includes(q) || n.categoria.toLowerCase().includes(q),
    )
  }
  if (categoria) {
    resultado = resultado.filter((n) => n.categoria.toLowerCase() === categoria)
  }
  res.json(resultado)
})

// GET /api/noticias/:id -> una noticia
app.get('/api/noticias/:id', (req, res) => {
  const noticia = noticias.find((n) => n.id === Number(req.params.id))
  if (!noticia) {
    return res.status(404).json({ error: 'No encontrada' })
  }
  res.json(noticia)
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`API de noticias escuchando en http://localhost:${PORT}`)
  console.log('Para exponerla: ngrok http ' + PORT)
})
