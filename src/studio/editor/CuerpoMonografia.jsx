/**
 * Editor de una monografía del vademécum. Se ve una sección a la vez: el
 * índice muestra cuáles están escritas y cuáles tienen algo por resolver.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Check, Copy, ListOrdered, Plus, Trash2 } from 'lucide-react';
import { enlaceSeguro } from '../../../api/lib/estudio/documento.js';
import { SECCIONES } from '../../../api/lib/estudio/monografia.js';
import { useAsync } from '../../aula/hooks';
import { fmtDate, plural } from '../../aula/labels';
import { Button, IconButton } from '../../aula/ui/Button';
import { ConfirmDialog } from '../../aula/ui/Dialog';
import { Select, TextArea, TextInput } from '../../aula/ui/Form';
import { ActionMenu } from '../../aula/ui/Menu';
import { Alert } from '../../aula/ui/States';
import { slugify } from '../../lib/slug';
import { cargarCatalogo } from '../catalogo';
import CampoRico from './CampoRico';
import Campos from './bloques/Campos';
import CampoMedio from './bloques/CampoMedio';
import TablaEditable from './bloques/TablaEditable';
import { useCitas } from './citas';
import { camposDe, claseDe, CLASES } from './monografia/bloques';
import { deBiblioteca, numerarNuevas, ordenarPorLectura, quitarReferencia, vecesCitada } from './monografia/citas';

const mover = (l, a, b) => { const n = [...l]; const [x] = n.splice(a, 1); n.splice(b, 0, x); return n; };
const conTexto = (v) => (typeof v === 'string' ? Boolean(v.trim()) : v && typeof v === 'object' ? Object.values(v).some(conTexto) : false);
const RUTA_DE = { nombre: 'identificacion', titulo: 'identificacion', clase: 'identificacion', atc: 'identificacion', grupo: 'identificacion', mecanismo: 'identificacion', marcas: 'identificacion', vias: 'identificacion', dci: 'estructura', formula: 'estructura', pesoMolecular: 'estructura', smiles: 'estructura', estructura: 'estructura', resumen: 'resumen', resumenCorto: 'resumen', datosClave: 'resumen', jurisdicciones: 's:indicaciones', paraPacientes: 'pacientes', referencias: 'referencias', enlaces: 'enlaces', autor: 'autoria', revisor: 'autoria', revisorUrl: 'autoria', reviewedAt: 'autoria' };

const LISTAS = {
  datosClave: { campo: 'items', clase: 'lista', etiqueta: 'Consulta rápida', uno: 'dato', maximo: 30, de: [{ campo: 'dato', clase: 'texto', etiqueta: 'Dato', max: 200 }, { campo: 'valor', clase: 'texto', etiqueta: 'Contenido', max: 1500 }] },
  enlaces: { campo: 'items', clase: 'lista', etiqueta: 'Enlaces', uno: 'enlace', maximo: 60, de: [{ campo: 'titulo', clase: 'texto', etiqueta: 'Título', max: 300 }, { campo: 'url', clase: 'enlace', etiqueta: 'Dirección' }] },
  jurisdicciones: { campo: 'items', clase: 'lista', etiqueta: 'Indicaciones aprobadas en cada país', uno: 'jurisdicción', maximo: 12, de: [{ campo: 'pais', clase: 'texto', etiqueta: 'País', max: 60 }, { campo: 'entidad', clase: 'texto', etiqueta: 'Entidad (INVIMA, FDA, EMA…)', max: 60 }, { campo: 'estado', clase: 'texto', etiqueta: 'Estado', max: 60 }, { campo: 'indicacion', clase: 'largo', etiqueta: 'Indicación', max: 2000 }] },
  marcas: { campo: 'items', clase: 'textos', etiqueta: 'Marcas comerciales', max: 120, maximo: 30 }, vias: { campo: 'items', clase: 'textos', etiqueta: 'Vías de administración', max: 80, maximo: 15 },
};
/** Una lista de la monografía con el formulario común. `a` y `de` traducen cada elemento. */
function ListaDe({ clave, valor, poner, soloLectura, a = (x) => x, de = (x) => x }) {
  return <Campos campos={[LISTAS[clave]]} datos={{ items: (valor || []).map(a) }} ruta={clave} errores={{}} soloLectura={soloLectura} onDatos={(fn) => poner(clave)((v) => fn({ items: (v || []).map(a) }).items.map(de))} />;
}

