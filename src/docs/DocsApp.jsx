/**
 * Edvanta Docs, el estudio donde se escriben los cursos del Aula.
 *
 * Se monta en dos direcciones con el mismo código (CONTRATO.md, punto 1):
 *   · docs.edvanta.co/…  (subdominio propio; main.jsx lo monta en la raíz)
 *   · edvanta.co/docs/…  (App.jsx, ruta /docs/*)
 * Todas las rutas son relativas a DOCS_BASE: los enlaces se arman con
 * `ruta()` de base.js. El editor de clases va a pantalla completa, sin el
 * marco del estudio, y se descarga solo cuando se abre una clase.
 */
import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes } from 'react-router-dom';
import '../aula/aula.css';
import './docs.css';
import { setMeta } from '../utils/seo';
import { ToastProvider } from '../aula/ui/Toast';
import { ConSesion, Cargando, SoloSi } from './marco/Guardia';
import Marco from './marco/Marco';
import { Acceso, Entrar, Recuperar } from './pages/Acceso';
import { DocsSessionProvider } from './session';

const Tablero = lazy(() => import('./pages/Tablero'));
const Cursos = lazy(() => import('./pages/Cursos'));
const Curso = lazy(() => import('./curso/Curso'));
const Revision = lazy(() => import('./pages/Revision'));
const Equipo = lazy(() => import('./pages/Equipo'));
const Importar = lazy(() => import('./pages/Importar'));
const Plantillas = lazy(() => import('./pages/Plantillas'));
const Guia = lazy(() => import('./pages/Guia'));
const Cuenta = lazy(() => import('./pages/Cuenta'));
const NoExiste = lazy(() => import('./pages/NoExiste'));
const EditorDeClase = lazy(() => import('./editor/EditorDeClase'));

/** El estudio no se indexa, y sus diálogos usan la misma letra (docs.css). */
function Documento() {
  useEffect(() => {
    setMeta('name', 'robots', 'noindex,nofollow');
    document.body.classList.add('docs-activo');
    return () => document.body.classList.remove('docs-activo');
  }, []);
  return null;
}

export default function DocsApp() {
  return (
    <div className="aula-root docs-root">
      <Documento />
      <DocsSessionProvider>
        <ToastProvider>
          <Routes>
            <Route path="entrar" element={<Entrar />} />
            <Route path="recuperar" element={<Recuperar />} />
            <Route path="acceso" element={<Acceso />} />
            <Route
              path="cursos/:courseId/clases/:lessonId"
              element={(
                <ConSesion>
                  <Suspense fallback={<Cargando texto="Abriendo el editor…" />}>
                    <EditorDeClase />
                  </Suspense>
                </ConSesion>
              )}
            />
            <Route element={<ConSesion><Marco /></ConSesion>}>
              <Route index element={<Tablero />} />
              <Route path="cursos" element={<Cursos />} />
              <Route path="cursos/:courseId" element={<Curso />} />
              <Route path="revision" element={<Revision />} />
              <Route path="equipo" element={<SoloSi permiso="equipo"><Equipo /></SoloSi>} />
              <Route path="importar" element={<SoloSi permiso="importar"><Importar /></SoloSi>} />
              <Route path="plantillas" element={<Plantillas />} />
              <Route path="guia" element={<Guia />} />
              <Route path="cuenta" element={<Cuenta />} />
              <Route path="*" element={<NoExiste />} />
            </Route>
          </Routes>
        </ToastProvider>
      </DocsSessionProvider>
    </div>
  );
}
