/**
 * Importación masiva de cursos por CSV (CONTRATO.md, punto 4.7).
 *
 *  1. Descargas la plantilla, la llenas (una fila por clase) y la subes.
 *  2. El navegador la lee, revisa lo que puede y el servidor revisa el
 *     resto, por partes de hasta 50 cursos: ves curso por curso qué se
 *     crea, qué ya existe y qué fila tiene un error.
 *  3. Eliges el nombre del lote y la plantilla de las clases e importas.
 *     Se envía por partes con barra de avance; si se corta (la red, el
 *     computador), al volver a elegir el mismo archivo sigue donde iba.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import Papa from 'papaparse';
import {
  AlertTriangle, ChevronDown, Download, FileSpreadsheet, History, Pause, Play, RotateCcw, Upload,
} from 'lucide-react';
import { useAsync } from '../../aula/hooks';
import { Link } from '../../aula/navegacion';
import { Badge } from '../../aula/ui/Badge';
import { Button } from '../../aula/ui/Button';
import { Select, TextInput } from '../../aula/ui/Form';
import { Card, PageHeader, ProgressBar, StatCard } from '../../aula/ui/Page';
import { Alert, ErrorState, LoadingBlock } from '../../aula/ui/States';
import { Pagination } from '../../aula/ui/Table';
import { useToast } from '../../aula/ui/Toast';
import {
  importarCursos, listarLotes, listarPlantillas, revisarImportacion,
} from '../api';
import { ruta } from '../base';
import { NIVEL, hace, numero } from '../lib/estados';
import {
  COLUMNAS, CURSOS_POR_PARTE, agruparCursos, claveDeTitulo, descargarTexto, huella, leerFilasDeCursos,
  leerTextoDeArchivo, nombreDeColumna, partirEnPartes, plantillaDeCursos, totalesDe,
} from '../lib/importacion';
import { useTitulo } from '../piezas';

const PROGRESO = 'edvanta.docs.importacion';
const POR_PAGINA = 25;

const leerProgreso = () => { try { return JSON.parse(localStorage.getItem(PROGRESO)) || null; } catch { return null; } };
const guardarProgreso = (p) => { try { if (p) localStorage.setItem(PROGRESO, JSON.stringify(p)); else localStorage.removeItem(PROGRESO); } catch { /* sin almacenamiento */ } };

const ESTADO = {
  nuevo: { tone: 'success', label: 'Se crea' },
  existente: { tone: 'info', label: 'Ya existe' },
  con_errores: { tone: 'danger', label: 'Con errores' },
};

const hoy = () => new Date().toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' });

function Paso({ n, titulo, children, activo = true }) {
  return (
    <section className={`rounded-[var(--aula-radius-lg)] border border-[var(--aula-border)] bg-white ${activo ? '' : 'opacity-60'}`} aria-labelledby={`paso-${n}`}>
      <div className="flex items-center gap-3 border-b border-[var(--aula-border)] px-5 py-4">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--aula-primary)] text-sm font-bold text-white" aria-hidden="true">{n}</span>
        <h2 id={`paso-${n}`} className="text-base font-bold">{titulo}</h2>
      </div>
      <div className="p-5">{children}</div>
    </section>
  );
}

function Errores({ lista = [], tono = 'danger' }) {
  if (!lista.length) return null;
  return (
    <ul className={`flex flex-col gap-1 text-sm ${tono === 'danger' ? 'text-[var(--aula-danger)]' : 'text-[var(--aula-warning)]'}`}>
      {lista.map((e, i) => (
        // eslint-disable-next-line react/no-array-index-key
        <li key={i} className="flex gap-2">
          <span className="shrink-0 font-semibold tabular-nums">{e.fila ? `Fila ${e.fila}` : 'Curso'}</span>
          <span>{e.campo ? `${nombreDeColumna(e.campo)}: ` : ''}{e.mensaje || e.message}</span>
        </li>
      ))}
    </ul>
  );
}

