/**
 * Las dos aulas de Edvanta, con la misma aplicación en dos direcciones
 * independientes (docs/aula/PROFESIONALES-E-INSTITUCIONES.md):
 *
 *   /aula    el profesional que estudia por su cuenta; administración en
 *            /aula/admin y docencia en /aula/docente.
 *   /campus  el equipo de una institución y quien lo administra, en
 *            /campus/equipo.
 *
 * Cada quien entra a la suya: `homeFor` lleva a cada persona a su aula y
 * `SoloProfesional` / `SoloInstitucion` devuelven a quien se equivoca de
 * dirección. Los enlaces se traducen solos (navegacion.jsx).
 */
import { lazy, Suspense, useEffect } from 'react';
import { Navigate, Outlet, Route, Routes, useLocation, useSearchParams } from 'react-router-dom';
import { setMeta } from '../utils/seo';
import './aula.css';
import MarcoAula from './layout/MarcoAula';
import { AdminShell, DocenteShell } from './layout/Shells';
import { Acceso, Entrar, Recuperar } from './pages/Acceso';
import Cuenta from './pages/Cuenta';
import MiAula from './pages/MiAula';
import Moderacion from './pages/admin/Moderacion';
import Solicitudes from './pages/admin/Solicitudes';
import Comunidades from './pages/admin/Comunidades';
import Bitacora from './pages/admin/Bitacora';
import Empresas, { EmpresaDetalle } from './pages/admin/Empresas';
import Empresarial, { EmpresaCapacitacion } from './pages/admin/Empresarial';
import Grupos, { GrupoDetalle } from './pages/admin/Grupos';
import Importar from './pages/admin/Importar';
import Participantes, { ParticipanteDetalle } from './pages/admin/Participantes';
import { AulaSessionProvider, homeFor, RequireAula, useAulaSession } from './session';
import {
  AULA_INSTITUCIONAL, AULA_PROFESIONAL, BaseAulaProvider, useBaseAula,
} from './navegacion';
import { esDeInstitucion } from './institucion';
import { Button } from './ui/Button';
import { EmptyState, PageLoader } from './ui/States';
import { ToastProvider } from './ui/Toast';

