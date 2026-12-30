/**
 * Aula de un curso para el participante, por su nombre (/aula/curso-de-…/*)
 * o por la dirección vieja (/aula/curso/:courseId/*), que lleva a la nueva.
 * Carga el curso una vez y lo comparte con la portada, las clases y los
 * recursos. Las actualizaciones de avance conservan el mismo snapshot.
 */
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, Navigate } from '../../navegacion';
import { Outlet, useLocation, useOutletContext, useParams } from 'react-router-dom';
import { ArrowLeft, Building2, CalendarClock, Eye, Lock, SearchX } from 'lucide-react';
import { get, post } from '../../api';
import { useAsync } from '../../hooks';
import { direccionVigente, rutasDelCurso } from '../../rutas';
import { datosDeAfiliado } from '../../../lib/afiliado';
import TutoraVirtual from '../../avatar/TutoraVirtual';
import { AyudaFlotante, BotonAyuda, useNombre } from '../../components/AyudaWhatsApp';
import { useAulaSessionOptional } from '../../session';
import { Button } from '../../ui/Button';
import { PageLoader } from '../../ui/States';

export function useCourseData() {
  return useOutletContext();
}

const CLOSED_ICON = {
  curso_proximamente: CalendarClock,
  acceso_proximamente: CalendarClock,
  curso_sin_publicar: CalendarClock,
  curso_cerrado: Lock,
  curso_no_disponible: Lock,
};

function Unavailable({ error, courseId }) {
  const { user } = useAulaSessionOptional() || {};
  const admin = user?.role === 'admin';
  const Icon = error.status === 404 ? SearchX : CLOSED_ICON[error.code] || Lock;
  const title = error.status === 404
    ? (admin ? 'Este curso no está entre tus cursos' : 'No encontramos este curso')
    : 'Este curso no está disponible ahora';
  return (
    <div className="aula-root flex min-h-screen items-center justify-center px-4">
      <div className="flex w-full max-w-md flex-col items-center gap-3 rounded-[var(--aula-radius-lg)] border border-[var(--aula-border)] bg-white px-6 py-10 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--aula-accent-soft)] text-[var(--aula-accent)]">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>
        <h1 className="text-xl font-bold">{title}</h1>
        <p className="text-sm leading-relaxed text-[var(--aula-muted)]">
          {admin && error.status === 404
            ? 'Los administradores no tienen inscripciones. Para ver el curso como un participante, usa su vista previa.'
            : error.message}
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-2">
          {admin && courseId && <Button icon={Eye} to={`/aula/admin/cursos/${courseId}/vista-previa`}>Abrir la vista previa</Button>}
          {admin && !courseId && <Button icon={ArrowLeft} to="/aula/admin/cursos">Ir a los cursos</Button>}
          {!admin && <Button icon={ArrowLeft} to="/aula">Volver a Mi aula</Button>}
        </div>
        {!admin && (
          <>
            <p className="mt-3 text-sm text-[var(--aula-text)]">¿Deberías tener este curso? Escríbeme y lo revisamos.</p>
            <BotonAyuda origen="sin-acceso" />
          </>
        )}
      </div>
    </div>
  );
}

/**
 * Un curso de empresa que no es de la persona (403 «curso_institucional»):
 * se explica que es de uso institucional y se invita a preguntar por los
 * paquetes por WhatsApp. Quien sí es del equipo ve con qué correo entrar.
 */
