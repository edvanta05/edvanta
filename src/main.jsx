import { lazy, StrictMode, Suspense } from 'react'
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
import PosicionAlNavegar from './components/PosicionAlNavegar.jsx'
import { instalarFetchDeApi } from './config/api.js'
import { capturarAfiliado, marcarEnlacesDeHotmart } from './lib/afiliado.js'
import { esHostDeDocs } from './docs/base.js'

// En docs.edvanta.co se monta Edvanta Docs en la raíz en lugar del sitio. Se
// descarga aparte: el sitio no carga el estudio y el estudio no pinta el sitio.
const DocsApp = lazy(() => import('./docs/DocsApp.jsx'))
const enDocs = esHostDeDocs()

// La API vive en otro origen (api.edvanta.co): las llamadas a /api/* se
// reescriben hacia allí y llevan la cookie de sesión. Debe ir antes de pintar.
instalarFetchDeApi()
// ¿Llegó por un enlace de afiliado (?ref=)? Cuenta el clic. (No en el estudio.)
if (!enDocs) {
  capturarAfiliado()
  marcarEnlacesDeHotmart()
}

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

if (enDocs) {
  // El subdominio sirve el mismo index (o la página estática de la ruta, p. ej.
  // la portada en «/»): ese texto es del sitio, no del estudio. Se quita, y
  // la página no se indexa ni declara canónica.
  raiz.innerHTML = ''
  window.__EDVANTA_HTML_INICIAL__ = null
  document.title = 'Edvanta Docs'
  let robots = document.querySelector('meta[name="robots"]')
  if (!robots) {
    robots = document.createElement('meta')
    robots.setAttribute('name', 'robots')
    document.head.appendChild(robots)
  }
  robots.setAttribute('content', 'noindex,nofollow')
  document.querySelectorAll('link[rel="canonical"], script[type="application/ld+json"]').forEach((el) => el.remove())

  createRoot(raiz).render(
    <StrictMode>
      <ErrorBoundary>
        <BrowserRouter>
          <PosicionAlNavegar />
          <Suspense fallback={<div role="status" style={{ minHeight: '100vh' }}><span className="sr-only">Cargando Edvanta Docs…</span></div>}>
            <DocsApp />
          </Suspense>
        </BrowserRouter>
      </ErrorBoundary>
    </StrictMode>,
  )
} else {
  // El texto que ya trae la página (HTML estático) se conserva mientras carga la
  // aplicación: así no se borra lo que la persona ya estaba leyendo (App.jsx).
  window.__EDVANTA_HTML_INICIAL__ = raiz.innerHTML.trim() || null

  createRoot(raiz).render(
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
}