function Textos({ valor, onChange, soloLectura, numerada }) {
  const v = valor.length ? valor : [''];
  return (
    <div className="flex flex-col gap-1.5">
      <ol className="flex flex-col gap-1.5">
        {v.map((x, i) => (
          <li key={i} className="flex items-start gap-1.5">
            <span aria-hidden="true" className="w-5 shrink-0 pt-2 text-right text-xs font-bold tabular-nums text-[var(--aula-muted)]">{numerada ? `${i + 1}.` : '•'}</span>
            <div className="min-w-0 flex-1"><CampoRico plano filas={1} sinEtiqueta etiqueta={`${numerada ? 'Paso' : 'Elemento'} ${i + 1}`} valor={x} max={3000} soloLectura={soloLectura} onChange={(n) => onChange((l) => (l.length ? l : ['']).map((y, k) => (k === i ? n : y)))} /></div>
            {!soloLectura && (
              <span className="flex shrink-0 pt-0.5">
                <IconButton size="sm" icon={ArrowUp} label={`Subir ${i + 1}`} disabled={i === 0} onClick={() => onChange((l) => mover(l, i, i - 1))} />
                <IconButton size="sm" icon={ArrowDown} label={`Bajar ${i + 1}`} disabled={i === v.length - 1} onClick={() => onChange((l) => mover(l, i, i + 1))} />
                <IconButton size="sm" icon={Trash2} label={`Quitar ${i + 1}`} disabled={v.length === 1} onClick={() => onChange((l) => l.filter((_, k) => k !== i))} />
              </span>
            )}
          </li>
        ))}
      </ol>
      {!soloLectura && v.length < 60 && <Button size="sm" variant="ghost" icon={Plus} className="ml-6 self-start" onClick={() => onChange((l) => [...l, ''])}>Agregar</Button>}
    </div>
  );
}

function Bloque({ bloque, onBloque, soloLectura, ruta }) {
  const k = claseDe(bloque);
  const v = k === 'parrafo' ? bloque : bloque[k];
  const poner = (fn) => onBloque((b) => ({ [k]: typeof fn === 'function' ? fn(b[k]) : fn }));
  if (k === 'parrafo') return <CampoRico plano filas={2} sinEtiqueta etiqueta="Párrafo" valor={v} max={8000} soloLectura={soloLectura} onChange={(x) => onBloque(() => x)} />;
  if (k === 'subtitulo') return <CampoRico plano filas={1} sinEtiqueta etiqueta="Subtítulo" valor={v} max={300} soloLectura={soloLectura} onChange={poner} />;
  if (k === 'nota') return <CampoRico plano filas={2} sinEtiqueta etiqueta="Nota destacada" valor={v} max={4000} soloLectura={soloLectura} onChange={poner} />;
  if (k === 'lista' || k === 'pasos') return <Textos valor={v} numerada={k === 'pasos'} soloLectura={soloLectura} onChange={poner} />;
  if (k === 'tabla') return <TablaEditable datos={v} onDatos={poner} soloLectura={soloLectura} />;
  const { a = (x) => x, de = (x) => x } = CLASES[k];
  return <Campos campos={camposDe(k, v)} datos={a(v)} ruta={ruta} errores={{}} soloLectura={soloLectura} onDatos={(fn) => poner((x) => de(fn(a(x))))} />;
}