// El editor de cursos (texto enriquecido, arrastrar y soltar, visor PDF)
// se descarga solo cuando un administrador lo abre.
const Resumen = lazy(() => import('./pages/admin/Resumen'));
const Finanzas = lazy(() => import('./pages/admin/Finanzas'));
const Estadistica = lazy(() => import('./pages/admin/Estadistica'));
const EstrategiaLayout = lazy(() => import('./pages/admin/estrategia/Estrategia'));
const EstrategiaQueHacer = lazy(() => import('./pages/admin/estrategia/Estrategia').then((m) => ({ default: m.QueHacer })));
const EstrategiaPronostico = lazy(() => import('./pages/admin/estrategia/Pronostico'));
const EstrategiaClientes = lazy(() => import('./pages/admin/estrategia/Clientes'));
const EstrategiaCampanas = lazy(() => import('./pages/admin/estrategia/Campanas'));
const EstrategiaCursos = lazy(() => import('./pages/admin/estrategia/Rendimiento').then((m) => ({ default: m.CursosQueVenden })));
const EstrategiaCorreos = lazy(() => import('./pages/admin/estrategia/Rendimiento').then((m) => ({ default: m.CorreosQueVenden })));
const EstrategiaExperimentos = lazy(() => import('./pages/admin/estrategia/Experimentos'));
const EstrategiaSimulador = lazy(() => import('./pages/admin/estrategia/Simulador'));
const AnaliticaLayout = lazy(() => import('./pages/admin/analitica/Analitica'));
const AnaliticaResumen = lazy(() => import('./pages/admin/analitica/Analitica').then((m) => ({ default: m.AnaliticaResumen })));
const AnaliticaTrafico = lazy(() => import('./pages/admin/analitica/Trafico'));
const AnaliticaComportamiento = lazy(() => import('./pages/admin/analitica/Comportamiento'));
const AnaliticaEmbudo = lazy(() => import('./pages/admin/analitica/Comportamiento').then((m) => ({ default: m.EmbudoAnalitica })));
const AnaliticaVisitas = lazy(() => import('./pages/admin/analitica/Visitas'));
const AnaliticaVisita = lazy(() => import('./pages/admin/analitica/Visitas').then((m) => ({ default: m.Visita })));
const AnaliticaPersonas = lazy(() => import('./pages/admin/analitica/Personas'));
const AnaliticaSegmentos = lazy(() => import('./pages/admin/analitica/Personas').then((m) => ({ default: m.Segmentos })));
const AnaliticaPersona = lazy(() => import('./pages/admin/analitica/Persona'));
const Embudo = lazy(() => import('./pages/admin/Embudo'));
const Correos = lazy(() => import('./pages/admin/Correos'));
const ImportarLista = lazy(() => import('./pages/admin/ImportarLista'));
const Cursos = lazy(() => import('./pages/admin/Cursos'));
const Visor = lazy(() => import('./pages/Visor'));
const Seguimiento = lazy(() => import('./pages/admin/Seguimiento'));
const Materiales = lazy(() => import('./pages/Materiales'));
const Empresa = lazy(() => import('./pages/Empresa'));
const Contactos = lazy(() => import('./pages/admin/Contactos'));
// Edvanta Assist: un solo archivo, cargado solo cuando se abre.
const AssistLayout = lazy(() => import('./pages/admin/Assist'));
const AssistBandeja = lazy(() => import('./pages/admin/Assist').then((m) => ({ default: m.AssistBandeja })));
const AssistPersonas = lazy(() => import('./pages/admin/Assist').then((m) => ({ default: m.AssistPersonas })));
const AssistPersona = lazy(() => import('./pages/admin/Assist').then((m) => ({ default: m.AssistPersona })));
const AssistVentas = lazy(() => import('./pages/admin/Assist').then((m) => ({ default: m.AssistVentas })));
const CursoLayout = lazy(() => import('./pages/admin/curso/CursoLayout'));
const Contenido = lazy(() => import('./pages/admin/curso/Contenido'));
const ClaseEditor = lazy(() => import('./pages/admin/curso/ClaseEditor'));
const Informacion = lazy(() => import('./pages/admin/curso/Informacion'));
const Reglas = lazy(() => import('./pages/admin/curso/Reglas'));
const Revision = lazy(() => import('./pages/admin/curso/Revision'));
const Calificaciones = lazy(() => import('./pages/admin/curso/Calificaciones'));
const Participacion = lazy(() => import('./pages/admin/curso/Participacion'));
const Recursos = lazy(() => import('./pages/admin/curso/Recursos'));
const ParticipantesCurso = lazy(() => import('./pages/admin/curso/ParticipantesCurso'));
const DocentesCurso = lazy(() => import('./pages/admin/curso/DocentesCurso'));
const Versiones = lazy(() => import('./pages/admin/curso/Versiones'));
const VistaPrevia = lazy(() => import('./pages/admin/curso/VistaPrevia'));
const CursoParticipante = lazy(() => import('./pages/curso/CursoParticipante'));
const PortadaCurso = lazy(() => import('./pages/curso/PortadaCurso'));
const ClaseParticipante = lazy(() => import('./pages/curso/ClaseParticipante'));
const RecursosCurso = lazy(() => import('./pages/curso/RecursosCurso'));
const CertificadoCurso = lazy(() => import('./pages/curso/CertificadoCurso'));
const EvaluacionCurso = lazy(() => import('./pages/curso/EvaluacionCurso'));
const QuizCurso = lazy(() => import('./pages/curso/QuizCurso'));
const ActividadCurso = lazy(() => import('./pages/curso/ActividadCurso'));
const ForoCurso = lazy(() => import('./pages/curso/ForoCurso'));
const DocenteCursos = lazy(() => import('./pages/docente/DocenteCursos'));
const DocenteCurso = lazy(() => import('./pages/docente/DocenteCurso'));
const DocenteEntrega = lazy(() => import('./pages/docente/DocenteEntrega'));
const DocenteActividad = lazy(() => import('./pages/docente/DocenteActividad'));
const DocenteForo = lazy(() => import('./pages/docente/DocenteForo'));
const DocenteGestion = lazy(() => import('./pages/docente/DocenteGestion'));