function Institucional({ error }) {
  const nombre = useNombre();
  const { logout } = useAulaSessionOptional() || {};
  const { pathname } = useLocation();
  const d = error.details || {};
  const empresa = d.empresa || '';
  const dominios = Array.isArray(d.dominios) ? d.dominios : [];
  const correos = dominios.map((x) => `@${x}`).join(' o ');
  const mensaje = `Hola, Karla.${nombre ? ` Soy ${nombre}.` : ''} Vi en el aula de Edvanta un curso de uso institucional${empresa ? ` (${empresa})` : ''} y me interesa para mi equipo. ¿Me cuentas de los paquetes?`;
  const ayuda = `Hola, Karla. Soy del equipo de ${empresa || 'la empresa'} y no puedo abrir su curso en el aula${d.cuenta ? ` (entré como ${d.cuenta})` : ''}. ¿Me ayudas?`;
  const porQue = {
    otro_correo: correos ? `Ese correo no es ${correos}. Entra con tu correo del equipo.` : 'Entra con el correo de tu equipo.',
    sin_verificar: 'Tu correo aún no está confirmado. Entra con «Continuar con Google» o confirma el correo desde el mensaje que te llegó.',
    otra_empresa: `Tu cuenta está registrada en otra empresa${d.otraEmpresa ? ` (${d.otraEmpresa})` : ''}. Escríbenos y la corregimos.`,
    sin_asignacion: `Tu cuenta es de ${empresa || 'la empresa'}, pero el curso aún no está asignado a tu equipo. Escríbenos y lo revisamos.`,
    rol: 'Tu cuenta es de administración o docencia: para ver el curso como participante, entra con tu cuenta del equipo.',
  }[d.motivo];
  const otraCuenta = async () => {
    try { await logout?.(); } finally {
      window.location.replace(`/cuenta?next=${encodeURIComponent(pathname)}`);
    }
  };
  const delEquipo = d.motivo && d.motivo !== 'otro_correo';
  return (
    <div className="aula-root flex min-h-screen items-center justify-center px-4">
      <div className="flex w-full max-w-md flex-col items-center gap-3 rounded-[var(--aula-radius-lg)] border border-[var(--aula-border)] bg-white px-6 py-10 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--aula-accent-soft)] text-[var(--aula-accent)]">
          <Building2 className="h-6 w-6" aria-hidden="true" />
        </span>
        <h1 className="text-xl font-bold">Este curso es de uso institucional</h1>
        <p className="text-sm leading-relaxed text-[var(--aula-muted)]">
          Es una capacitación privada{empresa ? ` de ${empresa}` : ''}: solo la ven las personas de su equipo.
        </p>
        {!delEquipo && (
          <>
            <p className="mt-2 text-sm leading-relaxed text-[var(--aula-text)]">
              <strong>¿Te interesa un curso así para tu equipo?</strong> Pregunta por los paquetes para instituciones.
            </p>
            <BotonAyuda origen="curso-institucional" mensaje={mensaje}>Preguntar por WhatsApp</BotonAyuda>
            <a href="/instituciones" className="text-sm font-semibold text-[var(--aula-primary)] underline">Ver los paquetes para instituciones</a>
          </>
        )}
        {(correos || d.cuenta) && (
          <div className="mt-3 flex w-full flex-col items-center gap-2 border-t border-[var(--aula-border)] pt-3 text-sm leading-relaxed text-[var(--aula-muted)]">
            {d.cuenta && <p>Entraste como <strong className="text-[var(--aula-text)]">{d.cuenta}</strong>.</p>}
            {porQue ? <p>{porQue}</p> : correos && <p>¿Eres del equipo? Entra con tu correo {correos}.</p>}
            {d.motivo !== 'otra_empresa' && d.motivo !== 'sin_asignacion' && (
              <Button variant="secondary" size="sm" onClick={otraCuenta}>Entrar con otra cuenta</Button>
            )}
            {delEquipo && <BotonAyuda origen="curso-institucional-equipo" mensaje={ayuda}>Escríbenos por WhatsApp</BotonAyuda>}
          </div>
        )}
        <Button variant="ghost" icon={ArrowLeft} to="/aula">Volver a Mi aula</Button>
      </div>
    </div>
  );
}