function FilaDeCurso({ c }) {
  const [abierto, setAbierto] = useState(false);
  const errores = c.errores.length;
  return (
    <li className="border-b border-[var(--aula-border)] last:border-0">
      <button type="button" onClick={() => setAbierto((v) => !v)} aria-expanded={abierto}
        className="flex w-full flex-wrap items-center gap-x-4 gap-y-1.5 px-4 py-3 text-left hover:bg-[var(--aula-surface-muted)]">
        <ChevronDown className={`h-4 w-4 shrink-0 text-[var(--aula-muted)] transition-transform ${abierto ? '' : '-rotate-90'}`} aria-hidden="true" />
        <span className="min-w-0 flex-1 basis-64">
          <span className="block font-semibold leading-snug">{c.curso}</span>
          <span className="block text-xs text-[var(--aula-muted)]">
            {[c.escuela, NIVEL[c.nivel], `${c.unidades.length} ${c.unidades.length === 1 ? 'unidad' : 'unidades'}`, `${c.clases} ${c.clases === 1 ? 'clase' : 'clases'}`, c.redactores.length && `redacta ${c.redactores.join(', ')}`].filter(Boolean).join(' · ')}
          </span>
        </span>
        {c.avisos.length > 0 && <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--aula-warning)]"><AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />{c.avisos.length} {c.avisos.length === 1 ? 'aviso' : 'avisos'}</span>}
        {errores > 0 && <span className="text-xs font-semibold text-[var(--aula-danger)]">{errores} {errores === 1 ? 'error' : 'errores'}</span>}
        <Badge tone={ESTADO[c.estado]?.tone || 'neutral'}>{ESTADO[c.estado]?.label || 'Sin revisar'}</Badge>
      </button>
      {abierto && (
        <div className="flex flex-col gap-3 bg-[var(--aula-surface-muted)] px-4 pb-4 pl-12 pt-1">
          <Errores lista={c.errores} />
          <Errores lista={c.avisos} tono="warning" />
          <ol className="grid gap-3 sm:grid-cols-2">
            {c.unidades.map((u, i) => (
              <li key={`${u.title}-${i}`} className="rounded-[var(--aula-radius)] border border-[var(--aula-border)] bg-white p-3">
                <p className="text-sm font-bold">{u.title}</p>
                <ol className="mt-1.5 list-decimal pl-5 text-sm text-[var(--aula-muted)]">
                  {u.clases.map((cl) => <li key={cl.fila}>{cl.title}{cl.minutos ? ` · ${cl.minutos} min` : ''}</li>)}
                </ol>
              </li>
            ))}
          </ol>
          {c.estado === 'existente' && <p className="text-xs text-[var(--aula-muted)]">Ya hay un curso con este título en el Aula: la importación no lo duplica.</p>}
        </div>
      )}
    </li>
  );
}