// La comunidad: perfil, muro, salas de estudio y salas de proyectos.
const Perfil = lazy(() => import('./pages/Perfil'));
const PerfilDeColega = lazy(() => import('./pages/Perfil').then((m) => ({ default: m.PerfilDeColega })));
const Muro = lazy(() => import('./pages/Muro'));
const Colegas = lazy(() => import('./pages/Colegas'));
const Mensajes = lazy(() => import('./pages/Mensajes'));
const Estadisticas = lazy(() => import('./pages/Estadisticas'));
const Salas = lazy(() => import('./pages/Salas'));
const Sala = lazy(() => import('./pages/Sala'));
const Proyectos = lazy(() => import('./pages/Proyectos'));
const Proyecto = lazy(() => import('./pages/Proyecto'));
const Concurso = lazy(() => import('./pages/Concurso'));
const Afiliados = lazy(() => import('./pages/Afiliados'));
const AdminAfiliados = lazy(() => import('./pages/admin/Afiliados'));
const AdminAfiliado = lazy(() => import('./pages/admin/Afiliados').then((m) => ({ default: m.AfiliadoDetalle })));
const AdminComunidad = lazy(() => import('./pages/admin/Comunidad'));

const fullPage = (element) => <Suspense fallback={<PageLoader />}>{element}</Suspense>;

// Las páginas de un curso del participante, iguales por su nombre o por id.
const paginasDelCurso = (
  <>
    <Route index element={<PortadaCurso />} />
    <Route path="clase/:clase" element={<ClaseParticipante />} />
    <Route path="evaluacion" element={<EvaluacionCurso />} />
    <Route path="evaluacion/quiz/:quizId" element={<QuizCurso />} />
    <Route path="evaluacion/actividad/:activityId" element={<ActividadCurso />} />
    <Route path="evaluacion/foro/:forumId" element={<ForoCurso />} />
    <Route path="recursos" element={<RecursosCurso />} />
    <Route path="certificado" element={<CertificadoCurso />} />
  </>
);

/**
 * El título de la pestaña, el mismo en las dos direcciones: una página se
 * llama igual se abra en /aula o en /campus.
 */
