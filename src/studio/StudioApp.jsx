/**
 * Edvanta Studio (/studio): el gestor de contenidos. Usa la sesión del
 * aula. Cada pantalla se descarga solo al abrirla: el sitio público no
 * carga nada de esto (docs/studio/ARQUITECTURA.md).
 */
import { lazy, useEffect } from 'react';
import { Route, Routes } from 'react-router-dom';
import '../aula/aula.css';
import './studio.css';
import { AulaSessionProvider, RequireAula } from '../aula/session';
import { ToastProvider } from '../aula/ui/Toast';
import { EmptyState } from '../aula/ui/States';
import { setMeta } from '../utils/seo';
import { StudioProvider } from './contexto';
import Marco from './Marco';

const Tablero = lazy(() => import('./paginas/Tablero'));
const Contenido = lazy(() => import('./paginas/Contenido'));
const Medios = lazy(() => import('./paginas/Medios'));
const Plantillas = lazy(() => import('./paginas/Plantillas'));
const Historial = lazy(() => import('./paginas/Historial'));
const Permisos = lazy(() => import('./paginas/Permisos'));
const Configuracion = lazy(() => import('./paginas/Configuracion'));
const Referencias = lazy(() => import('./paginas/Referencias'));
const Agentes = lazy(() => import('./paginas/Agentes'));
const Trabajo = lazy(() => import('./paginas/Trabajo'));
const Seccion = lazy(() => import('./paginas/Seccion'));
const Seo = lazy(() => import('./paginas/Seo'));
const Escuelas = lazy(() => import('./paginas/Escuelas'));
const Cursos = lazy(() => import('./paginas/Cursos'));
const Curso = lazy(() => import('./paginas/Curso'));
const Unidades = lazy(() => import('./paginas/Unidades'));
const Clases = lazy(() => import('./paginas/Clases'));
const Evaluaciones = lazy(() => import('./paginas/Evaluaciones'));
const Certificaciones = lazy(() => import('./paginas/Certificaciones'));
const Preguntas = lazy(() => import('./paginas/Preguntas'));

/** Secciones de contenido: la misma pantalla con lo de Studio y lo que ya está en el sitio. */
const SECCIONES = {
  vademecum: 'monografia', articulos: 'articulo', casos: 'caso_clinico', guias: 'guia', recursos: 'recurso', herramientas: 'herramienta', comunidades: 'comunidad',
  contigo: 'contigo', instituciones: 'institucion', landings: 'landing', marketing: 'marketing', rutas: 'ruta',
};

export default function StudioApp() {
  useEffect(() => { document.title = 'Edvanta Studio'; setMeta('name', 'robots', 'noindex,nofollow'); }, []);
  return (
    <AulaSessionProvider><ToastProvider><RequireAula><StudioProvider>
      <Routes>
        <Route element={<Marco />}>
          <Route index element={<Tablero />} />
          <Route path="contenido/:id" element={<Contenido />} />
          {Object.entries(SECCIONES).map(([ruta, tipo]) => <Route key={ruta} path={ruta} element={<Seccion key={tipo} tipo={tipo} />} />)}
          <Route path="escuelas" element={<Escuelas />} />
          <Route path="cursos" element={<Cursos />} />
          <Route path="cursos/:id" element={<Curso />} />
          <Route path="unidades" element={<Unidades />} />
          <Route path="clases" element={<Clases />} />
          <Route path="evaluaciones" element={<Evaluaciones />} />
          <Route path="preguntas" element={<Preguntas />} />
          <Route path="certificaciones" element={<Certificaciones />} />
          <Route path="referencias" element={<Referencias />} />
          <Route path="ia" element={<Agentes />} />
          <Route path="ia/:id" element={<Trabajo />} />
          <Route path="medios" element={<Medios />} />
          <Route path="plantillas" element={<Plantillas />} />
          <Route path="seo" element={<Seo />} />
          <Route path="historial" element={<Historial />} />
          <Route path="permisos" element={<Permisos />} />
          <Route path="configuracion" element={<Configuracion />} />
          <Route path="*" element={<EmptyState title="Esta página de Studio no existe" />} />
        </Route>
      </Routes>
    </StudioProvider></RequireAula></ToastProvider></AulaSessionProvider>
  );
}
