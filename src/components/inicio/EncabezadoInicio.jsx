/**
 * ============================================================
 *  EncabezadoInicio.jsx — Encabezado de la página principal
 *
 *  Diseño aprobado el 20-dic-2026: franja azul (Profesionales ·
 *  Pacientes · Instituciones · Verificar certificado · Sobre Edvanta) y
 *  barra blanca con el logo, «Explorar», el buscador «¿Qué quieres
 *  aprender hoy?», el carrito, «Iniciar sesión» y «Aula virtual».
 *
 *  El buscador sugiere cursos reales (los que entrega la API), escuelas,
 *  recursos y servicios. Sin tildes ni palabras vacías: «registro
 *  invima» encuentra «Registro Sanitario de Medicamentos ante el
 *  INVIMA». Enter sin elegir sugerencia lleva a /buscar.
 * ============================================================
 */

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { trackEvent } from '../../utils/analytics';
import { FranjaPromo } from '../edvanta/promo';
import {
  AREA_VISIBLE, DESTACADOS_RESPALDO, ESCUELAS_INICIO, RECURSOS_INICIO, SERVICIOS_INICIO,
} from '../../data/edvanta/inicio';
import Icono from './Icono';

const VACIAS = new Set(['de', 'del', 'la', 'las', 'el', 'los', 'en', 'y', 'para', 'un', 'una', 'con', 'curso']);
export const normalizar = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

/** Todo lo que se puede buscar desde el inicio. */
export function indiceDeBusqueda(cursos) {
  // Los destacados siempre se pueden buscar, aunque la API no los traiga
  // (la fila del inicio solo recibe cursos con portada).
  const rutas = new Set(cursos.map((c) => c.to));
  const todos = [...cursos, ...DESTACADOS_RESPALDO.filter((c) => !rutas.has(c.to))];
  const deCursos = todos.map((c) => ({
    nombre: c.titulo, to: c.to, tipo: 'Curso', extra: AREA_VISIBLE[c.area] || '',
  }));
  return [
    ...deCursos,
    ...ESCUELAS_INICIO.map((e) => ({ nombre: e.nombre, to: `/escuelas/${e.slug}`, tipo: 'Escuela' })),
    ...RECURSOS_INICIO.map((r) => ({ nombre: r.nombre, to: r.to, tipo: 'Recurso' })),
    ...SERVICIOS_INICIO.map((s) => ({ nombre: s.nombre, to: s.to, tipo: 'Servicio' })),
  ];
}

/** Coincidencias de una búsqueda: todas las palabras deben aparecer. */
export function buscarEnIndice(indice, q) {
  const consulta = normalizar(q);
  const palabras = consulta.split(' ').map((w) => (w === 'cursos' ? 'curso' : w)).filter((w) => w && !VACIAS.has(w));
  if (!palabras.length) return [];
  return indice
    .filter((r) => {
      const texto = normalizar(`${r.nombre} ${r.tipo} ${r.extra || ''} ${r.to}`);
      return palabras.every((w) => texto.includes(w));
    })
    .sort((a, b) => Number(normalizar(b.nombre).includes(consulta)) - Number(normalizar(a.nombre).includes(consulta)));
}

const ICONO_DE_TIPO = { Curso: 'book', Escuela: 'cap' };