function Bloques({ bloques, onChange, soloLectura, ruta, problemas }) {
  const opciones = (i) => Object.entries(CLASES).map(([k, c]) => ({ label: c.nombre, onSelect: () => onChange((l) => [...l.slice(0, i), c.nuevo(), ...l.slice(i)]) }));
  return (
    <div className="flex flex-col gap-3">
      {bloques.map((b, i) => {
        const nombre = CLASES[claseDe(b)].nombre;
        const error = problemas.find((p) => p.ruta === `${ruta}.${i}`)?.mensaje;
        return (
          <div key={i} data-ruta={`${ruta}.${i}`} className={`ed-bloque ${error ? 'con-problemas' : ''}`}>
            <div className="ed-bloque-cab">
              <span className="flex-1 px-1.5 text-xs font-bold text-[var(--aula-muted)]">{nombre}</span>
              {!soloLectura && (
                <>
                  <IconButton size="sm" icon={ArrowUp} label={`Subir ${nombre.toLowerCase()}, bloque ${i + 1}`} disabled={i === 0} onClick={() => onChange((l) => mover(l, i, i - 1))} />
                  <IconButton size="sm" icon={ArrowDown} label={`Bajar ${nombre.toLowerCase()}, bloque ${i + 1}`} disabled={i === bloques.length - 1} onClick={() => onChange((l) => mover(l, i, i + 1))} />
                  <ActionMenu size="sm" icon={Plus} label={`Insertar debajo del bloque ${i + 1}`} items={opciones(i + 1)} />
                  <ActionMenu size="sm" label={`Acciones del bloque ${i + 1}`} items={[{ label: 'Duplicar', icon: Copy, onSelect: () => onChange((l) => [...l.slice(0, i + 1), structuredClone(l[i]), ...l.slice(i + 1)]) }, { label: 'Eliminar', icon: Trash2, tone: 'danger', onSelect: () => onChange((l) => l.filter((_, k) => k !== i)) }]} />
                </>
              )}
            </div>
            <div className="ed-bloque-cuerpo">{error && <p role="alert" className="ed-error mb-2">{error}</p>}<Bloque bloque={b} soloLectura={soloLectura} ruta={`${ruta}.${i}`} onBloque={(fn) => onChange((l) => l.map((x, k) => (k === i ? fn(x) : x)))} /></div>
          </div>
        );
      })}
      {!soloLectura && <div className="flex flex-wrap gap-1.5">{['parrafo', 'subtitulo', 'lista', 'tabla'].map((k) => <Button key={k} size="sm" variant="ghost" icon={Plus} onClick={() => onChange((l) => [...l, CLASES[k].nuevo()])}>{CLASES[k].nombre}</Button>)}<ActionMenu size="sm" icon={Plus} label="Otro bloque" items={opciones(bloques.length)} /></div>}
    </div>
  );
}