const TITLES = [
  [/^(?:\/aula|\/campus)\/entrar/, 'Entrar'],
  [/^(?:\/aula|\/campus)\/recuperar/, 'Crear o restablecer contraseña'],
  [/^(?:\/aula|\/campus)\/acceso/, 'Crear contraseña'],
  [/^(?:\/aula|\/campus)\/cuenta/, 'Mi cuenta'],
  [/^(?:\/aula|\/campus)\/perfil/, 'Mi perfil'],
  [/^(?:\/aula|\/campus)\/muro\/estadisticas/, 'Estadísticas'],
  [/^(?:\/aula|\/campus)\/muro/, 'Muro'],
  [/^(?:\/aula|\/campus)\/salas\/\d+/, 'Sala de estudio'],
  [/^(?:\/aula|\/campus)\/salas/, 'Salas de estudio'],
  [/^(?:\/aula|\/campus)\/proyectos\/\d+/, 'Sala de proyecto'],
  [/^(?:\/aula|\/campus)\/proyectos/, 'Salas de proyectos'],
  [/^(?:\/aula|\/campus)\/concurso/, 'Concurso de artículos'],
  [/^(?:\/aula|\/campus)\/materiales/, 'Materiales de campo'],
  [/^(?:\/aula|\/campus)\/equipo/, 'Mi equipo'],
  [/^(?:\/aula|\/campus)\/afiliados/, 'Afiliados'],
  [/^(?:\/aula|\/campus)\/admin\/afiliados/, 'Afiliados'],
  [/^(?:\/aula|\/campus)\/admin\/comunidad$/, 'Muro, salas y proyectos'],
  [/^(?:\/aula|\/campus)\/admin\/assist\/ventas/, 'Ventas'],
  [/^(?:\/aula|\/campus)\/admin\/assist/, 'Atención y ventas'],
  [/^(?:\/aula|\/campus)\/admin\/auditoria/, 'Bitácora'],
  [/^(?:\/aula|\/campus)\/admin\/solicitudes/, 'Solicitudes'],
  [/^(?:\/aula|\/campus)\/admin\/comunidades/, 'Grupos de apoyo'],
  [/^(?:\/aula|\/campus)\/admin\/cursos\/\d+\/vista-previa/, 'Vista previa'],
  [/^(?:\/aula|\/campus)\/admin\/cursos\/\d+\/clases/, 'Editar clase'],
  [/^(?:\/aula|\/campus)\/admin\/cursos\/\d+/, 'Editar curso'],
  [/^(?:\/aula|\/campus)\/admin\/cursos/, 'Cursos'],
  [/^(?:\/aula|\/campus)\/admin\/empresarial/, 'Capacitación empresarial'],
  [/^(?:\/aula|\/campus)\/admin\/empresas/, 'Empresas'],
  [/^(?:\/aula|\/campus)\/admin\/grupos/, 'Grupos'],
  [/^(?:\/aula|\/campus)\/admin\/seguimiento/, 'Seguimiento de estudiantes'],
  [/^(?:\/aula|\/campus)\/admin\/correos/, 'Correos automáticos y campañas'],
  [/^(?:\/aula|\/campus)\/admin\/contactos\/importar/, 'Cargar una lista de correos'],
  [/^(?:\/aula|\/campus)\/admin\/contactos/, 'Contactos y correos'],
  [/^(?:\/aula|\/campus)\/admin\/embudo/, 'Embudo de ventas'],
  [/^(?:\/aula|\/campus)\/admin\/finanzas/, 'Finanzas'],
  [/^(?:\/aula|\/campus)\/admin\/estadistica/, 'Estadística'],
  [/^(?:\/aula|\/campus)\/admin\/analitica/, 'Analítica y segmentos'],
  [/^(?:\/aula|\/campus)\/admin\/estrategia/, 'Estrategia comercial'],
  [/^(?:\/aula|\/campus)\/admin\/participantes\/importar/, 'Importar participantes'],
  [/^(?:\/aula|\/campus)\/admin\/participantes/, 'Participantes'],
  [/^(?:\/aula|\/campus)\/admin/, 'Administración'],
  [/^(?:\/aula|\/campus)\/(curso\/\d+|curso-[^/]+)\/evaluacion\/quiz/, 'Quiz'],
  [/^(?:\/aula|\/campus)\/(curso\/\d+|curso-[^/]+)\/evaluacion\/actividad/, 'Actividad'],
  [/^(?:\/aula|\/campus)\/(curso\/\d+|curso-[^/]+)\/evaluacion\/foro/, 'Foro'],
  [/^(?:\/aula|\/campus)\/(curso\/\d+|curso-[^/]+)\/evaluacion/, 'Evaluación'],
  [/^(?:\/aula|\/campus)\/docente\/curso\/\d+\/gestion/, 'Gestionar curso · Docencia'],
  [/^(?:\/aula|\/campus)\/docente\/curso\/\d+\/actividad/, 'Actividad en grupo · Docencia'],
  [/^(?:\/aula|\/campus)\/docente\/curso/, 'Curso · Docencia'],
  [/^(?:\/aula|\/campus)\/docente\/entrega/, 'Revisar entrega'],
  [/^(?:\/aula|\/campus)\/docente\/foro/, 'Revisar foro'],
  [/^(?:\/aula|\/campus)\/docente/, 'Docencia'],
  [/^(?:\/aula|\/campus)\/visor\//, 'Documento'],
  [/^(?:\/aula|\/campus)\/(curso\/\d+|curso-[^/]+)\/clase/, 'Clase'],
  [/^(?:\/aula|\/campus)\/(curso\/\d+|curso-[^/]+)\/recursos/, 'Recursos del curso'],
  [/^(?:\/aula|\/campus)\/(curso\/\d+|curso-[^/]+)\/certificado/, 'Certificado'],
  [/^(?:\/aula|\/campus)\/curso/, 'Curso'],
  [/^\/aula/, 'Mi aula'],
];

function DocumentMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const title = TITLES.find(([re]) => re.test(pathname))?.[1] || 'Aula';
    document.title = `${title} · Aula Edvanta`;
    setMeta('name', 'robots', 'noindex,nofollow');
  }, [pathname]);
  return null;
}

