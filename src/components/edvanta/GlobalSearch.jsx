import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Compass, FileText, GraduationCap, MonitorPlay, Route as RouteIcon, Search, Wrench, X } from 'lucide-react';
import { CURSOS_PARA_EMPEZAR } from '../../config/navEdvanta';

/*
 * El índice de búsqueda (lib/edvanta/search → contentGraph) trae el catálogo
 * completo de artículos: unos 1,6 MB de JavaScript (212 KiB comprimidos).
 * Antes se cargaba en todas las páginas con la cabecera, aunque nadie
 * buscara (PageSpeed, 21-dic-2026). Ahora se pide al entrar al campo.
 */
let motorPedido = null;
const pedirMotor = () => {
  motorPedido ??= import('../../lib/edvanta/search').catch((e) => { motorPedido = null; throw e; });
  return motorPedido;
};

const TYPE_ICON = { careerArea: Compass, course: GraduationCap, learningRoute: RouteIcon, tool: Wrench, article: FileText };
const SUGERENCIAS = CURSOS_PARA_EMPEZAR.map((c) => ({ id: c.to, title: c.label, route: c.to, typeLabel: 'Curso', Icono: MonitorPlay }));
const CUANTOS = 7;

function useDebounced(value, delay = 160) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setV(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return v;
}

/**
 * Buscador global de Edvanta: el campo del encabezado, con sugerencias.
 * - Atajos: "/" o Ctrl/Cmd+K para ir al campo; Escape para cerrar.
 * - Flechas y Enter recorren las sugerencias; Enter sin elegir abre /buscar.
 * - Sin JavaScript es un formulario normal que lleva a /buscar.
 *
 * El encabezado decide qué panel está abierto (`abierto`, `onCambiar`). Si no
 * se le pasan, el buscador lleva su propio estado.
 */
export default function GlobalSearch({ abierto, onCambiar }) {
  const [propio, setPropio] = useState(false);
  const open = abierto ?? propio;
  const setOpen = onCambiar ?? setPropio;
  const [q, setQ] = useState('');
  const [activa, setActiva] = useState(-1);
  const campo = useRef(null);
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  const buscado = useDebounced(q, 160).trim();
  const [motor, setMotor] = useState(null);
  const [errorMotor, setErrorMotor] = useState(false);
  const base = useId();

  const cargar = useCallback(() => {
    setErrorMotor(false);
    pedirMotor().then((m) => setMotor(m)).catch(() => setErrorMotor(true));
  }, []);

  useEffect(() => {
    if (open && !motor) cargar();
  }, [open, motor, cargar]);

  // Al cambiar de página queda limpio.
  useEffect(() => { setQ(''); setActiva(-1); }, [pathname, search]);
  useEffect(() => setActiva(-1), [buscado, open]);

  const opciones = useMemo(() => {
    if (!buscado) return SUGERENCIAS;
    if (!motor) return [];
    const nodos = motor.searchContent(buscado, { limit: CUANTOS }).flat.map((x) => x.node);
    if (!nodos.length) return [];
    return [
      ...nodos.map((n) => ({ ...n, Icono: TYPE_ICON[n.type] || FileText })),
      { id: 'todos', title: `Ver todos los resultados de “${buscado}”`, route: `/buscar?q=${encodeURIComponent(buscado)}`, Icono: Search, todos: true },
    ];
  }, [buscado, motor]);

  // Abrir con "/" o Cmd/Ctrl+K
  useEffect(() => {
    const onKey = (e) => {
      const tag = (e.target?.tagName || '').toLowerCase();
      const typing = tag === 'input' || tag === 'textarea' || tag === 'select' || e.target?.isContentEditable;
      if ((e.key === '/' && !typing) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        campo.current?.focus();
        setOpen(true);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [setOpen]);

  const irA = (o) => {
    setOpen(false);
    campo.current?.blur();
    if (o.externalUrl) window.open(o.externalUrl, '_blank', 'noopener,noreferrer');
    else navigate(o.route || '/');
  };

  const enviar = (e) => {
    e.preventDefault();
    const termino = q.trim();
    if (!termino) { campo.current?.focus(); setOpen(true); return; }
    irA({ route: `/buscar?q=${encodeURIComponent(termino)}` });
  };

  const conTeclas = (e) => {
    if (e.key === 'Escape') {
      if (open) { e.preventDefault(); setOpen(false); }
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) { setOpen(true); return; }
      const paso = e.key === 'ArrowDown' ? 1 : -1;
      setActiva((i) => (opciones.length ? (i + paso + opciones.length + (i < 0 && paso < 0 ? 1 : 0)) % opciones.length : -1));
    } else if (e.key === 'Enter' && open && opciones[activa]) {
      e.preventDefault();
      irA(opciones[activa]);
    }
  };

  const idOpcion = (i) => `${base}-o${i}`;
  const cargando = Boolean(buscado) && !motor;

  return (
    <form
      className="sb"
      role="search"
      action="/buscar"
      onSubmit={enviar}
      onBlur={(e) => { if (open && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
    >
      <div className="fld">
        <Search className="i" aria-hidden="true" />
        <input
          ref={campo}
          type="search"
          name="q"
          autoComplete="off"
          role="combobox"
          aria-label="Buscar en Edvanta"
          aria-expanded={open}
          aria-controls={`${base}-lista`}
          aria-autocomplete="list"
          aria-activedescendant={open && activa >= 0 ? idOpcion(activa) : undefined}
          placeholder="Busca cursos, rutas o temas"
          value={q}
          onChange={(e) => { setQ(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onClick={() => setOpen(true)}
          onKeyDown={conTeclas}
        />
        {q && <button className="clr" type="button" aria-label="Borrar la búsqueda" onClick={() => { setQ(''); campo.current?.focus(); }}><X className="i" aria-hidden="true" /></button>}
        <button className="go" type="submit" aria-label="Buscar"><ArrowRight className="i" aria-hidden="true" /></button>
      </div>
      {open && (
        <div className="sug">
          <b id={`${base}-t`}>{buscado ? 'Resultados' : 'Cursos para empezar'}</b>
          <div id={`${base}-lista`} role="listbox" aria-labelledby={`${base}-t`}>
            {opciones.map((o, i) => {
              const contenido = <><o.Icono className="i" aria-hidden="true" /><span>{o.title}</span>{o.typeLabel && <small>{o.typeLabel}</small>}</>;
              const comunes = {
                id: idOpcion(i),
                role: 'option',
                'aria-selected': i === activa,
                className: [i === activa && 'act-op', o.todos && 'todos'].filter(Boolean).join(' ') || undefined,
                onClick: () => setOpen(false),
              };
              return o.externalUrl
                ? <a key={o.id} href={o.externalUrl} target="_blank" rel="noopener noreferrer" {...comunes}>{contenido}</a>
                : <Link key={o.id} to={o.route || '/'} {...comunes}>{contenido}</Link>;
            })}
          </div>
          <div role="status">
            {cargando && !errorMotor && <p>Cargando el buscador…</p>}
            {cargando && errorMotor && (
              <p>No se pudo cargar el buscador. Revisa tu conexión. <button type="button" className="lk" onClick={cargar}>Reintentar</button></p>
            )}
            {buscado && motor && !opciones.length && <p>No encontramos resultados para “{buscado}”. Prueba con un área (calidad, regulatorios) o un tema (BPM, farmacovigilancia).</p>}
          </div>
        </div>
      )}
    </form>
  );
}
