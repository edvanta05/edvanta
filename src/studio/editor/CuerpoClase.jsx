/**
 * Editor de una clase del aula: sus datos y sus bloques.
 *
 * Los bloques conservan su id (de él dependen el avance de los videos y el
 * historial). La experiencia de clase cita con [n] y su propia lista: aquí
 * se renumera sola en el orden de lectura.
 */
import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, BookMarked, ChevronDown, ChevronRight, Copy, Plus, Trash2 } from 'lucide-react';
import { usaVancouver } from '../../../api/lib/citas-vancouver.js';
import { agregarFuente, fuentesSinCitar, MAX_FUENTES, quitarFuente, renumerar } from '../../../api/lib/estudio/citas-de-clase.js';
import { BlockForm, canToggleDownload } from '../../aula/blocks/BlockForm';
import { Rico } from '../evaluacion/comunes';
import { BlockView } from '../../aula/blocks/BlockView';
import { BLOCK_META, emptyBlockData } from '../../aula/blocks/meta';
import { Button, IconButton } from '../../aula/ui/Button';
import { ConfirmDialog, Modal } from '../../aula/ui/Dialog';
import { Select, TextInput, Toggle } from '../../aula/ui/Form';
import { ActionMenu } from '../../aula/ui/Menu';
import { DragHandle, moveBy, SortableItem, SortableList } from '../../aula/ui/Sortable';
import { Alert, LoadingBlock } from '../../aula/ui/States';
import { useToast } from '../../aula/ui/Toast';
import { useCitas } from './citas';
import EditorDeBloques, { EXCLUIDOS_EN_CLASE } from './EditorDeBloques';

const EditorDeClase = lazy(() => import('../../aula/blocks/EditorDeClase'));
const ESPERA_NUMEROS_MS = 1500;
const claveDe = (b, i) => b.clave || (b.id ? `b${b.id}` : `i${i}`);
const nuevaClave = () => `n-${Math.random().toString(36).slice(2, 10)}`;
const plano = (t) => String(t || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const resumenDe = ({ type, data: d }) => plano({
  encabezado: d.text, texto: d.html, imagen: d.alt || d.caption, galeria: d.items?.length ? `${d.items.length} imágenes` : '', enlace: d.title || d.url, destacado: d.title || d.html,
  archivos: d.title || (d.items?.length ? `${d.items.length} archivos` : ''), infografia: d.caption || d.alt, experiencia: d.gancho?.titulo, documento: d.bloques?.length ? `${d.bloques.length} ${d.bloques.length === 1 ? 'bloque' : 'bloques'}` : 'Vacío',
}[type] ?? d.title).slice(0, 110);

/** Los problemas de un bloque: { campos: { campo: mensaje }, internos: [{ ruta, mensaje }], lista: [mensaje] } */
function problemasDe(problemas, i) {
  const campos = {}; const internos = []; const lista = [];
  problemas.forEach((p) => {
    const x = /^bloques\.(\d+)(?:\.data\.(.+))?$/.exec(p.ruta || '');
    if (!x || Number(x[1]) !== i) return;
    const mensaje = p.mensaje.replace(/^Bloque \d+(?: \([^)]*\))?: /, '');
    lista.push(mensaje);
    if (x[2]) { campos[x[2]] = mensaje; internos.push({ ruta: x[2], mensaje: p.mensaje }); }
  });
  return { campos, internos, lista: [...new Set(lista)] };
}

function Elegir({ onElegir, onCerrar }) {
  const tipos = Object.entries(BLOCK_META).sort(([a], [b]) => (b === 'documento') - (a === 'documento'));
  return (
    <Modal open onClose={onCerrar} size="lg" title="Agregar un bloque a la clase">
      <ul className="grid gap-2 sm:grid-cols-2">
        {tipos.map(([tipo, m]) => (
          <li key={tipo}>
            <button type="button" onClick={() => onElegir(tipo)} className="flex h-full w-full items-start gap-3 rounded-xl border border-[var(--aula-border)] bg-white p-3 text-left hover:border-[var(--studio-morado)] hover:bg-[var(--studio-suave)]">
              <m.icon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--studio-morado)]" aria-hidden="true" />
              <span><span className="block text-sm font-bold">{m.label}</span><span className="text-xs text-[var(--aula-muted)]">{m.description}</span></span>
            </button>
          </li>
        ))}
      </ul>
    </Modal>
  );
}