/** Mismo contenido (p. ej. Mi cuenta) dentro del marco de cada rol. */
function RoleShell() {
  const { user } = useAulaSession();
  if (user.role === 'admin') return <AdminShell />;
  if (user.role === 'docente') return <DocenteShell />;
  return <MarcoAula><main className="bd"><Outlet /></main></MarcoAula>;
}

function Home() {
  const { user } = useAulaSession();
  const base = useBaseAula();
  if (user.role === 'admin') return <Navigate to="/aula/admin" replace />;
  if (user.role === 'docente') return <Navigate to="/aula/docente" replace />;
  if (user.role === 'empresa') return <Navigate to={`${AULA_INSTITUCIONAL}/equipo`} replace />;
  // Cada uno en su aula: quien llega por su institución estudia en el
  // campus, y quien estudia por su cuenta, en /aula.
  const suya = esDeInstitucion(user) ? AULA_INSTITUCIONAL : AULA_PROFESIONAL;
  if (base !== suya) return <Navigate to={suya} replace />;
  return <MarcoAula><MiAula /></MarcoAula>;
}

/** Lo del profesional por su cuenta: a una cuenta de institución la lleva a su inicio. */
function SoloProfesional({ children }) {
  const { user } = useAulaSession();
  return esDeInstitucion(user) ? <Navigate to={homeFor(user)} replace /> : children;
}

/** El campus es de las instituciones: a quien no lo es, a su propia aula. */
function SoloInstitucion({ children }) {
  const { user } = useAulaSession();
  return esDeInstitucion(user) ? children : <Navigate to={AULA_PROFESIONAL} replace />;
}

/**
 * Páginas que solo existen en el campus, como el panel de quien administra
 * la institución: abiertas desde /aula, llevan a su dirección de verdad.
 */
function EnElCampus({ children }) {
  const base = useBaseAula();
  const { pathname, search } = useLocation();
  if (base === AULA_INSTITUCIONAL) return <SoloInstitucion>{children}</SoloInstitucion>;
  return <Navigate to={`${AULA_INSTITUCIONAL}${pathname.slice(AULA_PROFESIONAL.length)}${search}`} replace />;
}

function NotFoundInAula() {
  const { user } = useAulaSession();
  return (
    <EmptyState
      title="Esta página no existe"
      description="Puede que el enlace esté incompleto o que la sección se haya movido."
      action={<Button to={homeFor(user)}>Ir al inicio del aula</Button>}
    />
  );
}

/** Lleva al acceso único de Edvanta y vuelve aquí al entrar. */
function AlAccesoUnico() {
  const [params] = useSearchParams();
  const volver = params.get('volver') || '/aula';
  useEffect(() => {
    window.location.replace(`/cuenta?next=${encodeURIComponent(volver)}`);
  }, [volver]);
  return null;
}