function Buscador({ cursos, alAbrir }) {
  const navigate = useNavigate();
  const id = useId();
  const formRef = useRef(null);
  const inputRef = useRef(null);
  const [q, setQ] = useState('');
  const [abierto, setAbierto] = useState(false);
  const [sel, setSel] = useState(-1);

  const indice = useMemo(() => indiceDeBusqueda(cursos), [cursos]);
  const coincidencias = useMemo(() => (q.trim() ? buscarEnIndice(indice, q) : []), [indice, q]);
  const sugerencias = useMemo(() => {
    if (q.trim()) return coincidencias.slice(0, 6);
    // Sin texto: BPM, diabetes, registro INVIMA y el vademécum.
    const pick = (to) => indice.find((r) => r.to === to);
    return [pick(DESTACADOS_RESPALDO[0].to), pick(DESTACADOS_RESPALDO[1].to), pick(DESTACADOS_RESPALDO[2].to), pick('/vademecum')].filter(Boolean);
  }, [q, coincidencias, indice]);

  useEffect(() => {
    if (!abierto) return undefined;
    const fuera = (e) => { if (formRef.current && !formRef.current.contains(e.target)) setAbierto(false); };
    document.addEventListener('mousedown', fuera);
    document.addEventListener('focusin', fuera);
    return () => { document.removeEventListener('mousedown', fuera); document.removeEventListener('focusin', fuera); };
  }, [abierto]);

  // «/» lleva al buscador desde cualquier parte de la página.
  useEffect(() => {
    const atajo = (e) => {
      const t = e.target;
      const escribiendo = t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
      if (e.key === '/' && !escribiendo && !document.querySelector('dialog[open]')) { e.preventDefault(); inputRef.current?.focus(); }
    };
    document.addEventListener('keydown', atajo);
    return () => document.removeEventListener('keydown', atajo);
  }, []);

  const abrir = () => { alAbrir(); setAbierto(true); setSel(-1); };
  const ir = (r, origen) => {
    trackEvent('busqueda_sugerencia_click', { destino: r.to, tipo: r.tipo, origen, consulta: q.trim().slice(0, 80) });
    setAbierto(false);
    navigate(r.to);
  };

  const onKeyDown = (e) => {
    if (e.key === 'Escape') { setAbierto(false); setSel(-1); return; }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    if (!abierto) abrir();
    const n = sugerencias.length;
    if (!n) return;
    setSel((s) => (s < 0 ? (e.key === 'ArrowDown' ? 0 : n - 1) : (s + (e.key === 'ArrowDown' ? 1 : -1) + n) % n));
  };

  useEffect(() => {
    if (sel >= 0) document.getElementById(`${id}-op-${sel}`)?.scrollIntoView({ block: 'nearest' });
  }, [sel, id]);

  const enviar = (e) => {
    e.preventDefault();
    if (abierto && sel >= 0 && sugerencias[sel]) { ir(sugerencias[sel], 'teclado'); return; }
    const texto = q.trim();
    trackEvent('busqueda_inicio', { consulta: texto.slice(0, 80), resultados: coincidencias.length });
    setAbierto(false);
    navigate(texto ? `/buscar?q=${encodeURIComponent(texto)}` : '/cursos');
  };

  const total = coincidencias.length;
  return (
    <form ref={formRef} className="ini-searchbox" role="search" onSubmit={enviar}>
      <div className="ini-field">
        <input
          ref={inputRef}
          type="search"
          enterKeyHint="search"
          autoComplete="off"
          maxLength={120}
          aria-label="Buscar cursos, escuelas y recursos"
          placeholder="¿Qué quieres aprender hoy?"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={abierto}
          aria-controls={`${id}-lista`}
          aria-activedescendant={abierto && sel >= 0 ? `${id}-op-${sel}` : undefined}
          value={q}
          onChange={(e) => { setQ(e.target.value); abrir(); }}
          onFocus={abrir}
          onClick={abrir}
          onKeyDown={onKeyDown}
        />
        {q && (
          <button type="button" className="ini-clear" aria-label="Borrar búsqueda" onClick={() => { setQ(''); inputRef.current?.focus(); abrir(); }}>
            <Icono nombre="close" />
          </button>
        )}
        <button type="submit" className="ini-submit" aria-label="Buscar"><Icono nombre="search" /></button>
      </div>
      {abierto && (
        <div className="ini-panel">
          <div className="ini-suggest-title" id={`${id}-titulo`}>{q.trim() ? 'Resultados sugeridos' : 'Explora en Edvanta'}</div>
          <div role="listbox" id={`${id}-lista`} aria-labelledby={`${id}-titulo`}>
            {sugerencias.length ? sugerencias.map((r, i) => (
              <a
                key={`${r.tipo}-${r.to}`}
                id={`${id}-op-${i}`}
                role="option"
                aria-selected={i === sel}
                href={r.to}
                onMouseDown={(e) => e.preventDefault()}
                onClick={(e) => { e.preventDefault(); ir(r, q.trim() ? 'sugerencia' : 'explora'); }}
              >
                <Icono nombre={ICONO_DE_TIPO[r.tipo] || 'search'} />
                <span>{r.nombre}</span>
                <small>{r.tipo}</small>
              </a>
            )) : (
              <p className="ini-empty">No encontramos coincidencias. Prueba con «calidad», «diabetes» o «INVIMA».</p>
            )}
          </div>
          <button type="submit" className="ini-all">
            {q.trim() ? (total ? `Ver resultados (${total})` : 'Ver sugerencias de búsqueda') : 'Explorar todos los cursos'}
          </button>
        </div>
      )}
    </form>
  );
}

