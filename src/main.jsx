import { StrictMode, startTransition } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import './styles/edvanta-ds.css'
import './styles/curso-ficha.css'
import './styles/caminos.css'
import './styles/marketing.css'
// Sitio público (diseño de dic-2026): encabezado, pie, héroes y bloques. Todo
// vive dentro de .pg; va de último para ganarle al resto con igual peso.
import './styles/edvanta-sitio.css'
import './styles/edvanta-encabezado.css'
import App from './App.jsx'
import { CartProvider } from './context/CartContext.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import { instalarFetchDeApi } from './config/api.js'
import { capturarAfiliado, marcarEnlacesDeHotmart } from './lib/afiliado.js'
import { instalarPrecargaDeFichas } from './lib/precargaDeFichas.js'

// La API vive en otro origen (api.edvanta.co): las llamadas a /api/* se
// reescriben hacia allí y llevan la cookie de sesión. Debe ir antes de pintar.
instalarFetchDeApi()
// ¿Llegó por un enlace de afiliado (?ref=)? Cuenta el clic.
capturarAfiliado()
marcarEnlacesDeHotmart()

// Las fichas de curso se piden al ver o tocar su enlace, no después del clic.
instalarPrecargaDeFichas()

// ErrorBoundary recarga con «?v=<hora>» para saltar la caché tras un
// despliegue. Ya cargada la versión nueva, el parámetro sobra: se quita de
// la barra (sin recargar) para que no se comparta ni lo descubra Google
// como otra dirección (Search Console listaba ~40 «alternativas» con ?v=).
try {
  const actual = new URL(window.location.href);
  if (/^\d{10,}$/.test(actual.searchParams.get('v') || '')) {
    actual.searchParams.delete('v');
    window.history.replaceState(window.history.state, '', `${actual.pathname}${actual.search}${actual.hash}`);
  }
} catch { /* sin URL o sin history: no hay nada que limpiar */ }

const raiz = document.getElementById('root')
// El texto que ya trae la página (HTML estático) se conserva mientras carga la
// aplicación: así no se borra lo que la persona ya estaba leyendo (App.jsx).
window.__EDVANTA_HTML_INICIAL__ = raiz.innerHTML.trim() || null

// El primer render va como transición: React lo hace por partes y cede el
// hilo cada pocos milisegundos, en vez de una sola tarea larga mientras la
// persona ya está leyendo la página del HTML. Lo que se ve no cambia.
const app = createRoot(raiz)
startTransition(() => {
  app.render(
    <StrictMode>
      <ErrorBoundary>
        <BrowserRouter>
          <CartProvider>
            <App />
          </CartProvider>
        </BrowserRouter>
      </ErrorBoundary>
    </StrictMode>,
  )
})