export default function CursoParticipante() {
  const { cursoRef, courseId: idViejo } = useParams();
  const ref = cursoRef ?? idViejo;
  const { pathname, search, hash } = useLocation();
  const { user } = useAulaSessionOptional() || {};
  const valida = /^\d+$/.test(ref) || /^curso-[a-z0-9-]+$/i.test(ref);
  const course = useAsync(
    ({ signal }) => (valida ? get(`/me/courses/${encodeURIComponent(ref)}`, { signal }) : Promise.resolve(null)),
    [ref, valida],
  );
  const { setData } = course;
  const rutas = useMemo(() => (course.data ? rutasDelCurso(course.data) : null), [course.data]);
  const autoIntentado = useRef(null);
  const [autoFallo, setAutoFallo] = useState(false);

  // Quien abre un enlace de curso con su cuenta entra directo: si todavía
  // no está inscrito, se inscribe en el catálogo abierto y se recarga. Los
  // administradores no tienen matrícula: siguen usando la vista previa.
  useEffect(() => {
    setAutoFallo(false);
    autoIntentado.current = null;
  }, [ref]);

  useEffect(() => {
    if (!user || user.role === 'admin' || course.error?.status !== 404) return undefined;
    if (!valida || autoIntentado.current === ref) return undefined;
    const destino = /^curso-[a-z0-9-]+$/i.test(ref)
      ? `/me/catalog/slug/${encodeURIComponent(ref)}/enroll`
      : `/me/catalog/${Number(ref)}/enroll`;
    autoIntentado.current = ref;
    let vivo = true;
    post(destino, datosDeAfiliado())
      .then(() => { if (vivo) course.reload(); })
      .catch((err) => { if (vivo) setAutoFallo(err || true); });
    return () => { vivo = false; };
  }, [course.error, course.reload, ref, user?.role, valida]);

  // Aplica la respuesta de un evento de aprendizaje sin reemplazar el contenido.
  const applyProgress = useCallback((res) => {
    if (!res) return;
    setData((d) => (d ? {
      ...d,
      enrollment: res.enrollment || d.enrollment,
      lessonStates: res.lessonStates || d.lessonStates,
    } : d));
  }, [setData]);

  const setVideoProgress = useCallback((lessonId, blockId, info) => {
    setData((d) => (d ? {
      ...d,
      videoProgress: {
        ...d.videoProgress,
        [lessonId]: { ...(d.videoProgress?.[lessonId] || {}), [blockId]: { ...(d.videoProgress?.[lessonId]?.[blockId] || {}), ...info } },
      },
    } : d));
  }, [setData]);

  const numerico = /^\d+$/.test(ref) ? ref : null;
  if (!valida) {
    return <Unavailable error={{ status: 404, message: 'Revisa la dirección o vuelve a Mi aula.' }} courseId={null} />;
  }
  if (course.loading && !course.data) return <PageLoader label="Abriendo el curso…" />;
  if (course.error?.status === 404 && !course.data && user && user.role !== 'admin' && valida && !autoFallo) {
    return <PageLoader label="Inscribiéndote y abriendo el curso…" />;
  }
  if (autoFallo?.code === 'curso_institucional' && !course.data) return <Institucional error={autoFallo} />;
  if (course.error && !course.data) {
    // Si la inscripción automática explicó por qué no abre (por ejemplo, una
    // capacitación de su empresa sin publicar), eso vale más que «no encontramos».
    if (autoFallo?.message && autoFallo.status && autoFallo.status !== 404) {
      return <Unavailable error={{ ...autoFallo, status: 403 }} courseId={numerico} />;
    }
    if (course.error.status === 403 || course.error.status === 404) return <Unavailable error={course.error} courseId={numerico} />;
    return (
      <div className="aula-root flex min-h-screen flex-col items-center justify-center gap-3 px-4 text-center">
        <p role="alert" className="text-sm text-[var(--aula-danger)]">{course.error.message}</p>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={course.reload}>Reintentar</Button>
          <Link to="/aula" className="self-center text-sm font-semibold text-[var(--aula-primary)] underline">Volver a Mi aula</Link>
        </div>
      </div>
    );
  }

  // Llegó por la dirección vieja (/aula/curso/53/clase/812), por un nombre
  // anterior o con mayúsculas: a la vigente, con la misma clase.
  const prefijo = cursoRef != null ? `/aula/${cursoRef}` : `/aula/curso/${idViejo}`;
  const destino = direccionVigente(pathname, prefijo, course.data, rutas);
  if (destino) return <Navigate to={`${destino}${search}${hash}`} replace />;

  // Las páginas del curso llaman a la API por id; la dirección es solo para leer.
  const courseId = course.data.courseId ?? course.data.snapshot.course.id;
  return (
    <Suspense fallback={<PageLoader />}>
      <Outlet context={{ data: course.data, reload: course.reload, applyProgress, setVideoProgress, courseId, rutas }} />
      <AyudaFlotante curso={course.data.snapshot.course.title} />
      <TutoraVirtual courseId={courseId} snapshot={course.data.snapshot} rutas={rutas} />
    </Suspense>
  );
}
