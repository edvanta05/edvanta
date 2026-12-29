/**
 * Editor de los bloques de Studio. Lo usan los documentos (artículos,
 * guías, landings), las plantillas y el bloque «documento» de una clase.
 *
 *   <EditorDeBloques bloques onChange={(bloques) => …} soloLectura problemas excluir raiz />
 *
 * `problemas`: [{ ruta: 'bloques.3.datos.titulo', mensaje }].
 * `excluir`: tipos que ahí no aplican (EXCLUIDOS_EN_CLASE para una clase).
 * `raiz`: en el documento principal, los problemas de otras pantallas llevan a su bloque.
 *
 * Teclado: espacio en el asa para mover con flechas; Alt+↑/↓ mueve el
 * bloque donde está el cursor; Ctrl+Z deshace fuera de un texto.
 */
import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown, ArrowUp, ChevronDown, ChevronRight, ChevronsDownUp, ChevronsUpDown, Copy, Eye, EyeOff, Plus, Redo2, Scissors, Trash2, Undo2,
} from 'lucide-react';
import { BLOQUES } from '../../../api/lib/estudio/bloques.js';
import { MAX_BLOQUES, nuevoId, textosDeDocumento } from '../../../api/lib/estudio/documento.js';
import { htmlABloques } from '../../../api/lib/estudio/importar.js';
import DocumentoStudio from '../../components/studio/DocumentoStudio';
import { Button, IconButton } from '../../aula/ui/Button';
import { ActionMenu } from '../../aula/ui/Menu';
import { DragHandle, SortableItem, SortableList } from '../../aula/ui/Sortable';
import { useToast } from '../../aula/ui/Toast';
import { urlDeMedioPublico } from '../api';
import CampoRico from './CampoRico';
import { ajustar, CamposDeBloque, nuevoDato } from './bloques/Campos';
import { useHistorial } from './bloques/historial';
import { ICONOS } from './bloques/iconos';
import Paleta from './bloques/Paleta';
import { sinEtiquetas } from './limpiar';
import './editor.css';

export const EXCLUIDOS_EN_CLASE = ['testimonio', 'componente', 'hero'];
const CON_VISTA = new Set(['formula', 'flujo', 'ishikawa', 'matriz_riesgo', 'mapa', 'grafico', 'linea_tiempo']);
const NINGUNO = [];
const resumenDe = (b) => { try { return sinEtiquetas(textosDeDocumento({ bloques: [b] })[0]?.texto).replace(/\[@\d+\]/g, '').slice(0, 110); } catch { return ''; } };

/** El HTML de un texto puede separarse si trae encabezados o tablas. */
const separable = (b) => b.tipo === 'texto' && /<(h[2-6]|table|hr)[\s>]/i.test(b.datos.html || '');

