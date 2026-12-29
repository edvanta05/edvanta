/** Marco de Studio: menú plegable, búsqueda global y modo concentración. */
import { Suspense, useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, LogOut, Menu, PanelLeftClose, PanelLeftOpen, Search, X } from 'lucide-react';
import { useAulaSession } from '../aula/session';
import { useDebounced } from '../aula/hooks';
import { LoadingBlock } from '../aula/ui/States';
import { get } from './api';
import { useStudio } from './contexto';
import { NAV } from './nav';
import Estado from './componentes/Estado';

const PLEGADO = 'edvanta.studio.plegado';
const guardado = () => { try { return localStorage.getItem(PLEGADO) === '1'; } catch { return false; } };

function Buscador() {
  const [q, setQ] = useState('');
  const [res, setRes] = useState(null);
  const [activo, setActivo] = useState(0);
  const texto = useDebounced(q.trim(), 250);
  const { tipos } = useStudio();
  const ir = useNavigate();
  const caja = useRef(null);
  const campo = useRef(null);
  useEffect(() => {
    if (texto.length < 2) { setRes(null); return undefined; }
    const c = new AbortController();
    Promise.all([get(`/contenidos?pageSize=8&q=${encodeURIComponent(texto)}`, { signal: c.signal }), get(`/cursos?q=${encodeURIComponent(texto)}`, { signal: c.signal })])
      .then(([a, b]) => { setActivo(0); setRes([...a.items.map((x) => ({ a: `/studio/contenido/${x.id}`, titulo: x.titulo, clase: tipos[x.tipo]?.nombre, estado: x.estado })), ...b.cursos.slice(0, 6).map((x) => ({ a: `/studio/cursos/${x.id}`, titulo: x.titulo, clase: 'Curso' }))]); })
      .catch(() => {});
    return () => c.abort();
  }, [texto, tipos]);
  useEffect(() => {
    const tecla = (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); campo.current?.focus(); } };
    const fuera = (e) => { if (!caja.current?.contains(e.target)) setRes(null); };
    document.addEventListener('keydown', tecla); document.addEventListener('mousedown', fuera);
    return () => { document.removeEventListener('keydown', tecla); document.removeEventListener('mousedown', fuera); };
  }, []);
  const abrir = (r) => { setQ(''); setRes(null); ir(r.a); };
  const teclas = (e) => {
    if (e.key === 'Escape') setRes(null);
    if (!res?.length) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); setActivo((i) => (i + 1) % res.length); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActivo((i) => (i - 1 + res.length) % res.length); }
    if (e.key === 'Enter') { e.preventDefault(); abrir(res[activo]); }
  };
  return (
    <div ref={caja} className="relative w-full max-w-xl">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--aula-subtle)]" aria-hidden="true" />
      <input ref={campo} type="search" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={teclas} role="combobox" aria-expanded={Boolean(res)} aria-controls="studio-resultados"
        aria-activedescendant={res?.length ? `studio-r-${activo}` : undefined} aria-label="Buscar en Studio" placeholder="Buscar contenidos y cursos (Ctrl K)" className="studio-buscador" />
      {res && (
        <ul id="studio-resultados" role="listbox" className="absolute left-0 right-0 top-full z-50 mt-1 max-h-96 overflow-auto rounded-xl border border-[var(--aula-border)] bg-white p-1.5 shadow-[var(--aula-shadow-lg)]">
          {res.length === 0 && <li className="px-3 py-2 text-sm text-[var(--aula-muted)]">Nada en Studio con «{texto}». El contenido del sitio que aún no se ha traído se busca en su sección.</li>}
          {res.map((r, i) => (
            <li key={r.a} id={`studio-r-${i}`} role="option" aria-selected={i === activo} onMouseDown={() => abrir(r)} onMouseEnter={() => setActivo(i)}
              className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm ${i === activo ? 'bg-[var(--studio-suave)]' : ''}`}>
              <span className="min-w-0"><span className="block truncate font-semibold">{r.titulo}</span><span className="text-xs text-[var(--aula-muted)]">{r.clase}</span></span>
              {r.estado && <Estado estado={r.estado} />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Marco() {
  const [plegado, setPlegado] = useState(guardado);
  const [cajon, setCajon] = useState(false);
  const { user, logout } = useAulaSession();
  const { puede, roles, cursos } = useStudio();
  const { pathname } = useLocation();
  useEffect(() => { setCajon(false); }, [pathname]);
  const plegar = () => setPlegado((v) => { try { localStorage.setItem(PLEGADO, v ? '0' : '1'); } catch { /* sin almacenamiento */ } return !v; });
  const salir = async () => { await logout(); window.location.replace('/'); };
  const corto = plegado && !cajon;

  return (
    <div className="aula-root studio min-h-screen lg:flex" data-plegado={corto || undefined}>
      <a href="#studio-contenido" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-3 focus:py-2">Ir al contenido</a>
      {cajon && <button type="button" aria-label="Cerrar el menú" className="fixed inset-0 z-40 bg-black/30 lg:hidden" onClick={() => setCajon(false)} />}
      <aside className={`studio-lateral ${cajon ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="flex h-16 items-center justify-between gap-2 px-4">
          <div className="flex min-w-0 items-center gap-2.5">
            {corto ? <Link to="/studio" aria-label="Edvanta Studio, tablero" className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--studio-morado)] font-bold text-white">E</Link> : (
              <>
                <Link to="/" aria-label="Ir al inicio de Edvanta"><img src="/img/logo-edvanta.png" alt="" width="931" height="512" className="h-9 w-auto" /></Link>
                <Link to="/studio" className="border-l border-[var(--aula-border)] pl-2.5 text-sm font-bold text-[var(--studio-morado)]">Studio</Link>
              </>
            )}
          </div>
          <button type="button" className="studio-icono lg:hidden" onClick={() => setCajon(false)} aria-label="Cerrar el menú"><X className="h-5 w-5" /></button>
        </div>
        <nav aria-label="Edvanta Studio" className="flex-1 overflow-y-auto px-3 pb-4">
          {NAV.map((g) => {
            const items = g.items.filter((i) => (!i.permiso || puede(i.permiso)) && (!i.sitio || !cursos) && (!i.externo || user?.role === 'admin'));
            return items.length > 0 && (
              <div key={g.titulo} className="mt-4 first:mt-1">
                {!corto && <p className="px-3 pb-1 text-xs font-bold uppercase tracking-[0.1em] text-[var(--aula-subtle)]">{g.titulo}</p>}
                <ul className="space-y-0.5">{items.map(({ a, nombre, icono: Icono, fin, externo }) => (
                  <li key={a}><NavLink to={a} end={fin} title={corto ? nombre : undefined} aria-label={corto ? nombre : undefined} className={({ isActive }) => `studio-enlace ${isActive ? 'es-activo' : ''}`}>
                    <Icono className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />{!corto && <span className="truncate">{nombre}</span>}{!corto && externo && <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-[var(--aula-subtle)]" aria-label="se abre en el aula" />}
                  </NavLink></li>
                ))}</ul>
              </div>
            );
          })}
        </nav>
        <button type="button" onClick={plegar} className="studio-enlace m-3 hidden lg:flex" aria-label={plegado ? 'Abrir el menú' : 'Plegar el menú'}>
          {plegado ? <PanelLeftOpen className="h-[18px] w-[18px]" /> : <><PanelLeftClose className="h-[18px] w-[18px]" /> Plegar el menú</>}
        </button>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="studio-barra">
          <button type="button" className="studio-icono lg:hidden" onClick={() => setCajon(true)} aria-label="Abrir el menú"><Menu className="h-5 w-5" /></button>
          <Buscador />
          <div className="ml-auto flex items-center gap-3">
            <div className="hidden text-right leading-tight md:block"><p className="text-sm font-semibold">{user?.fullName || user?.firstName}</p><p className="text-xs text-[var(--aula-muted)]">{roles.map((r) => r.nombre).join(', ')}</p></div>
            <button type="button" className="studio-icono" onClick={salir} aria-label="Cerrar sesión"><LogOut className="h-[18px] w-[18px]" /></button>
          </div>
        </header>
        <main id="studio-contenido" className="studio-pagina" tabIndex={-1}><Suspense fallback={<LoadingBlock rows={5} label="Cargando" />}><Outlet /></Suspense></main>
      </div>
    </div>
  );
}