function Lotes({ refrescar }) {
  const { data, error, loading, reload } = useAsync(() => listarLotes(), [refrescar]);
  if (error) return <ErrorState error={error} onRetry={reload} />;
  if (loading && !data) return <LoadingBlock rows={2} />;
  const lotes = Array.isArray(data) ? data : data?.items || [];
  if (!lotes.length) return <p className="text-sm text-[var(--aula-muted)]">Todavía no se ha importado ningún lote.</p>;
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[560px] text-sm">
        <caption className="sr-only">Lotes importados</caption>
        <thead>
          <tr className="border-b border-[var(--aula-border)] text-left text-xs font-semibold uppercase tracking-wide text-[var(--aula-muted)]">
            <th scope="col" className="py-2 pr-3">Lote</th>
            <th scope="col" className="px-3 py-2 text-right">Cursos</th>
            <th scope="col" className="px-3 py-2 text-right">Clases</th>
            <th scope="col" className="px-3 py-2">Creado</th>
            <th scope="col" className="py-2 pl-3">Por</th>
          </tr>
        </thead>
        <tbody>
          {lotes.map((l) => (
            <tr key={l.id} className="border-b border-[var(--aula-border)] last:border-0">
              <td className="py-2.5 pr-3"><Link to={`${ruta('/cursos')}?lote=${l.id}`} className="font-semibold text-[var(--aula-primary)] hover:underline">{l.nombre}</Link></td>
              <td className="px-3 py-2.5 text-right tabular-nums">{numero(l.cursos)}</td>
              <td className="px-3 py-2.5 text-right tabular-nums">{numero(l.clases)}</td>
              <td className="px-3 py-2.5 text-[var(--aula-muted)]">{hace(l.creadoEn)}</td>
              <td className="py-2.5 pl-3 text-[var(--aula-muted)]">{l.creadoPor?.nombre || l.creadoPor || '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Importar() {
  const toast = useToast();
  useTitulo('Importar cursos');
  const plantillas = useAsync(() => listarPlantillas(), []);
  const [archivo, setArchivo] = useState(null);
  const [lectura, setLectura] = useState(null);
  const [revision, setRevision] = useState({ estado: 'nada', hechos: 0, total: 0, porCurso: {}, error: null });
  const [opciones, setOpciones] = useState({ nombreLote: '', plantillaId: '' });
  const [envio, setEnvio] = useState({ estado: 'nada', hechos: 0, total: 0, creados: [], existentes: [], errores: [], lote: null, error: null });
  const [pendiente, setPendiente] = useState(leerProgreso);
  const [filtro, setFiltro] = useState('todos');
  const [pagina, setPagina] = useState(1);
  const [lotesTick, setLotesTick] = useState(0);
  const pausar = useRef(false);
  const inputRef = useRef(null);

  // Avisa antes de cerrar la pestaña en plena importación.
  useEffect(() => {
    if (envio.estado !== 'enviando') return undefined;
    const aviso = (e) => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', aviso);
    return () => window.removeEventListener('beforeunload', aviso);
  }, [envio.estado]);

  // Los cursos con lo que dijo el servidor.
  const cursos = useMemo(() => (lectura?.cursos || []).map((c) => {
    const s = revision.porCurso[c.clave];
    const errores = [...c.errores, ...(s?.errores || []).filter((e) => !c.errores.some((x) => x.fila === e.fila && x.campo === e.campo))];
    return { ...c, errores, estado: errores.length ? 'con_errores' : s?.estado || null };
  }), [lectura, revision.porCurso]);
  const totales = totalesDe(cursos);
  const validos = cursos.filter((c) => !c.errores.length);
  const nuevos = validos.filter((c) => c.estado === 'nuevo').length;
  const existentes = validos.filter((c) => c.estado === 'existente').length;
  const visibles = cursos.filter((c) => filtro === 'todos' || (filtro === 'errores' ? c.errores.length : c.estado === filtro));
  const paginas = Math.max(1, Math.ceil(visibles.length / POR_PAGINA));

  const reiniciar = () => {
    setArchivo(null); setLectura(null); setPagina(1); setFiltro('todos');
    setRevision({ estado: 'nada', hechos: 0, total: 0, porCurso: {}, error: null });
    setEnvio({ estado: 'nada', hechos: 0, total: 0, creados: [], existentes: [], errores: [], lote: null, error: null });
  };

  const revisarEnServidor = async (lista) => {
    const partes = partirEnPartes(lista);
    setRevision({ estado: 'revisando', hechos: 0, total: lista.length, porCurso: {}, error: null });
    const porCurso = {};
    try {
      for (const parte of partes) {
        // eslint-disable-next-line no-await-in-loop
        const res = await revisarImportacion(parte.filas);
        for (const r of res?.cursos || []) porCurso[claveDeTitulo(r.curso)] = r;
        setRevision((s) => ({ ...s, hechos: Math.min(lista.length, s.hechos + parte.cursos.length), porCurso: { ...porCurso } }));
      }
      setRevision((s) => ({ ...s, estado: 'lista' }));
    } catch (error) {
      setRevision((s) => ({ ...s, estado: 'error', error }));
    }
  };

  const elegir = async (file) => {
    if (!file) return;
    reiniciar();
    try {
      const texto = await leerTextoDeArchivo(file);
      const id = huella(texto);
      const r = Papa.parse(texto, { header: true, skipEmptyLines: false });
      const leido = leerFilasDeCursos(r.data, r.meta.fields);
      const agrupados = agruparCursos(leido.filas, leido.errores, leido.avisos);
      setArchivo({ nombre: file.name, huella: id, filas: leido.filas.length });
      setLectura({ ...leido, cursos: agrupados });
      const guardado = leerProgreso();
      setOpciones({
        nombreLote: guardado?.huella === id ? guardado.nombreLote : `${file.name.replace(/\.csv$/i, '')} · ${hoy()}`.slice(0, 120),
        plantillaId: guardado?.huella === id ? guardado.plantillaId || '' : (plantillas.data || []).find((p) => p.integrada)?.id?.toString() || '',
      });
      if (!leido.columnas.faltantes.length && agrupados.length) await revisarEnServidor(agrupados);
    } catch (err) {
      toast.error(err.message || 'No pudimos leer el archivo.');
    }
  };

  const importar = async ({ reanudar = false } = {}) => {
    const guardado = reanudar ? leerProgreso() : null;
    const yaHechos = new Set(guardado?.hechos || []);
    const restantes = validos.filter((c) => !yaHechos.has(c.clave));
    const partes = partirEnPartes(restantes);
    let progreso = guardado || {
      huella: archivo.huella, archivo: archivo.nombre, nombreLote: opciones.nombreLote.trim(), plantillaId: opciones.plantillaId,
      loteId: null, loteNombre: null, hechos: [], total: validos.length, creados: 0, existentes: 0, errores: [],
    };
    pausar.current = false;
    setEnvio({
      estado: 'enviando', hechos: progreso.hechos.length, total: validos.length, creados: [], existentes: [], errores: progreso.errores || [],
      lote: progreso.loteId ? { id: progreso.loteId, nombre: progreso.loteNombre } : null, error: null, creadosAntes: progreso.creados, existentesAntes: progreso.existentes,
    });
    try {
      for (const parte of partes) {
        if (pausar.current) {
          setEnvio((s) => ({ ...s, estado: 'pausado' }));
          setPendiente(progreso);
          return;
        }
        // eslint-disable-next-line no-await-in-loop
        const res = await importarCursos({
          filas: parte.filas,
          loteId: progreso.loteId || undefined,
          nombreLote: progreso.loteId ? undefined : progreso.nombreLote || undefined,
          plantillaId: progreso.plantillaId || undefined,
        });
        const claves = parte.cursos.map(claveDeTitulo);
        progreso = {
          ...progreso,
          loteId: res?.lote?.id ?? progreso.loteId,
          loteNombre: res?.lote?.nombre ?? progreso.loteNombre,
          hechos: [...progreso.hechos, ...claves],
          creados: progreso.creados + (res?.creados?.length || 0),
          existentes: progreso.existentes + (res?.existentes?.length || 0),
          errores: [...progreso.errores, ...(res?.errores || [])].slice(0, 500),
          actualizado: new Date().toISOString(),
        };
        guardarProgreso(progreso);
        setEnvio((s) => ({
          ...s,
          hechos: progreso.hechos.length,
          lote: progreso.loteId ? { id: progreso.loteId, nombre: progreso.loteNombre } : s.lote,
          creados: [...s.creados, ...(res?.creados || [])],
          existentes: [...s.existentes, ...(res?.existentes || [])],
          errores: progreso.errores,
        }));
      }
      guardarProgreso(null);
      setPendiente(null);
      setEnvio((s) => ({ ...s, estado: 'terminado' }));
      setLotesTick((t) => t + 1);
      toast.success('Importación terminada.');
    } catch (error) {
      setPendiente(leerProgreso());
      setEnvio((s) => ({ ...s, estado: 'cortado', error }));
    }
  };

  const reanudable = pendiente && archivo && pendiente.huella === archivo.huella && pendiente.hechos?.length < (pendiente.total || Infinity);
  const enviando = envio.estado === 'enviando';
  const creadosTotal = (envio.creadosAntes || 0) + envio.creados.length;
  const existentesTotal = (envio.existentesAntes || 0) + envio.existentes.length;
  const faltan = lectura?.columnas?.faltantes || [];
  const erroresDeArchivo = (lectura?.errores || []).filter((e) => e.fila === null);

  return (
    <>
      <PageHeader
        title="Importar cursos"
        description="Crea cientos de cursos de una vez desde un CSV: una fila por clase. Cada curso queda en borrador en el Aula y en el estudio, con su lote, redacción, revisión y fecha límite."
        actions={<Button variant="secondary" icon={Download} onClick={() => descargarTexto('plantilla-cursos-edvanta-docs.csv', plantillaDeCursos())}>Descargar la plantilla</Button>}
      />

      {pendiente && !archivo && (
        <Alert tone="warning" title="Tienes una importación sin terminar" className="mb-6">
          «{pendiente.archivo}»: van {numero(pendiente.hechos?.length)} de {numero(pendiente.total)} cursos en el lote «{pendiente.loteNombre || pendiente.nombreLote}».
          {' '}Vuelve a elegir el mismo archivo para seguir donde iba.
          <div className="mt-2 flex flex-wrap gap-2">
            <Button size="sm" icon={Upload} onClick={() => inputRef.current?.click()}>Elegir el archivo</Button>
            <Button size="sm" variant="ghost" onClick={() => { guardarProgreso(null); setPendiente(null); }}>Olvidar esa importación</Button>
          </div>
        </Alert>
      )}

      <div className="flex flex-col gap-6">
        <Paso n={1} titulo="Sube el archivo">
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
            <div className="flex flex-col gap-3">
              <label
                className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-[var(--aula-radius-lg)] border-2 border-dashed border-[var(--aula-border-strong)] bg-[var(--aula-surface-muted)] px-6 py-8 text-center transition-colors hover:border-[var(--aula-primary)] hover:bg-[var(--aula-primary-soft)] focus-within:ring-2 focus-within:ring-[#0F7480] focus-within:ring-offset-2"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => { e.preventDefault(); if (!enviando) elegir(e.dataTransfer.files?.[0]); }}
              >
                <FileSpreadsheet className="h-8 w-8 text-[var(--aula-primary)]" aria-hidden="true" />
                <span className="text-sm font-semibold text-[var(--aula-primary)]">{archivo ? archivo.nombre : 'Elige el CSV o arrástralo aquí'}</span>
                <span className="text-xs text-[var(--aula-muted)]">{archivo ? `${numero(archivo.filas)} filas leídas · elige otro para cambiarlo` : 'Guardado como CSV (UTF-8), con coma o punto y coma'}</span>
                <input ref={inputRef} type="file" accept=".csv,text/csv" className="sr-only" disabled={enviando}
                  onChange={(e) => { elegir(e.target.files?.[0]); e.target.value = ''; }} />
              </label>
            </div>
            <div className="text-sm leading-relaxed text-[var(--aula-muted)]">
              <p className="font-semibold text-[var(--aula-text)]">Columnas, en este orden</p>
              <p className="mt-1 font-mono text-xs leading-relaxed text-[var(--aula-text)]">{COLUMNAS.join(', ')}</p>
              <ul className="mt-3 list-disc space-y-1 pl-5">
                <li><strong className="text-[var(--aula-text)]">curso, unidad y clase</strong> son obligatorias. Repite el curso y la unidad en cada clase: así se agrupan, en el orden del archivo.</li>
                <li>Los datos del curso (escuela, nivel, descripción, fecha, prioridad) basta con escribirlos en su primera fila.</li>
                <li><strong className="text-[var(--aula-text)]">nivel</strong>: básico, intermedio o avanzado. <strong className="text-[var(--aula-text)]">prioridad</strong>: alta, media o baja. <strong className="text-[var(--aula-text)]">fecha_limite</strong>: AAAA-MM-DD.</li>
                <li><strong className="text-[var(--aula-text)]">redactor</strong> y <strong className="text-[var(--aula-text)]">revisor</strong>: el correo de una cuenta del equipo que ya exista.</li>
              </ul>
            </div>
          </div>
          {faltan.length > 0 && (
            <Alert tone="danger" title="Al archivo le faltan columnas" className="mt-4">
              Faltan: {faltan.map(nombreDeColumna).join(', ')}. Revisa que la primera fila sea el encabezado de la plantilla.
              {lectura.columnas.desconocidas.length > 0 && ` Columnas que no reconocimos: ${lectura.columnas.desconocidas.join(', ')}.`}
            </Alert>
          )}
          {erroresDeArchivo.map((e) => <Alert key={e.mensaje} tone="danger" className="mt-4">{e.mensaje}</Alert>)}
          {lectura && !faltan.length && !cursos.length && <Alert tone="warning" className="mt-4">El archivo no tiene filas con curso.</Alert>}
        </Paso>

        {cursos.length > 0 && (
          <Paso n={2} titulo="Revisa lo que se va a crear">
            {revision.estado === 'revisando' && (
              <div className="mb-5 flex flex-col gap-2" role="status">
                <p className="text-sm">Revisando con el servidor: {numero(revision.hechos)} de {numero(revision.total)} cursos…</p>
                <ProgressBar value={(revision.hechos / Math.max(1, revision.total)) * 100} label="Avance de la revisión" />
              </div>
            )}
            {revision.estado === 'error' && (
              <Alert tone="danger" title="No pudimos terminar la revisión" className="mb-5" action={<Button size="sm" variant="secondary" icon={RotateCcw} onClick={() => revisarEnServidor(lectura.cursos)}>Reintentar</Button>}>
                {revision.error?.message}
              </Alert>
            )}
            <div className="mb-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
              <StatCard label="Cursos" value={numero(totales.cursos)} />
              <StatCard label="Unidades" value={numero(totales.unidades)} />
              <StatCard label="Clases" value={numero(totales.clases)} />
              <StatCard label="Se crean" value={revision.estado === 'lista' ? numero(nuevos) : '…'} tone="success" hint={existentes ? `${numero(existentes)} ya existen` : undefined} />
              <StatCard label="Con errores" value={numero(totales.conErrores)} tone={totales.conErrores ? 'danger' : 'neutral'} hint={totales.conErrores ? 'No se importan hasta corregirlos' : 'Todo en orden'} />
            </div>
            <div className="mb-3 flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar cursos">
              {[['todos', 'Todos'], ['errores', 'Con errores'], ['nuevo', 'Se crean'], ['existente', 'Ya existen']].map(([v, l]) => (
                <button key={v} type="button" aria-pressed={filtro === v} onClick={() => { setFiltro(v); setPagina(1); }}
                  className={`h-9 rounded-full px-3.5 text-sm font-semibold transition-colors ${filtro === v ? 'bg-[var(--aula-primary)] text-white' : 'bg-[var(--aula-neutral-soft)] text-[var(--aula-muted)] hover:text-[var(--aula-text)]'}`}>
                  {l}
                </button>
              ))}
            </div>
            {visibles.length ? (
              <>
                <ul className="overflow-hidden rounded-[var(--aula-radius-lg)] border border-[var(--aula-border)]">
                  {visibles.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA).map((c) => <FilaDeCurso key={c.clave} c={c} />)}
                </ul>
                <Pagination page={pagina} pages={paginas} total={visibles.length} pageSize={POR_PAGINA} onPage={setPagina} />
              </>
            ) : <p className="text-sm text-[var(--aula-muted)]">Ningún curso en este filtro.</p>}
          </Paso>
        )}

        {cursos.length > 0 && (
          <Paso n={3} titulo="Importa" activo={revision.estado === 'lista' || envio.estado !== 'nada'}>
            <div className="grid gap-4 md:grid-cols-2">
              <TextInput label="Nombre del lote" maxLength={120} value={opciones.nombreLote} disabled={enviando || Boolean(envio.lote)}
                onChange={(e) => setOpciones((o) => ({ ...o, nombreLote: e.target.value }))} hint="Para encontrar estos cursos después y filtrarlos en la lista." />
              <Select label="Plantilla de las clases" value={opciones.plantillaId} disabled={enviando || Boolean(envio.lote)}
                onChange={(e) => setOpciones((o) => ({ ...o, plantillaId: e.target.value }))}
                options={(plantillas.data || []).map((p) => ({ value: String(p.id), label: p.nombre }))} placeholder="Sin plantilla (clases en blanco)"
                hint="Cada clase nueva empieza con esta estructura." />
            </div>

            {envio.estado !== 'nada' && (
              <div className="mt-5 flex flex-col gap-2" role="status" aria-live="polite">
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                  <span><strong>{numero(envio.hechos)}</strong> de {numero(envio.total)} cursos procesados{envio.lote ? ` en el lote «${envio.lote.nombre}»` : ''}</span>
                  <span className="text-[var(--aula-muted)]">{numero(creadosTotal)} creados · {numero(existentesTotal)} ya existían{envio.errores.length ? ` · ${numero(envio.errores.length)} con error` : ''}</span>
                </div>
                <ProgressBar value={(envio.hechos / Math.max(1, envio.total)) * 100} label="Avance de la importación" tone={envio.estado === 'terminado' ? 'success' : 'primary'} />
              </div>
            )}

            {envio.estado === 'cortado' && (
              <Alert tone="danger" title="La importación se detuvo" className="mt-4" action={<Button size="sm" icon={Play} onClick={() => importar({ reanudar: true })}>Reanudar</Button>}>
                {envio.error?.message} Lo que ya se envió está guardado; al reanudar sigue con el resto.
              </Alert>
            )}
            {envio.estado === 'pausado' && (
              <Alert tone="info" title="Importación en pausa" className="mt-4" action={<Button size="sm" icon={Play} onClick={() => importar({ reanudar: true })}>Seguir</Button>}>
                Puedes seguir ahora o volver más tarde con el mismo archivo.
              </Alert>
            )}
            {envio.estado === 'terminado' && (
              <Alert tone="success" title="Importación terminada" className="mt-4">
                {numero(creadosTotal)} {creadosTotal === 1 ? 'curso creado' : 'cursos creados'}{existentesTotal ? ` y ${numero(existentesTotal)} que ya existían` : ''}.
                {envio.lote && <> {' '}<Link to={`${ruta('/cursos')}?lote=${envio.lote.id}`} className="font-semibold underline">Ver los cursos del lote</Link> para asignarlos.</>}
              </Alert>
            )}
            {envio.errores.length > 0 && (
              <div className="mt-4 rounded-[var(--aula-radius)] border border-[#F9C9C4] bg-[var(--aula-danger-soft)] p-4">
                <p className="mb-2 text-sm font-bold text-[var(--aula-danger)]">Cursos que el servidor no creó</p>
                <ul className="flex max-h-60 flex-col gap-1 overflow-y-auto text-sm">
                  {envio.errores.map((e, i) => (
                    // eslint-disable-next-line react/no-array-index-key
                    <li key={i}>{e.curso ? <strong>{e.curso}: </strong> : null}{e.fila ? `fila ${e.fila}, ` : ''}{e.mensaje || e.message || 'Error sin detalle.'}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-3">
              {envio.estado === 'nada' && !reanudable && (
                <Button icon={Upload} onClick={() => importar()} disabled={revision.estado !== 'lista' || !validos.length || !opciones.nombreLote.trim()}>
                  {validos.length ? `Importar ${numero(validos.length)} ${validos.length === 1 ? 'curso' : 'cursos'}` : 'No hay cursos para importar'}
                </Button>
              )}
              {envio.estado === 'nada' && reanudable && (
                <>
                  <Button icon={Play} onClick={() => importar({ reanudar: true })} disabled={revision.estado !== 'lista'}>
                    Seguir donde iba ({numero(pendiente.hechos.length)} de {numero(pendiente.total)})
                  </Button>
                  <Button variant="ghost" onClick={() => { guardarProgreso(null); setPendiente(null); }}>Empezar de cero</Button>
                </>
              )}
              {enviando && <Button variant="secondary" icon={Pause} onClick={() => { pausar.current = true; }}>Pausar al terminar esta parte</Button>}
              {envio.estado === 'terminado' && <Button variant="secondary" icon={FileSpreadsheet} onClick={reiniciar}>Importar otro archivo</Button>}
              {totales.conErrores > 0 && envio.estado === 'nada' && (
                <span className="text-sm text-[var(--aula-muted)]">{totales.conErrores === 1 ? 'El curso con errores no se importa' : `Los ${numero(totales.conErrores)} cursos con errores no se importan`}; corrígelos en el archivo y vuelve a subirlo.</span>
              )}
            </div>
            <p className="mt-3 text-xs text-[var(--aula-muted)]">Se envía en partes de {CURSOS_POR_PARTE} cursos; cada curso se crea completo o no se crea.</p>
          </Paso>
        )}

        <Card title="Lotes importados" actions={<History className="h-4 w-4 text-[var(--aula-muted)]" aria-hidden="true" />}>
          <Lotes refrescar={lotesTick} />
        </Card>
      </div>
    </>
  );
}