const Bloque = memo(({ b, i, total, plegado, errores, generales, acciones, soloLectura, raiz }) => {
  const def = BLOQUES[b.tipo];
  const Icono = ICONOS[b.tipo];
  const [vista, setVista] = useState(true);
  const caja = useRef(null);
  const ruta = `bloques.${i}.datos`;
  const n = Object.keys(errores).length + generales.length;
  const onDatos = useCallback((fn) => acciones.datos(b.id, fn), [acciones, b.id]);
  const doc = useMemo(() => (CON_VISTA.has(b.tipo) ? { bloques: [b] } : null), [b]);
  useEffect(() => {
    const el = caja.current;
    const abrir = () => acciones.plegar(b.id, false);
    el?.addEventListener('studio:abrir', abrir);
    return () => el?.removeEventListener('studio:abrir', abrir);
  }, [acciones, b.id]);
  const teclas = (e) => {
    if (soloLectura || !e.altKey || !['ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault(); e.stopPropagation(); acciones.mover(b.id, e.key === 'ArrowUp' ? -1 : 1);
  };
  const directo = b.tipo === 'texto' || b.tipo === 'encabezado';
  let cuerpo;
  if (b.tipo === 'texto') {
    cuerpo = (
      <CampoRico variante="libre" sinEtiqueta etiqueta={`Texto, bloque ${i + 1}`} valor={b.datos.html} soloLectura={soloLectura} filas={1} error={errores[`${ruta}.html`]}
        onChange={(html) => onDatos((d) => ({ ...d, html }))} onBarra={(p) => acciones.barra(b.id, p)} onPegarBloques={(html) => acciones.pegar(b.id, html)} />
    );
  } else if (b.tipo === 'encabezado') {
    cuerpo = (
      <div className="flex items-start gap-1">
        <select aria-label="Nivel del encabezado" disabled={soloLectura} value={b.datos.nivel} onChange={(e) => onDatos((d) => ({ ...d, nivel: e.target.value }))} className="mt-1.5 h-8 rounded-lg border border-[var(--aula-border)] bg-white pl-1.5 pr-6 text-xs font-bold text-[var(--aula-muted)]">
          {def.campos[1].opciones.map(([v]) => <option key={v} value={v}>H{v}</option>)}
        </select>
        <div className={`min-w-0 flex-1 font-bold ${b.datos.nivel === '2' ? '[&_.ed-texto]:text-xl' : '[&_.ed-texto]:text-base'}`}>
          <CampoRico plano variante="libre" sinEtiqueta etiqueta={`Encabezado, bloque ${i + 1}`} sugerencia="Título de la sección" valor={b.datos.texto} max={200} soloLectura={soloLectura} error={errores[`${ruta}.texto`]} onChange={(texto) => onDatos((d) => ({ ...d, texto }))} />
        </div>
      </div>
    );
  } else if (b.tipo === 'separador') cuerpo = <hr className="my-1 border-t border-[var(--aula-border-strong)]" />;
  else {
    cuerpo = (
      <>
        {doc && vista && <div className="ed-vista"><DocumentoStudio doc={doc} medio={urlDeMedioPublico} conReferencias={false} /></div>}
        <CamposDeBloque tipo={b.tipo} campos={def.campos} datos={b.datos} ruta={ruta} errores={errores} onDatos={onDatos} soloLectura={soloLectura} />
      </>
    );
  }
  return (
    <SortableItem id={b.id} as="div" className="">
      <section ref={caja} id={`studio-b-${b.id}`} data-ruta={raiz ? `bloques.${i}` : undefined} aria-label={`Bloque ${i + 1}: ${def.etiqueta}`} onKeyDown={teclas} tabIndex={-1} className={`ed-bloque ${n ? 'con-problemas' : ''}`}>
        <div className="ed-bloque-cab">
          {!soloLectura && <DragHandle label={`Mover el bloque ${i + 1} (${def.etiqueta})`} />}
          <button type="button" className="ed-nombre" aria-expanded={!plegado} onClick={() => acciones.plegar(b.id, !plegado)}>
            {plegado ? <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> : <ChevronDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
            <Icono className="h-3.5 w-3.5 shrink-0 text-[#5E51A8]" aria-hidden="true" /><span className="shrink-0">{def.etiqueta}</span>
            {plegado && <span className="truncate font-normal">{resumenDe(b)}</span>}
          </button>
          {n > 0 && <span className="rounded-full bg-[var(--aula-danger-soft)] px-2 py-0.5 text-[11px] font-bold text-[var(--aula-danger)]">{n === 1 ? '1 pendiente' : `${n} pendientes`}</span>}
          {doc && !plegado && <IconButton size="sm" icon={vista ? EyeOff : Eye} label={vista ? 'Ocultar la vista' : 'Ver cómo queda'} onClick={() => setVista((v) => !v)} />}
          {!soloLectura && (
            <>
              <IconButton size="sm" icon={ArrowUp} label={`Subir el bloque ${i + 1}`} disabled={i === 0} onClick={() => acciones.mover(b.id, -1)} />
              <IconButton size="sm" icon={ArrowDown} label={`Bajar el bloque ${i + 1}`} disabled={i === total - 1} onClick={() => acciones.mover(b.id, 1)} />
              <ActionMenu size="sm" label={`Acciones del bloque ${i + 1}`} items={[
                { label: 'Agregar un bloque debajo', icon: Plus, onSelect: () => acciones.paleta(i + 1) },
                { label: 'Duplicar', icon: Copy, onSelect: () => acciones.duplicar(b.id) },
                ...(separable(b) ? [{ label: 'Separar en bloques', icon: Scissors, hint: 'Los títulos y las tablas pasan a ser bloques.', onSelect: () => acciones.separar(b.id) }] : []),
                'separator', { label: 'Eliminar', icon: Trash2, tone: 'danger', onSelect: () => acciones.eliminar(b.id) }]} />
            </>
          )}
        </div>
        {!plegado && <div className={`ed-bloque-cuerpo ${directo ? 'es-directo' : ''}`}>{cuerpo}{generales.map((g) => <p key={g} role="alert" className="ed-error mt-2">{g}</p>)}</div>}
      </section>
    </SortableItem>
  );
});

function Hueco({ i, onAgregar }) {
  return <div className="ed-hueco"><button type="button" onClick={() => onAgregar(i)} aria-label={i === 0 ? 'Agregar un bloque al principio' : `Agregar un bloque después del bloque ${i}`}><Plus className="h-3 w-3" aria-hidden="true" /> Agregar</button></div>;
}

export default function EditorDeBloques({ bloques = NINGUNO, onChange, soloLectura = false, problemas = NINGUNO, excluir = NINGUNO, raiz = false }) {
  const toast = useToast();
  const { cambiar, deshacer, rehacer, hayAntes, hayDespues } = useHistorial(bloques, onChange);
  const [plegados, setPlegados] = useState(() => new Set());
  const [paleta, setPaleta] = useState(null); // { i } o { reemplaza, antes, despues }
  const zona = useRef(null);
  const enfocar = useRef(null);

  useEffect(() => {
    if (!enfocar.current) return;
    const el = document.getElementById(`studio-b-${enfocar.current}`);
    if (!el) return;
    enfocar.current = null;
    el.scrollIntoView({ block: 'nearest' });
    (el.querySelector('.ed-bloque-cuerpo :is([role="textbox"], input, textarea, select, button)') || el).focus({ preventScroll: true });
  });

  const acciones = useMemo(() => {
    const cabe = (l, n = 1) => { if (l.length + n <= MAX_BLOQUES) return true; toast.error(`Un contenido admite como máximo ${MAX_BLOQUES} bloques. Divídelo en varios.`); return false; };
    const con = (id, fn) => (l) => { const i = l.findIndex((b) => b.id === id); return i < 0 ? l : fn(l, i); };
    return {
      cabe,
      datos: (id, fn) => cambiar(con(id, (l, i) => { const datos = ajustar(l[i].tipo, l[i].datos, fn(l[i].datos)); return l.map((b, k) => (k === i ? { ...b, datos } : b)); }), `d:${id}`),
      mover: (id, paso) => { cambiar(con(id, (l, i) => { const j = i + paso; if (j < 0 || j >= l.length) return l; const n = [...l]; [n[i], n[j]] = [n[j], n[i]]; return n; })); requestAnimationFrame(() => document.getElementById(`studio-b-${id}`)?.scrollIntoView({ block: 'nearest' })); },
      duplicar: (id) => cambiar(con(id, (l, i) => { if (!cabe(l)) return l; const n = { ...structuredClone(l[i]), id: nuevoId() }; enfocar.current = n.id; return [...l.slice(0, i + 1), n, ...l.slice(i + 1)]; })),
      eliminar: (id) => { cambiar(con(id, (l, i) => l.filter((_, k) => k !== i))); toast.info('Bloque eliminado. Con «Deshacer» vuelve a su lugar.'); },
      separar: (id) => cambiar(con(id, (l, i) => { const n = htmlABloques(l[i].datos.html); return n.length > 1 && cabe(l, n.length) ? [...l.slice(0, i), ...n, ...l.slice(i + 1)] : l; })),
      plegar: (id, si) => setPlegados((p) => { const n = new Set(p); if (si) n.add(id); else n.delete(id); return n; }),
      paleta: (i) => setPaleta({ i }),
      barra: (id, partes) => setPaleta({ reemplaza: id, ...partes }),
      pegar: (id, html) => {
        let hecho = 0;
        cambiar(con(id, (l, i) => {
          const n = htmlABloques(html.replace(/<(\/?)h1\b/gi, '<$1h2'));
          if (n.length < 2 && n[0]?.tipo === 'texto') return l;
          if (!n.length || !cabe(l, n.length)) return l;
          hecho = n.length;
          const vacio = !sinEtiquetas(l[i].datos.html);
          return [...l.slice(0, vacio ? i : i + 1), ...n, ...l.slice(i + 1)];
        }));
        if (hecho) toast.success(hecho === 1 ? 'Se pegó como un bloque.' : `Se pegaron ${hecho} bloques.`);
        return hecho > 0;
      },
    };
  }, [cambiar, toast]);

  const insertar = (tipo) => {
    const nuevo = { id: nuevoId(), tipo, datos: nuevoDato(tipo) };
    const p = paleta;
    setPaleta(null);
    cambiar((l) => {
      if (!acciones.cabe(l)) return l;
      enfocar.current = nuevo.id;
      if (!p.reemplaza) return [...l.slice(0, p.i), nuevo, ...l.slice(p.i)];
      const i = l.findIndex((b) => b.id === p.reemplaza);
      const texto = (html, id) => (html ? [{ id, tipo: 'texto', datos: { html } }] : []);
      return [...l.slice(0, i), ...texto(p.antes, l[i].id), nuevo, ...texto(p.despues, nuevoId()), ...l.slice(i + 1)];
    });
  };

  const teclas = (e) => {
    if (soloLectura || !(e.ctrlKey || e.metaKey) || e.target.closest('[contenteditable="true"], input, textarea')) return;
    const k = e.key.toLowerCase();
    if (k === 'z') { e.preventDefault(); if (e.shiftKey) rehacer(); else deshacer(); }
    if (k === 'y') { e.preventDefault(); rehacer(); }
  };

  const porBloque = useMemo(() => {
    const m = new Map();
    problemas.forEach((p) => {
      const x = /^bloques\.(\d+)(?:\.(.*))?$/.exec(p.ruta || '');
      if (!x) return;
      const e = m.get(Number(x[1])) || { errores: {}, generales: [] };
      const mensaje = p.mensaje.replace(/^Bloque \d+ \([^)]*\): /, '');
      if (x[2] && x[2] !== 'datos') e.errores[p.ruta] = mensaje; else e.generales.push(mensaje);
      m.set(Number(x[1]), e);
    });
    return m;
  }, [problemas]);
  const LIMPIO = useMemo(() => ({ errores: {}, generales: NINGUNO }), []);
  // Los objetos de errores se conservan si no cambiaron: así solo se redibuja el bloque que toca.
  const previos = useRef(new Map());
  const problemasDe = (i) => { const n = porBloque.get(i); if (!n) return LIMPIO; const v = previos.current.get(i); if (v && JSON.stringify(v) === JSON.stringify(n)) return v; previos.current.set(i, n); return n; };

  const todoPlegado = bloques.length > 0 && plegados.size >= bloques.length;
  return (
    <div ref={zona} onKeyDown={teclas}>
      <div className="mb-1 flex flex-wrap items-center gap-1">
        {!soloLectura && (
          <>
            <Button size="sm" variant="secondary" icon={Plus} onClick={() => acciones.paleta(bloques.length)}>Agregar bloque</Button>
            <IconButton icon={Undo2} label="Deshacer" disabled={!hayAntes} onClick={deshacer} />
            <IconButton icon={Redo2} label="Rehacer" disabled={!hayDespues} onClick={rehacer} />
          </>
        )}
        <span className="ml-auto text-xs text-[var(--aula-muted)]">{bloques.length === 1 ? '1 bloque' : `${bloques.length} bloques`}</span>
        {bloques.length > 1 && <IconButton icon={todoPlegado ? ChevronsUpDown : ChevronsDownUp} label={todoPlegado ? 'Desplegar todos' : 'Plegar todos'} onClick={() => setPlegados(todoPlegado ? new Set() : new Set(bloques.map((b) => b.id)))} />}
      </div>
      {!bloques.length && (
        <div className="rounded-2xl border border-dashed border-[var(--aula-border-strong)] px-6 py-10 text-center">
          <p className="text-sm text-[var(--aula-muted)]">Todavía no hay contenido.</p>
          {!soloLectura && <div className="mt-3 flex flex-wrap justify-center gap-2"><Button size="sm" onClick={() => { setPaleta({ i: 0 }); }}>Elegir el primer bloque</Button><Button size="sm" variant="secondary" onClick={() => cambiar((l) => { const n = { id: nuevoId(), tipo: 'texto', datos: { html: '' } }; enfocar.current = n.id; return [...l, n]; })}>Empezar a escribir</Button></div>}
        </div>
      )}
      <SortableList items={bloques} disabled={soloLectura} itemLabel={(b) => `el bloque ${BLOQUES[b?.tipo]?.etiqueta || ''}`} onReorder={(l) => cambiar(l)}>
        {bloques.map((b, i) => (
          <div key={b.id}>
            {soloLectura ? <div className="h-3" /> : <Hueco i={i} onAgregar={acciones.paleta} />}
            <Bloque b={b} i={i} total={bloques.length} plegado={plegados.has(b.id)} {...problemasDe(i)} acciones={acciones} soloLectura={soloLectura} raiz={raiz} />
          </div>
        ))}
      </SortableList>
      {!soloLectura && bloques.length > 0 && <div className="mt-3 flex justify-center"><Button size="sm" variant="ghost" icon={Plus} onClick={() => acciones.paleta(bloques.length)}>Agregar un bloque al final</Button></div>}
      {paleta && <Paleta excluir={excluir} onElegir={insertar} onCerrar={() => setPaleta(null)} />}
    </div>
  );
}
