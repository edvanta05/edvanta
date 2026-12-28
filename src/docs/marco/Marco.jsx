/**
 * El marco del estudio: barra lateral según los permisos, buscador de
 * clases y menú de la cuenta. En el celular la barra lateral se abre como
 * panel desde el botón de menú.
 */
import { Suspense, useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  BookMarked, ChevronDown, ClipboardCheck, ExternalLink, FileSpreadsheet, KeyRound, LayoutDashboard,
  LayoutTemplate, Library, LogOut, Menu, Users, X,
} from 'lucide-react';
import { LoadingBlock } from '../../aula/ui/States';
import { ruta } from '../base';
import { ROL } from '../lib/estados';
import { urlDelSitio } from '../lib/estructura';
import { Avatar } from '../piezas';
import { useDocsSession } from '../session';
import Buscador from './Buscador';

/** Las secciones del estudio y quién las ve. La API decide igual: esto solo esconde lo que no aplica. */
export function seccionesPara(permisos = {}) {
  return [
    {
      titulo: 'Producción',
      items: [
        { to: ruta('/'), label: 'Tablero', icon: LayoutDashboard, end: true },
        { to: ruta('/cursos'), label: 'Cursos', icon: Library },
        (permisos.admin || permisos.revisar !== false) && { to: ruta('/revision'), label: 'Revisión', icon: ClipboardCheck },
      ].filter(Boolean),
    },
    {
      titulo: 'Organización',
      items: [
        permisos.equipo && { to: ruta('/equipo'), label: 'Equipo', icon: Users },
        permisos.importar && { to: ruta('/importar'), label: 'Importar cursos', icon: FileSpreadsheet },
      ].filter(Boolean),
    },
    {
      titulo: 'Recursos',
      items: [
        { to: ruta('/plantillas'), label: 'Plantillas', icon: LayoutTemplate },
        { to: ruta('/guia'), label: 'Guía de redacción', icon: BookMarked },
      ],
    },
  ].filter((s) => s.items.length);
}

/**
 * El logo de Edvanta enlaza siempre a «/» (regla del sitio, AGENTS.md): en
 * docs.edvanta.co es el tablero; en edvanta.co/docs, el inicio de Edvanta.
 * «Docs» lleva siempre al tablero del estudio.
 */
export function Logo({ compacto = false }) {
  return (
    <span className="flex items-center gap-2.5">
      <Link to="/" className="shrink-0 rounded-[var(--aula-radius-sm)]" aria-label="Edvanta, ir al inicio">
        <img src="/img/logo-edvanta.png" alt="" width="931" height="512" className="h-9 w-auto" />
      </Link>
      <Link to={ruta('/')} className="flex flex-col rounded-[var(--aula-radius-sm)] border-l border-[var(--aula-border)] pl-2.5 leading-none" aria-label="Edvanta Docs, ir al tablero">
        <span className="font-[family-name:var(--aula-font-display)] text-[15px] font-extrabold tracking-[-0.01em] text-[var(--aula-primary)]">Docs</span>
        {!compacto && <span className="mt-1 text-xs font-semibold text-[var(--aula-subtle)]">Estudio de cursos</span>}
      </Link>
    </span>
  );
}