/** La lista de fuentes de una experiencia: qué falta por citar, agregar y quitar. */
function Fuentes({ datos, onDatos, pedirFuente }) {
  const toast = useToast();
  const [quitar, setQuitar] = useState(null);
  const lista = datos.referencias || [];
  const conTexto = lista.filter((r) => r.cita || r.url).length;
  const sin = useMemo(() => new Set(fuentesSinCitar(datos)), [datos]);
  const numeradas = usaVancouver(datos);
  const agregar = async () => {
    const f = await pedirFuente();
    if (!f) return;
    const { datos: d, numero } = agregarFuente(datos, f);
    if (!numero) { toast.error(`La clase admite ${MAX_FUENTES} fuentes. Quita una antes de agregar otra.`); return; }
    onDatos(() => d);
    toast.success(`Quedó con el número ${numero}. Escribe [${numero}] donde la uses y se ordena sola.`);
  };
  return (
    <details className="mt-4 rounded-xl border border-[var(--aula-border)]" open={numeradas && conTexto > 0 && sin.size > 0}>
      <summary className="cursor-pointer px-4 py-3 text-sm font-bold">Fuentes de la clase <span className="font-normal text-[var(--aula-muted)]">· {conTexto}{numeradas && sin.size > 0 && conTexto > 0 ? `, ${sin.size} sin citar` : ''}</span></summary>
      <div className="flex flex-col gap-3 border-t border-[var(--aula-border)] p-4">
        {!numeradas && (
          <Alert tone="info" action={<Button size="sm" variant="secondary" onClick={() => onDatos((d) => ({ ...d, estiloCitas: 'vancouver' }))}>Usar citas numeradas</Button>}>
            Esta clase lista sus fuentes al final, sin números en el texto. Con citas numeradas, cada fuente debe citarse al menos una vez.
          </Alert>
        )}
        <ol className="flex flex-col text-sm">
          {lista.map((r, i) => (r.cita || r.url) && (
            <li key={i} className="flex items-start gap-3 border-b border-[var(--aula-border)] py-2 last:border-0">
              <span className="w-6 shrink-0 text-right font-semibold tabular-nums">{i + 1}</span>
              <span className="min-w-0 flex-1 break-words">{r.cita || r.url}{numeradas && sin.has(i + 1) && <span className="ml-2 whitespace-nowrap text-xs font-bold text-[var(--aula-warning)]">Sin citar en el texto</span>}</span>
              <IconButton size="sm" icon={Trash2} label={`Quitar la fuente ${i + 1}`} onClick={() => (numeradas && !sin.has(i + 1) ? setQuitar(i + 1) : onDatos((d) => quitarFuente(d, i + 1)))} />
            </li>
          ))}
        </ol>
        <Button size="sm" variant="secondary" icon={BookMarked} className="self-start" onClick={agregar}>Agregar una fuente de la biblioteca</Button>
      </div>
      <ConfirmDialog open={quitar !== null} onClose={() => setQuitar(null)} tone="danger" title={`¿Quitar la fuente ${quitar}?`} description="Sus citas se borran del texto y las demás se renumeran. Lo que afirmaba esa fuente queda sin respaldo: revísalo." confirmLabel="Quitar"
        onConfirm={() => { onDatos((d) => quitarFuente(d, quitar)); setQuitar(null); }} />
    </details>
  );
}