export default function AulaApp({ base = AULA_PROFESIONAL }) {
  return (
    <BaseAulaProvider base={base}>
        <AulaSessionProvider>
        <ToastProvider>
          <DocumentMeta />
          <Routes>
            {/* Un solo inicio de sesión: el del aula se retira y redirige
                al de Edvanta, conservando a dónde quería ir la persona. */}
            <Route path="entrar" element={<AlAccesoUnico />} />
            <Route path="recuperar" element={<Recuperar />} />
            <Route path="acceso" element={<Acceso />} />

            <Route path="admin" element={<RequireAula role="admin"><AdminShell /></RequireAula>}>
              <Route index element={<Resumen />} />
              <Route path="assist" element={<AssistLayout />}>
                <Route index element={<AssistBandeja />} />
                <Route path="personas" element={<AssistPersonas />} />
                <Route path="persona" element={<AssistPersona />} />
                <Route path="ventas" element={<AssistVentas />} />
              </Route>
              <Route path="empresarial" element={<Empresarial />} />
              <Route path="empresarial/:id" element={<EmpresaCapacitacion />} />
              <Route path="empresas" element={<Empresas />} />
              <Route path="empresas/:id" element={<EmpresaDetalle />} />
              <Route path="grupos" element={<Grupos />} />
              <Route path="grupos/:id" element={<GrupoDetalle />} />
              <Route path="participantes" element={<Participantes />} />
              <Route path="participantes/importar" element={<Importar />} />
              <Route path="participantes/:id" element={<ParticipanteDetalle />} />
              <Route path="seguimiento" element={fullPage(<Seguimiento />)} />
              <Route path="contactos" element={fullPage(<Contactos />)} />
              <Route path="correos" element={<Correos />} />
              <Route path="contactos/importar" element={<ImportarLista />} />
              <Route path="embudo" element={<Embudo />} />
              <Route path="afiliados" element={<AdminAfiliados />} />
              <Route path="afiliados/:id" element={<AdminAfiliado />} />
              <Route path="finanzas" element={<Finanzas />} />
              <Route path="estadistica" element={<Estadistica />} />
              <Route path="estrategia" element={<EstrategiaLayout />}>
                <Route index element={<EstrategiaQueHacer />} />
                <Route path="pronostico" element={<EstrategiaPronostico />} />
                <Route path="clientes" element={<EstrategiaClientes />} />
                <Route path="campanas" element={<EstrategiaCampanas />} />
                <Route path="cursos" element={<EstrategiaCursos />} />
                <Route path="correos" element={<EstrategiaCorreos />} />
                <Route path="experimentos" element={<EstrategiaExperimentos />} />
                <Route path="simulador" element={<EstrategiaSimulador />} />
              </Route>
              <Route path="analitica" element={<AnaliticaLayout />}>
                <Route index element={<AnaliticaResumen />} />
                <Route path="trafico" element={<AnaliticaTrafico />} />
                <Route path="comportamiento" element={<AnaliticaComportamiento />} />
                <Route path="embudo" element={<AnaliticaEmbudo />} />
                <Route path="visitas" element={<AnaliticaVisitas />} />
                <Route path="visita/:id" element={<AnaliticaVisita />} />
                <Route path="personas" element={<AnaliticaPersonas />} />
                <Route path="persona" element={<AnaliticaPersona />} />
                <Route path="segmentos" element={<AnaliticaSegmentos />} />
              </Route>
              <Route path="cursos" element={<Cursos />} />
              <Route path="cursos/:id" element={<CursoLayout />}>
                <Route index element={<Contenido />} />
                <Route path="clases/:lessonId" element={<ClaseEditor />} />
                <Route path="informacion" element={<Informacion />} />
                <Route path="revision" element={<Revision />} />
                <Route path="calificaciones" element={<Calificaciones />} />
                <Route path="participacion" element={<Participacion />} />
                <Route path="reglas" element={<Reglas />} />
                <Route path="recursos" element={<Recursos />} />
                <Route path="participantes" element={<ParticipantesCurso />} />
                <Route path="docentes" element={<DocentesCurso />} />
                <Route path="versiones" element={<Versiones />} />
                <Route path="*" element={<NotFoundInAula />} />
              </Route>
              <Route path="comunidad" element={<AdminComunidad />} />
              <Route path="comentarios" element={<Moderacion />} />
              <Route path="solicitudes" element={<Solicitudes />} />
              <Route path="comunidades" element={<Comunidades />} />
              <Route path="auditoria" element={<Bitacora />} />
              <Route path="*" element={<NotFoundInAula />} />
            </Route>

            {/* Vista previa a pantalla completa, como la vería un participante. */}
            <Route path="admin/cursos/:id/vista-previa" element={<RequireAula role="admin">{fullPage(<VistaPrevia />)}</RequireAula>} />
            <Route path="admin/cursos/:id/vista-previa/:lessonId" element={<RequireAula role="admin">{fullPage(<VistaPrevia />)}</RequireAula>} />

            <Route path="docente" element={<RequireAula roles={['docente', 'admin']}><DocenteShell /></RequireAula>}>
              <Route index element={fullPage(<DocenteCursos />)} />
              <Route path="curso/:courseId" element={fullPage(<DocenteCurso />)} />
              <Route path="curso/:courseId/gestion" element={fullPage(<DocenteGestion />)} />
              <Route path="curso/:courseId/actividad/:activityId" element={fullPage(<DocenteActividad />)} />
              <Route path="entrega/:submissionId" element={fullPage(<DocenteEntrega />)} />
              <Route path="foro/:forumId" element={fullPage(<DocenteForo />)} />
              <Route path="*" element={<NotFoundInAula />} />
            </Route>

            {/* Un documento o una presentación en su propia pestaña («Abrir» del visor). */}
            <Route path="visor/:fileId" element={<RequireAula>{fullPage(<Visor />)}</RequireAula>} />

            {/* Curso del participante a pantalla completa, por su nombre
                (/aula/curso-de-…). La dirección vieja por id lleva a esa. */}
            <Route path=":cursoRef" element={<RequireAula>{fullPage(<CursoParticipante />)}</RequireAula>}>
              {paginasDelCurso}
            </Route>
            <Route path="curso/:courseId" element={<RequireAula>{fullPage(<CursoParticipante />)}</RequireAula>}>
              {paginasDelCurso}
            </Route>

            <Route index element={<RequireAula><Home /></RequireAula>} />

            {/* La comunidad es la misma para todos los roles. */}
            <Route element={<RequireAula><MarcoAula /></RequireAula>}>
              <Route path="materiales" element={<Materiales />} />
              {/* El panel de quien administra la institución vive en el
                  campus; /aula/empresa sigue llevando allá. */}
              <Route path="equipo" element={<EnElCampus><RequireAula role="empresa"><Empresa /></RequireAula></EnElCampus>} />
              <Route path="empresa" element={<Navigate to={`${AULA_INSTITUCIONAL}/equipo`} replace />} />
              <Route path="perfil" element={<Perfil />} />
              <Route path="perfil/:id" element={<PerfilDeColega />} />
              <Route path="afiliados/*" element={<SoloProfesional><Afiliados /></SoloProfesional>} />
              <Route path="muro/estadisticas" element={<Estadisticas />} />
              <Route path="muro" element={<Muro />} />
              <Route path="colegas" element={<Colegas />} />
              <Route path="mensajes" element={<Mensajes />} />
              <Route path="mensajes/:id" element={<Mensajes />} />
              <Route path="salas" element={<Salas />} />
              <Route path="salas/:id" element={<Sala />} />
              <Route path="proyectos" element={<Proyectos />} />
              <Route path="proyectos/:id" element={<Proyecto />} />
              <Route path="concurso" element={<Concurso />} />
            </Route>

            <Route element={<RequireAula><RoleShell /></RequireAula>}>
              <Route path="cuenta" element={<Cuenta />} />
              <Route path="*" element={<NotFoundInAula />} />
            </Route>
          </Routes>
        </ToastProvider>
      </AulaSessionProvider>
    </BaseAulaProvider>
  );
}