function Navegacion({ permisos, esAdmin }) {
  return (
    <nav aria-label="Edvanta Docs" className="flex flex-col gap-5">
      {seccionesPara(permisos).map((s) => (
        <div key={s.titulo}>
          <p className="px-3 pb-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[var(--aula-subtle)]">{s.titulo}</p>
          <ul className="flex flex-col gap-0.5">
            {s.items.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => `flex h-10 items-center gap-2.5 rounded-[var(--aula-radius-sm)] px-3 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[var(--aula-primary-soft)] text-[var(--aula-primary)]'
                      : 'text-[var(--aula-muted)] hover:bg-[var(--aula-surface-muted)] hover:text-[var(--aula-text)]'
                  }`}
                >
                  <item.icon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
      {esAdmin && (
        <div className="border-t border-[var(--aula-border)] pt-4">
          <a href={urlDelSitio('/aula/admin/cursos')} className="flex h-10 items-center gap-2.5 rounded-[var(--aula-radius-sm)] px-3 text-sm font-semibold text-[var(--aula-muted)] hover:bg-[var(--aula-surface-muted)] hover:text-[var(--aula-text)]">
            <ExternalLink className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
            Administración del Aula
          </a>
        </div>
      )}
    </nav>
  );
}

function MenuCuenta() {
  const { user, esAdmin, logout } = useDocsSession();
  const [abierto, setAbierto] = useState(false);
  const [saliendo, setSaliendo] = useState(false);
  const ref = useRef(null);
  const botonRef = useRef(null);
  const navigate = useNavigate();
  const nombre = user?.fullName || `${user?.firstName || ''} ${user?.lastName || ''}`.trim() || user?.email;

  useEffect(() => {
    if (!abierto) return undefined;
    const onDown = (e) => { if (!ref.current?.contains(e.target)) setAbierto(false); };
    const onKey = (e) => { if (e.key === 'Escape') { setAbierto(false); botonRef.current?.focus(); } };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    requestAnimationFrame(() => ref.current?.querySelector('[role="menuitem"]')?.focus());
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [abierto]);

  const onMenuKey = (e) => {
    const items = [...(ref.current?.querySelectorAll('[role="menuitem"]') || [])];
    const i = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length]?.focus(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length]?.focus(); }
  };

  const salir = async () => {
    setSaliendo(true);
    await logout();
    navigate(ruta('/entrar'), { replace: true });
  };

  const item = 'flex w-full items-center gap-2.5 rounded-[var(--aula-radius-sm)] px-3 py-2 text-left text-sm hover:bg-[var(--aula-surface-muted)] focus:bg-[var(--aula-surface-muted)] focus:outline-none';
  return (
    <div className="relative" ref={ref}>
      <button
        ref={botonRef}
        type="button"
        onClick={() => setAbierto((v) => !v)}
        aria-expanded={abierto}
        aria-haspopup="menu"
        aria-label={`Tu cuenta: ${nombre}`}
        className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 hover:bg-[var(--aula-neutral-soft)]"
      >
        <Avatar persona={{ id: user?.id, nombre }} />
        <span className="hidden text-left leading-tight md:block">
          <span className="block max-w-[10rem] truncate text-sm font-semibold">{user?.firstName || nombre}</span>
          <span className="block text-xs text-[var(--aula-muted)]">{ROL[user?.role] || ''}</span>
        </span>
        <ChevronDown className="h-4 w-4 text-[var(--aula-muted)]" aria-hidden="true" />
      </button>
      {abierto && (
        <div role="menu" aria-label="Tu cuenta" onKeyDown={onMenuKey} className="absolute right-0 top-full z-50 mt-1.5 w-64 rounded-[var(--aula-radius)] border border-[var(--aula-border)] bg-white p-1.5 shadow-[var(--aula-shadow-lg)]">
          <div className="border-b border-[var(--aula-border)] px-3 pb-2.5 pt-1.5">
            <p className="truncate text-sm font-semibold">{nombre}</p>
            <p className="truncate text-xs text-[var(--aula-muted)]">{user?.email}</p>
          </div>
          <Link role="menuitem" to={ruta('/cuenta')} onClick={() => setAbierto(false)} className={`mt-1 ${item}`}>
            <KeyRound className="h-4 w-4 text-[var(--aula-muted)]" aria-hidden="true" /> Mi cuenta
          </Link>
          <Link role="menuitem" to={ruta('/guia')} onClick={() => setAbierto(false)} className={item}>
            <BookMarked className="h-4 w-4 text-[var(--aula-muted)]" aria-hidden="true" /> Guía de redacción
          </Link>
          {esAdmin && (
            <a role="menuitem" href={urlDelSitio('/aula/admin')} className={item}>
              <ExternalLink className="h-4 w-4 text-[var(--aula-muted)]" aria-hidden="true" /> Ir al Aula
            </a>
          )}
          <button role="menuitem" type="button" onClick={salir} disabled={saliendo} className={`${item} disabled:opacity-60`}>
            <LogOut className="h-4 w-4 text-[var(--aula-muted)]" aria-hidden="true" /> {saliendo ? 'Cerrando sesión…' : 'Cerrar sesión'}
          </button>
        </div>
      )}
    </div>
  );
}

const Pagina = () => (
  <Suspense fallback={<LoadingBlock rows={4} label="Cargando la página" />}>
    <Outlet />
  </Suspense>
);

export default function Marco() {
  const { permisos, esAdmin } = useDocsSession();
  const [panel, setPanel] = useState(false);
  const location = useLocation();
  const panelRef = useRef(null);

  useEffect(() => { setPanel(false); }, [location.pathname]);
  useEffect(() => {
    if (!panel) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setPanel(false); };
    document.addEventListener('keydown', onKey);
    panelRef.current?.querySelector('a')?.focus();
    return () => document.removeEventListener('keydown', onKey);
  }, [panel]);

  return (
    <div className="min-h-screen lg:pl-64">
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-[var(--aula-radius-sm)] focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:shadow-[var(--aula-shadow-lg)]">
        Ir al contenido
      </a>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-[var(--aula-border)] bg-white lg:flex">
        <div className="flex h-16 shrink-0 items-center px-5"><Logo /></div>
        <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-6 pt-3">
          <Navegacion permisos={permisos} esAdmin={esAdmin} />
        </div>
      </aside>

      {panel && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-[rgba(23,34,59,0.45)]" aria-hidden="true" onClick={() => setPanel(false)} />
          <div ref={panelRef} role="dialog" aria-modal="true" aria-label="Menú de Edvanta Docs" className="absolute inset-y-0 left-0 flex w-[min(85vw,300px)] flex-col bg-white shadow-[var(--aula-shadow-lg)]">
            <div className="flex h-16 shrink-0 items-center justify-between px-4">
              <Logo />
              <button type="button" onClick={() => setPanel(false)} aria-label="Cerrar menú" className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--aula-radius-sm)] hover:bg-[var(--aula-neutral-soft)]">
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-6 pt-2">
              <Navegacion permisos={permisos} esAdmin={esAdmin} />
            </div>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-20 border-b border-[var(--aula-border)] bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
        <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--aula-radius-sm)] hover:bg-[var(--aula-neutral-soft)] lg:hidden"
            onClick={() => setPanel(true)}
            aria-label="Abrir menú"
            aria-expanded={panel}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
          <div className="hidden shrink-0 sm:block lg:hidden"><Logo compacto /></div>
          <Buscador className="min-w-0 max-w-xl flex-1" />
          <div className="ml-auto shrink-0"><MenuCuenta /></div>
        </div>
      </header>
      <main id="contenido" tabIndex={-1} className="mx-auto w-full max-w-[1400px] px-4 py-6 focus:outline-none sm:px-6 sm:py-8 lg:px-8">
        <Pagina />
      </main>
    </div>
  );
}