function Experiencia({ bloque, onDatos, archivos, onFile, campos, pedirFuente, ponerDescarga }) {
  const pausa = useRef(false);
  const reloj = useRef(null);
  const { data } = bloque;
  const ordenar = useCallback(() => { onDatos((d) => (usaVancouver(d) ? renumerar(d) : d)); }, [onDatos]);
  // Con una fuente sin citar o un texto cortado no se renumera: al deshacer o pegar volvería con otro número.
  useEffect(() => {
    clearTimeout(reloj.current);
    if (!usaVancouver(data) || pausa.current || data.htmlPendiente) return undefined;
    reloj.current = setTimeout(() => { if (!pausa.current && !fuentesSinCitar(data).length) ordenar(); }, ESPERA_NUMEROS_MS);
    return () => clearTimeout(reloj.current);
  }, [data, ordenar]);
  const citar = async () => {
    const f = await pedirFuente();
    // La primera fuente de una clase nueva define que cita con números.
    if (f && !usaVancouver(data) && !(data.referencias || []).some((r) => r.cita.trim())) onDatos((d) => ({ ...d, estiloCitas: 'vancouver' }));
    return f;
  };
  const puedeCitar = usaVancouver(data) || !(data.referencias || []).some((r) => r.cita.trim());
  return (
    <div onCutCapture={() => { if (/\[\d/.test(window.getSelection()?.toString() || '')) pausa.current = true; }} onPasteCapture={() => { pausa.current = false; }}>
      <Suspense fallback={<LoadingBlock rows={5} />}>
        <EditorDeClase value={data} onChange={(v) => onDatos((d) => ({ ...v, ...(d.estiloCitas ? { estiloCitas: d.estiloCitas } : {}) }))} files={archivos} onFile={onFile} errors={campos} allowDownload={bloque.allowDownload} pedirFuente={puedeCitar ? citar : undefined} />
      </Suspense>
      <Fuentes datos={data} onDatos={onDatos} pedirFuente={pedirFuente} />
      {canToggleDownload('experiencia', data) && <div className="mt-4"><Toggle label="Permitir descarga" description="Si está apagado, los archivos se ven en la clase sin botón de descarga." checked={Boolean(bloque.allowDownload)} onChange={ponerDescarga} /></div>}
    </div>
  );
}

function Bloque({ b, i, total, abierto, alternar, problemas, acciones, archivos, onFile, soloLectura, pedirFuente }) {
  const meta = BLOCK_META[b.type] || { label: b.type };
  const Icono = meta.icon;
  const caja = useRef(null);
  const { campos, internos, lista } = problemas;
  const clave = claveDe(b, i);
  const onDatos = useCallback((fn) => acciones.datos(clave, fn), [acciones, clave]);
  useEffect(() => {
    const el = caja.current;
    const abrir = () => alternar(clave, true);
    el?.addEventListener('studio:abrir', abrir);
    return () => el?.removeEventListener('studio:abrir', abrir);
  }, [alternar, clave]);
  // Los mensajes que ningún campo muestra van arriba del bloque.
  const sueltos = b.type === 'documento' ? [] : lista;
  let cuerpo;
  if (b.type === 'documento') {
    cuerpo = <EditorDeBloques bloques={b.data.bloques || []} soloLectura={soloLectura} problemas={internos} excluir={EXCLUIDOS_EN_CLASE} onChange={(v) => onDatos((d) => ({ ...d, v: 1, bloques: typeof v === 'function' ? v(d.bloques || []) : v }))} />;
  } else if (soloLectura) cuerpo = <BlockView block={{ ...b, id: b.id || clave }} files={archivos} modoAutoria />;
  else if (b.type === 'experiencia') cuerpo = <Experiencia bloque={b} onDatos={onDatos} archivos={archivos} onFile={onFile} campos={campos} pedirFuente={pedirFuente} ponerDescarga={(v) => acciones.descarga(clave, v)} />;
  // El editor del aula aplana tablas y desplegables; aquí se conservan.
  else if (b.type === 'texto') cuerpo = <Rico label="Texto" required value={b.data.html || ''} onChange={(html) => onDatos((d) => ({ ...d, html }))} error={campos.html} minHeight={180} />;
  else cuerpo = <BlockForm type={b.type} value={b.data} onChange={(v) => onDatos(() => v)} errors={campos} files={archivos} onFile={onFile} allowDownload={b.allowDownload} onAllowDownload={(v) => acciones.descarga(clave, v)} />;
  return (
    <SortableItem id={clave} as="li" className="rounded-2xl">
      <section ref={caja} tabIndex={-1} data-ruta={`bloques.${i}`} aria-label={`Bloque ${i + 1}: ${meta.label}`} className={`rounded-2xl border bg-white ${lista.length ? 'border-[var(--aula-warning)]' : 'border-[var(--aula-border)]'}`}>
        <div className="flex items-center gap-1.5 px-2 py-2 sm:px-3">
          {!soloLectura && <DragHandle label={`Mover el bloque ${i + 1} (${meta.label})`} />}
          <button type="button" aria-expanded={abierto} onClick={() => alternar(clave, !abierto)} className="flex min-h-9 min-w-0 flex-1 items-center gap-2 rounded-lg text-left text-sm">
            {abierto ? <ChevronDown className="h-4 w-4 shrink-0 text-[var(--aula-muted)]" aria-hidden="true" /> : <ChevronRight className="h-4 w-4 shrink-0 text-[var(--aula-muted)]" aria-hidden="true" />}
            {Icono && <Icono className="h-4 w-4 shrink-0 text-[var(--studio-morado)]" aria-hidden="true" />}
            <span className="shrink-0 font-bold">{meta.label}</span>
            <span className="truncate text-[var(--aula-muted)]">{resumenDe(b)}</span>
          </button>
          {lista.length > 0 && <span className="shrink-0 rounded-full bg-[var(--aula-warning-soft)] px-2 py-0.5 text-[11px] font-bold text-[var(--aula-warning)]">{lista.length === 1 ? '1 pendiente' : `${lista.length} pendientes`}</span>}
          {!soloLectura && (
            <>
              <span className="hidden sm:contents">
                <IconButton size="sm" icon={ArrowUp} label={`Subir el bloque ${i + 1}`} disabled={i === 0} onClick={() => acciones.mover(clave, -1)} />
                <IconButton size="sm" icon={ArrowDown} label={`Bajar el bloque ${i + 1}`} disabled={i === total - 1} onClick={() => acciones.mover(clave, 1)} />
              </span>
              <ActionMenu size="sm" label={`Acciones del bloque ${i + 1}`} items={[
                { label: 'Agregar un bloque debajo', icon: Plus, onSelect: () => acciones.elegir(i + 1) },
                { label: 'Duplicar', icon: Copy, onSelect: () => acciones.duplicar(clave) },
                { label: 'Subir', icon: ArrowUp, disabled: i === 0, onSelect: () => acciones.mover(clave, -1) },
                { label: 'Bajar', icon: ArrowDown, disabled: i === total - 1, onSelect: () => acciones.mover(clave, 1) },
                'separator', { label: 'Quitar de la clase', icon: Trash2, tone: 'danger', onSelect: () => acciones.quitar(clave) }]} />
            </>
          )}
        </div>
        {abierto && (
          <div className="border-t border-[var(--aula-border)] p-3 sm:p-4">
            {sueltos.length > 0 && <Alert tone="warning" className="mb-4">{sueltos.length === 1 ? sueltos[0] : <ul className="list-disc pl-4">{sueltos.slice(0, 6).map((m) => <li key={m}>{m}</li>)}</ul>}</Alert>}
            {cuerpo}
          </div>
        )}
      </section>
    </SortableItem>
  );
}

function Ficha({ datos, poner, soloLectura, errorDe }) {
  const minutos = datos.minSeconds ? String(Math.round(datos.minSeconds / 60)) : '';
  const entero = (v, max) => { const n = v.replace(/\D/g, ''); return n === '' ? null : Math.min(Number(n), max); };
  return (
    <section aria-label="Datos de la clase" className="grid gap-4 rounded-2xl border border-[var(--aula-border)] bg-white p-4 sm:grid-cols-2">
      <div data-ruta="subtitle" className="sm:col-span-2"><TextInput label="Subtítulo" maxLength={300} readOnly={soloLectura} value={datos.subtitle || ''} error={errorDe('subtitle')} onChange={(e) => poner('subtitle', e.target.value)} /></div>
      <div data-ruta="durationMinutes"><TextInput label="Duración (minutos)" inputMode="numeric" readOnly={soloLectura} value={datos.durationMinutes ?? ''} onChange={(e) => poner('durationMinutes', entero(e.target.value, 1440))} /></div>
      <div data-ruta="minSeconds"><TextInput label="Tiempo mínimo (minutos)" inputMode="numeric" readOnly={soloLectura} value={minutos} hint="Antes no se puede completar." onChange={(e) => poner('minSeconds', (entero(e.target.value, 240) || 0) * 60)} /></div>
      <div data-ruta="completionRule"><Select label="Se completa" disabled={soloLectura} value={datos.completionRule} error={errorDe('completionRule')} options={[{ value: 'manual', label: 'Al marcarla como completada' }, { value: 'video', label: 'Al ver el video' }]} onChange={(e) => poner('completionRule', e.target.value)} /></div>
      <div className="sm:self-center"><Toggle label="Obligatoria" description="Cuenta para el avance y el certificado." disabled={soloLectura} checked={datos.isRequired} onChange={(v) => poner('isRequired', v)} /></div>
    </section>
  );
}

export default function CuerpoClase({ datos, onChange, archivos, onArchivo, soloLectura = false, problemas = [] }) {
  const { pedirCita, referencias } = useCitas();
  const refs = useRef(referencias);
  refs.current = referencias;
  const [abiertos, setAbiertos] = useState(() => new Set(datos.bloques[0] ? [claveDe(datos.bloques[0], 0)] : []));
  const [elegir, setElegir] = useState(null);
  const [quitado, setQuitado] = useState(null);
  const enfocar = useRef(null);

  const alternar = useCallback((clave, si) => setAbiertos((s) => { const n = new Set(s); if (si) n.add(clave); else n.delete(clave); return n; }), []);
  const pedirFuente = useCallback(async () => {
    const id = await pedirCita();
    if (!id) return null;
    // La referencia elegida llega al contexto en el siguiente dibujado.
    for (let i = 0; i < 20 && !refs.current.get(id); i += 1) await new Promise((r) => { setTimeout(r, 25); });
    const r = refs.current.get(id);
    return r ? { cita: plano(r.cita), url: r.url || '' } : null;
  }, [pedirCita]);

  const acciones = useMemo(() => {
    const bloques = (fn) => onChange((d) => { const n = fn(d.bloques); return n === d.bloques ? d : { ...d, bloques: n }; });
    const enUno = (clave, fn) => bloques((l) => { const i = l.findIndex((b, k) => claveDe(b, k) === clave); if (i < 0) return l; const n = fn(l[i]); return n === l[i] ? l : l.map((b, k) => (k === i ? n : b)); });
    return {
      elegir: setElegir,
      datos: (clave, fn) => enUno(clave, (b) => { const data = fn(b.data); return data === b.data ? b : { ...b, data }; }),
      descarga: (clave, v) => enUno(clave, (b) => ({ ...b, allowDownload: v })),
      ordenar: (claves) => bloques((l) => { const m = new Map(l.map((b, i) => [claveDe(b, i), b])); return claves.map((c) => m.get(c)); }),
      mover: (clave, paso) => bloques((l) => moveBy(l.map((b, i) => ({ id: claveDe(b, i), b })), clave, paso)?.map((x) => x.b) || l),
      duplicar: (clave) => bloques((l) => {
        const i = l.findIndex((b, k) => claveDe(b, k) === clave);
        const n = { ...structuredClone(l[i]), id: null, clave: nuevaClave() };
        enfocar.current = n.clave;
        return [...l.slice(0, i + 1), n, ...l.slice(i + 1)];
      }),
      devolver: ({ b, i }) => { bloques((l) => [...l.slice(0, i), b, ...l.slice(i)]); setQuitado(null); },
      quitar: (clave) => {
        let antes = null;
        bloques((l) => { const i = l.findIndex((b, k) => claveDe(b, k) === clave); if (i < 0) return l; antes = { b: l[i], i }; return l.filter((_, k) => k !== i); });
        setQuitado(antes);
      },
    };
  }, [onChange]);
  useEffect(() => {
    if (!enfocar.current) return;
    const c = enfocar.current; enfocar.current = null;
    alternar(c, true);
    const i = datos.bloques.findIndex((b, k) => claveDe(b, k) === c);
    requestAnimationFrame(() => { const el = document.querySelector(`[data-ruta="bloques.${i}"]`); el?.scrollIntoView({ block: 'nearest' }); el?.focus({ preventScroll: true }); });
  });

  const insertar = (tipo) => {
    const n = { id: null, clave: nuevaClave(), type: tipo, allowDownload: false, data: tipo === 'documento' ? { v: 1, bloques: [] } : emptyBlockData(tipo) };
    const i = elegir;
    setElegir(null);
    enfocar.current = n.clave;
    onChange((d) => ({ ...d, bloques: [...d.bloques.slice(0, i), n, ...d.bloques.slice(i)] }));
  };
  const onFile = useCallback((f) => onArchivo(f.id, f), [onArchivo]);
  const poner = (k, v) => onChange((d) => ({ ...d, [k]: v }));
  const errorDe = (r) => problemas.find((p) => p.ruta === r)?.mensaje;
  const items = datos.bloques.map((b, i) => ({ id: claveDe(b, i), b }));

  return (
    <div className="flex flex-col gap-5">
      <Ficha datos={datos} poner={poner} soloLectura={soloLectura} errorDe={errorDe} />
      <section aria-label="Bloques de la clase" data-ruta="bloques" className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold">Bloques <span className="font-normal text-[var(--aula-muted)]">({items.length})</span></h2>
          {!soloLectura && <Button size="sm" variant="secondary" icon={Plus} onClick={() => setElegir(items.length)}>Agregar bloque</Button>}
        </div>
        {quitado && <Alert tone="info" action={<div className="flex gap-1"><Button size="sm" variant="secondary" onClick={() => acciones.devolver(quitado)}>Deshacer</Button><Button size="sm" variant="ghost" onClick={() => setQuitado(null)}>Cerrar</Button></div>}>Quitaste «{BLOCK_META[quitado.b.type]?.label || 'el bloque'}» del borrador.</Alert>}
        {items.length === 0 && <p className="rounded-2xl border border-dashed border-[var(--aula-border-strong)] px-6 py-10 text-center text-sm text-[var(--aula-muted)]">La clase está vacía. Agrega el primer bloque: «Bloques de Studio» trae textos, casos, diagramas y preguntas.</p>}
        <SortableList items={items} disabled={soloLectura} itemLabel={(x) => `el bloque ${BLOCK_META[x?.b.type]?.label || ''}`} onReorder={(l) => acciones.ordenar(l.map((x) => x.id))}>
          <ul className="flex flex-col gap-3">
            {items.map(({ id, b }, i) => (
              <Bloque key={id} b={b} i={i} total={items.length} abierto={abiertos.has(id)} alternar={alternar} problemas={problemasDe(problemas, i)} acciones={acciones} archivos={archivos} onFile={onFile} soloLectura={soloLectura} pedirFuente={pedirFuente} />
            ))}
          </ul>
        </SortableList>
      </section>
      {elegir !== null && <Elegir onElegir={insertar} onCerrar={() => setElegir(null)} />}
    </div>
  );
}