function Referencias({ datos, cambiar, soloLectura, problemas }) {
  const { pedirCita, referencias } = useCitas();
  const [quitar, setQuitar] = useState(null);
  const lista = datos.referencias || [];
  const veces = useMemo(() => vecesCitada(datos), [datos]);
  const poner = (i, x) => cambiar((d) => ({ ...d, referencias: d.referencias.map((r, k) => (k === i ? { ...r, ...x } : r)) }));
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-[var(--aula-muted)]">El número es el lugar en esta lista. Con «Citar», en cada texto, la fuente se agrega y se numera sola.</p>
      {problemas.map((p) => <Alert key={p.mensaje} tone="warning">{p.mensaje}</Alert>)}
      <ol className="flex flex-col">
        {lista.map((r, i) => {
          const ref = r.refId ? referencias.get(r.refId) : null;
          return (
            <li key={`${r.refId || 'm'}${i}`} data-ruta={`referencias.${i}`} className="flex items-start gap-3 border-b border-[var(--aula-border)] py-3">
              <span className="w-6 shrink-0 pt-0.5 text-right text-sm font-bold tabular-nums">{i + 1}.</span>
              <div className="min-w-0 flex-1">
                {r.refId ? <p className="break-words text-sm leading-relaxed">{r.texto || ref?.cita || 'Cargando la referencia…'}</p> : (
                  <div className="flex flex-col gap-2">
                    <TextArea aria-label={`Referencia ${i + 1}`} rows={3} className="[&_textarea]:[field-sizing:content]" maxLength={2000} readOnly={soloLectura} value={r.texto} onChange={(e) => poner(i, { texto: e.target.value })} />
                    <TextInput aria-label={`Enlace de la referencia ${i + 1}`} inputMode="url" placeholder="https://…" readOnly={soloLectura} value={r.url || ''} error={r.url && !/^https?:\/\/\S+$/i.test(r.url) ? 'Escribe la dirección completa, con https://.' : null} onChange={(e) => poner(i, { url: e.target.value.trim() })} />
                  </div>
                )}
                <p className="mt-1 text-xs text-[var(--aula-muted)]">{r.refId ? 'De la biblioteca. ' : ''}{veces.get(i + 1) ? `Citada ${plural(veces.get(i + 1), 'vez', 'veces')}.` : 'El texto no la cita.'}</p>
              </div>
              {!soloLectura && <IconButton size="sm" icon={Trash2} label={`Quitar la referencia ${i + 1}`} onClick={() => (veces.get(i + 1) ? setQuitar(i + 1) : cambiar((d) => quitarReferencia(d, i + 1)))} />}
            </li>
          );
        })}
      </ol>
      {!soloLectura && (
        <div className="flex flex-wrap gap-2">
          {pedirCita && <Button size="sm" variant="secondary" icon={Plus} onClick={async () => { const id = Number(await pedirCita()); if (id) cambiar((d) => (d.referencias.some((r) => r.refId === id) ? d : { ...d, referencias: [...d.referencias, deBiblioteca(id, null)] })); }}>De la biblioteca</Button>}
          <Button size="sm" variant="ghost" icon={Plus} onClick={() => cambiar((d) => ({ ...d, referencias: [...d.referencias, { texto: '' }] }))}>Escribir una</Button>
          {lista.length > 1 && <Button size="sm" variant="ghost" icon={ListOrdered} onClick={() => cambiar(ordenarPorLectura)}>Numerar en el orden del texto</Button>}
        </div>
      )}
      <ConfirmDialog open={quitar !== null} onClose={() => setQuitar(null)} tone="danger" title={`¿Quitar la referencia ${quitar}?`} description={`El texto la cita ${plural(veces.get(quitar) || 0, 'vez', 'veces')}. Se quitan esas citas y las demás se vuelven a numerar.`} confirmLabel="Quitar" onConfirm={async () => { cambiar((d) => quitarReferencia(d, quitar)); setQuitar(null); }} />
    </div>
  );
}

