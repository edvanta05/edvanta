/**
 * Quién entra al estudio. La sesión es la del Aula (cookie aula_session)
 * y `GET /docs/yo` confirma que la persona es de Docs (admin o redactor).
 *
 *  · sin sesión: si hay una sesión de Edvanta (Google en edvanta.co) se
 *    canjea, como hace el Aula; si no, va a /entrar y vuelve aquí;
 *  · con cuenta pero sin acceso: se le explica a dónde ir;
 *  · con acceso: entra.
 */
import { useEffect, useRef, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { LogOut, ShieldAlert } from 'lucide-react';
import { entrarConSesionDeEdvanta } from '../../aula/session';
import { Button } from '../../aula/ui/Button';
import { EmptyState, PageError, Spinner } from '../../aula/ui/States';
import { ruta } from '../base';
import { urlDelSitio } from '../lib/estructura';
import { useDocsSession } from '../session';
import { useTitulo } from '../piezas';
import { Logo } from './Marco';

export function Cargando({ texto = 'Cargando Edvanta Docs…' }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-5 px-4">
      <Logo />
      <Spinner label={texto} />
    </div>
  );
}

/** Fondo y tarjeta de las pantallas de acceso. */
export function PantallaDeAcceso({ children, ancho = 'max-w-md' }) {
  return (
    <div className="flex min-h-screen flex-col" style={{ background: 'var(--aula-gradient-hero)' }}>
      <header className="px-4 py-5 sm:px-8"><Logo /></header>
      <main id="contenido" className="flex flex-1 items-start justify-center px-4 pb-16 pt-4 sm:items-center">
        <div className={`w-full ${ancho} rounded-[var(--aula-radius-lg)] border border-[var(--aula-border)] bg-white p-6 shadow-[var(--aula-shadow)] sm:p-8`}>
          {children}
        </div>
      </main>
      <footer className="px-4 pb-6 text-center text-xs text-[var(--aula-muted)]">
        Edvanta Docs es el estudio donde el equipo de Edvanta escribe los cursos del Aula.
      </footer>
    </div>
  );
}

function SinAcceso() {
  const { logout } = useDocsSession();
  useTitulo('Sin acceso');
  return (
    <PantallaDeAcceso ancho="max-w-lg">
      <div className="flex flex-col items-center gap-3 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--aula-warning-soft)] text-[var(--aula-warning)]">
          <ShieldAlert className="h-6 w-6" aria-hidden="true" />
        </span>
        <h1 className="text-xl font-extrabold text-[var(--aula-primary)]">Tu cuenta no tiene acceso a Edvanta Docs</h1>
        <p className="text-sm leading-relaxed text-[var(--aula-muted)]">
          Edvanta Docs es el estudio del equipo que escribe los cursos. Si haces parte del equipo,
          pídele a la administración de Edvanta que te envíe la invitación a tu correo.
          Si estudias en Edvanta, tus cursos están en el Aula.
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-2">
          <Button href={urlDelSitio('/aula')}>Ir a mi aula</Button>
          <Button variant="ghost" icon={LogOut} onClick={async () => { await logout(); }}>Entrar con otra cuenta</Button>
        </div>
      </div>
    </PantallaDeAcceso>
  );
}

/** Solo muestra el estudio con una sesión de Docs. */
export function ConSesion({ children }) {
  const { status, error, refresh } = useDocsSession();
  const location = useLocation();
  const [puente, setPuente] = useState('pendiente');
  const intentado = useRef(false);

  useEffect(() => {
    if (status !== 'sin_sesion' || intentado.current) return;
    intentado.current = true;
    setPuente('probando');
    entrarConSesionDeEdvanta()
      .then((user) => (user ? refresh() : null))
      .finally(() => setPuente('listo'));
  }, [status, refresh]);

  if (status === 'cargando' || puente === 'probando' || (status === 'sin_sesion' && puente === 'pendiente')) return <Cargando />;
  if (status === 'sin_sesion') {
    const volver = `${location.pathname}${location.search}`;
    return <Navigate to={`${ruta('/entrar')}?volver=${encodeURIComponent(volver)}`} replace />;
  }
  if (status === 'sin_acceso') return <SinAcceso />;
  if (status === 'error') return <PageError error={error} onRetry={refresh} />;
  return children;
}

/** Una sección que solo existe con cierto permiso (equipo, importar…). */
export function SoloSi({ permiso, children }) {
  const { permisos } = useDocsSession();
  if (permisos[permiso]) return children;
  return (
    <EmptyState
      icon={ShieldAlert}
      title="Esta sección es de la administración"
      description="Tu cuenta no tiene permiso para abrirla. Si crees que deberías verla, escríbele a la administración de Edvanta."
      action={<Button to={ruta('/')}>Ir al tablero</Button>}
    />
  );
}