export default function EncabezadoInicio({ cursos = [] }) {
  const { user } = useAuth();
  const { count, openCart } = useCart();
  const [menu, setMenu] = useState(false);
  const barRef = useRef(null);
  const botonRef = useRef(null);

  useEffect(() => {
    if (!menu) return undefined;
    const fuera = (e) => { if (barRef.current && !barRef.current.contains(e.target)) setMenu(false); };
    const esc = (e) => { if (e.key === 'Escape') { setMenu(false); botonRef.current?.focus(); } };
    document.addEventListener('mousedown', fuera);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', fuera); document.removeEventListener('keydown', esc); };
  }, [menu]);

  const clic = (item) => () => { trackEvent('nav_click', { item }); setMenu(false); };

  return (
    <header className="ini-header">
      <FranjaPromo />
      <nav className="ini-utility" aria-label="Públicos y servicios">
        <div className="ini-wrap">
          <Link to="/" aria-current="page">Profesionales</Link>
          <Link to="/contigo" onClick={clic('publico_pacientes')}>Pacientes</Link>
          <Link to="/instituciones" onClick={clic('publico_instituciones')}>Instituciones</Link>
          <Link className="ini-verify" to="/certificados"><Icono nombre="verify" />Verificar certificado</Link>
          <Link className="ini-info" to="/sobre-edvanta">Sobre Edvanta</Link>
        </div>
      </nav>
      <div className="ini-bar">
        <div className="ini-wrap" ref={barRef}>
          <Link className="ini-brand" to="/" aria-label="Edvanta, inicio">
            <img src="/img/logo-edvanta.svg" width="170" height="92" alt="Edvanta" fetchpriority="high" />
          </Link>
          <button
            ref={botonRef}
            type="button"
            className="ini-explore"
            aria-label="Explorar el catálogo y los recursos"
            aria-expanded={menu}
            aria-controls="ini-menu"
            onClick={() => { setMenu((v) => !v); trackEvent('nav_click', { item: 'explorar_open' }); }}
          >
            <span>Explorar</span>
            <Icono nombre="down" className="ini-ico-down" />
            <Icono nombre="menu" className="ini-ico-menu" />
          </button>
          {menu && (
            <nav id="ini-menu" className="ini-menu" aria-label="Explorar">
              <div>
                <strong>Escuelas</strong>
                {ESCUELAS_INICIO.map((e) => (
                  <Link key={e.slug} to={`/escuelas/${e.slug}`} onClick={clic(`/escuelas/${e.slug}`)}>{e.nombre}</Link>
                ))}
                <Link to="/cursos" className="ini-link" onClick={clic('/cursos')}>Catálogo completo</Link>
              </div>
              <div>
                <strong>Recursos</strong>
                {RECURSOS_INICIO.map((r) => <Link key={r.to} to={r.to} onClick={clic(r.to)}>{r.nombre}</Link>)}
                <Link to="/certificados" onClick={clic('/certificados')}>Verificar certificado</Link>
              </div>
            </nav>
          )}
          <Buscador cursos={cursos} alAbrir={() => setMenu(false)} />
          <button
            type="button"
            onClick={openCart}
            className={`ini-cart${count > 0 ? ' ini-cart-lleno' : ''}`}
            aria-label={count > 0 ? `Abrir carrito, ${count} ${count === 1 ? 'artículo' : 'artículos'}` : 'Abrir carrito'}
          >
            <Icono nombre="cart" />
            {count > 0 && <b aria-hidden="true">{count}</b>}
          </button>
          {!user && <Link className="ini-login" to="/cuenta" onClick={clic('acceder')}>Iniciar sesión</Link>}
          <Link className="ini-classroom ini-btn" to="/aula" onClick={clic('aula_virtual')}>
            <Icono nombre="cap" />Aula virtual
          </Link>
        </div>
      </div>
    </header>
  );
}