export default function CuerpoMonografia({ datos, onChange, soloLectura = false, problemas = [], contenido }) {
  const { referencias } = useCitas();
  const biblioteca = useRef(referencias);
  biblioteca.current = referencias;
  const cambiar = useCallback((fn) => onChange((d) => numerarNuevas(fn(d), biblioteca.current)), [onChange]);
  const poner = (k) => (v) => cambiar((d) => ({ ...d, [k]: typeof v === 'function' ? v(d[k]) : v }));
  const campo = (k) => ({ value: datos[k] || '', readOnly: soloLectura, onChange: (e) => poner(k)(e.target.value), error: problemas.find((p) => p.ruta === k)?.mensaje });
  const medicamento = datos.tipo !== 'grupo';
  const [parte, setParte] = useState('identificacion');
  const [quitar, setQuitar] = useState(false);
  const [nueva, setNueva] = useState('');
  const panel = useRef(null);
  const { data: catalogo } = useAsync(() => (medicamento ? cargarCatalogo('monografia') : []), [medicamento]);
  const grupos = (catalogo || []).filter((x) => x.esGrupo).map((x) => ({ value: x.slug, label: x.nombre }));

  // La ficha de una fuente recién citada puede llegar después que su cita.
  useEffect(() => {
    if (soloLectura || !datos.referencias?.some((r) => r.refId && !r.texto && referencias.get(r.refId)?.cita)) return;
    onChange((d) => ({ ...d, referencias: d.referencias.map((r) => (r.refId && !r.texto && referencias.get(r.refId)?.cita ? deBiblioteca(r.refId, referencias.get(r.refId)) : r)) }));
  }, [datos.referencias, referencias, onChange, soloLectura]);

  const indice = useMemo(() => {
    const enTexto = datos.secciones.map((s, i) => ({ id: `s:${s.id}`, i, nombre: s.titulo || 'Sin título', lleno: conTexto(s.bloques) }));
    const conocidas = medicamento ? SECCIONES.map(([id, titulo]) => enTexto.find((s) => s.id === `s:${id}`) || { id: `s:${id}`, i: -1, nombre: titulo, falta: true }) : [];
    const nombreCorto = Object.fromEntries(SECCIONES.map(([id, t]) => [`s:${id}`, t]));
    return [
      { id: 'identificacion', nombre: 'Identificación', lleno: Boolean(datos.nombre) },
      ...(medicamento ? [{ id: 'estructura', nombre: 'DCI y estructura', lleno: Boolean(datos.dci || datos.formula || datos.smiles || datos.estructura) }] : []),
      { id: 'resumen', nombre: 'Resumen y consulta rápida', lleno: Boolean(datos.resumen) },
      ...conocidas.map((s) => ({ ...s, nombre: nombreCorto[s.id] })), ...enTexto.filter((s) => !conocidas.some((c) => c.id === s.id)),
      ...(medicamento ? [{ id: 'pacientes', nombre: 'Para el paciente', lleno: Boolean(datos.paraPacientes) }] : []),
      { id: 'referencias', nombre: `Referencias (${datos.referencias?.length || 0})`, lleno: datos.referencias?.length > 0 },
      { id: 'enlaces', nombre: 'Para seguir leyendo', lleno: datos.enlaces?.length > 0 },
      { id: 'autoria', nombre: 'Autoría y revisión', lleno: Boolean(datos.revisor) },
    ].map((x) => ({ ...x, problemas: problemas.filter((p) => (p.ruta.startsWith('secciones.') ? x.i >= 0 && Number(p.ruta.split('.')[1]) === x.i : p.ruta === 'secciones' ? x.falta && p.mensaje.includes(`«${x.nombre}»`) : RUTA_DE[p.ruta.split('.')[0]] === x.id)) }));
  }, [datos, problemas, medicamento]);
  const donde = Math.max(0, indice.findIndex((x) => x.id === parte));
  const actual = indice[donde];
  const seccion = actual.i >= 0 ? datos.secciones[actual.i] : null;
  const abrir = (id, enfocar = true) => { setParte(id); if (enfocar) requestAnimationFrame(() => { panel.current?.scrollIntoView({ block: 'start' }); panel.current?.focus({ preventScroll: true }); }); };
  // «Ir al problema» busca la sección por su ruta: si no está a la vista, se abre.
  const caja = useRef(null);
  useEffect(() => {
    const raiz = caja.current;
    const abre = (e) => { const id = e.target.dataset?.abre; if (id) { setParte(id); setTimeout(() => { panel.current?.scrollIntoView({ block: 'start' }); panel.current?.focus({ preventScroll: true }); }, 140); } };
    raiz.addEventListener('studio:abrir', abre, true);
    return () => raiz.removeEventListener('studio:abrir', abre, true);
  }, []);
  const ponerSeccion = (fn) => cambiar((d) => ({ ...d, secciones: d.secciones.map((s, k) => (k === actual.i ? fn(s) : s)) }));
  const crearSeccion = (id, titulo) => { cambiar((d) => (d.secciones.some((s) => s.id === id) ? d : { ...d, secciones: [...d.secciones, { id, titulo, bloques: [''] }] })); setParte(`s:${id}`); };
  const idNueva = slugify(nueva).slice(0, 80);
  const rutaDe = (x) => (x.i >= 0 ? `secciones.${x.i}` : x.falta ? undefined : Object.keys(RUTA_DE).find((k) => RUTA_DE[k] === x.id));
  const smilesMal = datos.smiles && !/^[A-Za-z0-9@+\-[\]()=#$/\\%.:*]{1,1200}$/.test(datos.smiles);
  const fija = medicamento && SECCIONES.some(([id, , clave]) => clave && `s:${id}` === actual.id);

  return (
    <div ref={caja} className="flex flex-col gap-5">
      {/* Los destinos de «Ir al problema», también cuando el índice no se ve. */}
      <div hidden>{indice.flatMap((x) => [...(rutaDe(x) ? [rutaDe(x)] : []), ...Object.keys(RUTA_DE).filter((k) => RUTA_DE[k] === x.id && k !== rutaDe(x))].map((r) => <span key={`${x.id}${r}`} data-ruta={r} data-abre={x.id} />))}</div>
      <nav aria-label="Secciones de la monografía" className="hidden rounded-2xl border border-[var(--aula-border)] bg-[var(--aula-surface-muted)] p-2 sm:block">
        <ol className="grid gap-x-1 sm:grid-cols-2 xl:grid-cols-3">
          {indice.map((x) => (
            <li key={x.id}>
              <button type="button" aria-current={x.id === actual.id ? 'true' : undefined} onClick={() => abrir(x.id, false)} className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[13px] leading-snug ${x.id === actual.id ? 'bg-white font-bold text-[var(--studio-morado)] shadow-sm' : x.falta ? 'text-[var(--aula-muted)] hover:bg-white' : 'font-medium hover:bg-white'}`}>
                {x.lleno ? <Check className="h-3.5 w-3.5 shrink-0 text-[var(--studio-verde)]" aria-hidden="true" /> : <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--aula-border-strong)] mx-1" />}
                <span className="min-w-0 flex-1">{x.nombre}<span className="sr-only">{x.lleno ? ', con contenido' : ', sin contenido'}</span></span>
                {x.problemas.length > 0 && <span className="rounded-full bg-[var(--aula-danger-soft)] px-1.5 text-[11px] font-bold text-[var(--aula-danger)]">{x.problemas.length}<span className="sr-only"> por resolver</span></span>}
              </button>
            </li>
          ))}
        </ol>
      </nav>
      <Select className="sm:hidden" label="Sección" value={actual.id} onChange={(e) => abrir(e.target.value, false)} options={indice.map((x) => ({ value: x.id, label: `${x.nombre}${x.problemas.length ? ` (${x.problemas.length} por resolver)` : x.lleno ? '' : ', vacía'}` }))} />

      <section ref={panel} tabIndex={-1} aria-label={actual.nombre} className="scroll-mt-40 outline-none">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold">{actual.nombre}</h2>
          {seccion && !soloLectura && (
            <span className="flex">
              {!medicamento && <><IconButton size="sm" icon={ArrowUp} label="Subir la sección" disabled={actual.i === 0} onClick={() => cambiar((d) => ({ ...d, secciones: mover(d.secciones, actual.i, actual.i - 1) }))} /><IconButton size="sm" icon={ArrowDown} label="Bajar la sección" disabled={actual.i === datos.secciones.length - 1} onClick={() => cambiar((d) => ({ ...d, secciones: mover(d.secciones, actual.i, actual.i + 1) }))} /></>}
              {!fija && <IconButton size="sm" icon={Trash2} label="Eliminar la sección" onClick={() => setQuitar(true)} />}
            </span>
          )}
        </div>
        {actual.id !== 'referencias' && actual.problemas.length > 0 && <Alert tone="warning" className="mb-4"><ul>{actual.problemas.map((p) => <li key={`${p.ruta}${p.mensaje}`}>{p.mensaje}</li>)}</ul></Alert>}

        {actual.id === 'identificacion' && (
          <div className="grid gap-4 sm:grid-cols-2">
            <TextInput label="Nombre" required maxLength={200} {...campo('nombre')} />
            {medicamento && <TextInput label="Código ATC" required maxLength={80} hint="Por ejemplo A10BA02." {...campo('atc')} />}
            <TextInput label="Título de la página" required maxLength={300} className="sm:col-span-2" {...campo('titulo')} />
            {medicamento && (
              <>
                <TextInput label="Clase farmacológica" required maxLength={400} {...campo('clase')} />
                <Select label="Grupo terapéutico" required disabled={soloLectura} value={datos.grupo || ''} placeholder="Elige un grupo" error={campo('grupo').error} onChange={(e) => poner('grupo')(e.target.value)} options={[...grupos, ...(datos.grupo && !grupos.some((g) => g.value === datos.grupo) ? [{ value: datos.grupo, label: datos.grupo }] : [])]} />
                <TextArea label="Mecanismo de acción, en una frase" required rows={3} maxLength={3000} className="sm:col-span-2" hint="Se usa en el ebook del vademécum. La página lo explica en «Farmacodinamia»." {...campo('mecanismo')} />
                <ListaDe clave="vias" valor={datos.vias} poner={poner} soloLectura={soloLectura} />
                <ListaDe clave="marcas" valor={datos.marcas} poner={poner} soloLectura={soloLectura} />
              </>
            )}
          </div>
        )}
        {actual.id === 'estructura' && (
          <div className="grid gap-4 sm:grid-cols-2">
            <p className="text-sm text-[var(--aula-muted)] sm:col-span-2">Aparece al comienzo de «Farmacoquímica y estructura química».</p>
            <TextInput label="Denominación común internacional (DCI)" maxLength={200} {...campo('dci')} />
            <TextInput label="Fórmula molecular" maxLength={200} {...campo('formula')} />
            <TextInput label="Peso molecular" maxLength={60} hint="Con su unidad: 129,16 g/mol." {...campo('pesoMolecular')} />
            <TextArea label="Estructura en SMILES" rows={2} maxLength={1200} spellCheck={false} className="[&_textarea]:font-mono" hint="Se publica como texto. Para mostrar el dibujo, agrega la imagen." {...campo('smiles')} error={smilesMal ? 'Tiene caracteres que no son de SMILES; así no se guarda.' : null} />
            <div className="flex flex-col gap-3 sm:col-span-2" data-ruta="estructura">
              <CampoMedio etiqueta="Imagen de la estructura" clase="imagen" valor={datos.estructura?.src || ''} soloLectura={soloLectura} onChange={(src) => poner('estructura')((p) => (src ? { alt: '', ...p, src } : undefined))} onMedio={(m) => poner('estructura')((p) => ({ src: m.ref, alt: m.alt || p?.alt || '' }))} />
              {datos.estructura && <TextInput label="Texto alternativo de la estructura" required maxLength={300} readOnly={soloLectura} value={datos.estructura.alt} onChange={(e) => poner('estructura')((p) => ({ ...p, alt: e.target.value }))} />}
            </div>
          </div>
        )}
        {actual.id === 'resumen' && (
          <div className="flex flex-col gap-5">
            <CampoRico plano filas={4} etiqueta="Resumen" obligatorio max={5000} valor={datos.resumen} soloLectura={soloLectura} onChange={poner('resumen')} error={campo('resumen').error} ayuda="Es lo primero que se lee bajo el título." />
            {medicamento && <TextArea label="Resumen corto" rows={2} maxLength={800} hint="Acompaña el nombre en la lista de su grupo." {...campo('resumenCorto')} />}
            <ListaDe clave="datosClave" valor={datos.datosClave} poner={poner} soloLectura={soloLectura} a={([dato, valor]) => ({ dato, valor })} de={(x) => [x.dato || '', x.valor || '']} />
          </div>
        )}
        {actual.falta && (
          <div className="rounded-2xl border border-dashed border-[var(--aula-border-strong)] px-6 py-8 text-center">
            <p className="text-sm text-[var(--aula-muted)]">Esta monografía todavía no tiene esta sección.</p>
            {!soloLectura && <Button size="sm" icon={Plus} className="mt-3" onClick={() => crearSeccion(actual.id.slice(2), actual.nombre)}>Agregar la sección</Button>}
          </div>
        )}
        {actual.id === 's:indicaciones' && <div className="mb-5"><ListaDe clave="jurisdicciones" valor={datos.jurisdicciones} poner={poner} soloLectura={soloLectura} /></div>}
        {seccion && (
          <div className="flex flex-col gap-4">
            <TextInput label="Título de la sección en la página" maxLength={300} readOnly={soloLectura} value={seccion.titulo} onChange={(e) => ponerSeccion((s) => ({ ...s, titulo: e.target.value }))} />
            <Bloques key={actual.id} ruta={`secciones.${actual.i}.bloques`} bloques={seccion.bloques} soloLectura={soloLectura} problemas={problemas} onChange={(fn) => ponerSeccion((s) => ({ ...s, bloques: fn(s.bloques) }))} />
          </div>
        )}
        {actual.id === 'pacientes' && (
          <div className="flex flex-col gap-4">
            <TextArea label="Para explicarle al paciente" rows={10} maxLength={6000} hint="En lenguaje sencillo y sin abreviaturas. Va en su propio bloque, separado del texto para profesionales. Deja una línea en blanco entre párrafos." {...campo('paraPacientes')} />
          </div>
        )}
        {actual.id === 'referencias' && <Referencias datos={datos} cambiar={cambiar} soloLectura={soloLectura} problemas={actual.problemas} />}
        {actual.id === 'enlaces' && <ListaDe clave="enlaces" valor={datos.enlaces} poner={poner} soloLectura={soloLectura} a={([titulo, url]) => ({ titulo, url })} de={(x) => [x.titulo || '', x.url || '']} />}
        {actual.id === 'autoria' && (
          <div className="grid gap-4 sm:grid-cols-2">
            <TextInput label="Autor" maxLength={200} {...campo('autor')} />
            <TextInput label="Revisión científica" maxLength={200} hint="Nombre y profesión de quien revisó." {...campo('revisor')} />
            <TextInput label="Página de quien revisa" inputMode="url" placeholder="https://… o /ruta-del-sitio" {...campo('revisorUrl')} error={datos.revisorUrl && !enlaceSeguro(datos.revisorUrl) ? 'Escribe una dirección completa (https://…) o una ruta del sitio.' : null} />
            <TextInput label="Fecha de la revisión científica" type="date" {...campo('reviewedAt')} hint={contenido?.revisionCientifica ? `En Studio se aprobó el ${fmtDate(contenido.revisionCientifica)}; al publicar se usa esa fecha.` : 'Al aprobarla en Studio se usa la fecha de la aprobación.'} />
            <p className="text-sm text-[var(--aula-muted)] sm:col-span-2">La fecha de actualización de la página es la de su última publicación. La próxima revisión se elige en el panel «Estado».</p>
          </div>
        )}
      </section>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--aula-border)] pt-4">
        <Button size="sm" variant="ghost" icon={ArrowLeft} disabled={donde === 0} onClick={() => abrir(indice[donde - 1].id)}>{donde > 0 ? indice[donde - 1].nombre : 'Anterior'}</Button>
        <Button size="sm" variant="ghost" iconRight={ArrowRight} disabled={donde === indice.length - 1} onClick={() => abrir(indice[donde + 1].id)}>{donde < indice.length - 1 ? indice[donde + 1].nombre : 'Siguiente'}</Button>
      </div>
      {!soloLectura && (
        <form className="flex flex-wrap items-end gap-2" onSubmit={(e) => { e.preventDefault(); if (idNueva && !datos.secciones.some((s) => s.id === idNueva)) { crearSeccion(idNueva, nueva.trim()); setNueva(''); } }}>
          <TextInput label="Otra sección" value={nueva} maxLength={200} placeholder="Título de la sección" className="min-w-56 flex-1" onChange={(e) => setNueva(e.target.value)} error={idNueva && datos.secciones.some((s) => s.id === idNueva) ? 'Ya hay una sección con ese título.' : null} />
          <Button type="submit" variant="secondary" icon={Plus} disabled={!idNueva}>Agregar</Button>
        </form>
      )}
      <ConfirmDialog open={quitar} onClose={() => setQuitar(false)} tone="danger" title={`¿Eliminar «${actual.nombre}»?`} description="Se elimina con todos sus bloques. Puedes recuperarla desde Versiones." confirmLabel="Eliminar" onConfirm={async () => { cambiar((d) => ({ ...d, secciones: d.secciones.filter((_, k) => k !== actual.i) })); setParte('resumen'); setQuitar(false); }} />
    </div>
  );
}
