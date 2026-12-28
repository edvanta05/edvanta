/**
 * «Subir clases desde Word» (CONTRATO.md, punto 6 bis): cada .docx es una
 * clase nueva en la unidad que elijas, con su texto, tablas e imágenes.
 * La conversión la hace el editor (`src/docs/editor/importarWord.js`); aquí
 * se crea la clase y se guarda su contenido, archivo por archivo, con el
 * avance, los avisos y los errores de cada uno.
 */
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle, CheckCircle2, FileText, FileUp, Loader2, PenLine, X, XCircle,
} from 'lucide-react';
import { Button, IconButton } from '../../aula/ui/Button';
import { Modal } from '../../aula/ui/Dialog';
import { Select, TextInput } from '../../aula/ui/Form';
import { ProgressBar } from '../../aula/ui/Page';
import { Alert } from '../../aula/ui/States';
import { crearClase, crearUnidad, guardarContenido } from '../api';
import { ruta } from '../base';
import { nombreDeUnidad } from '../lib/estructura';

export const MAX_ARCHIVOS_WORD = 50;
const NUEVA = 'nueva';

// La conversión vive en el editor y se carga solo al usarla. Con un glob, si
// el archivo todavía no existe la compilación no falla: se avisa al usarla.
const CONVERSORES = import.meta.glob('../editor/importarWord.js');
export const cargarConversor = async () => {
  const cargar = CONVERSORES['../editor/importarWord.js'];
  if (!cargar) throw new Error('La conversión de Word todavía no está disponible en esta versión de Edvanta Docs.');
  const mod = await cargar();
  if (typeof mod.wordABloques !== 'function') throw new Error('La conversión de Word no está disponible.');
  return mod.wordABloques;
};

/** Título de la clase: el que trae el documento o, si no, el nombre del archivo. */
export function tituloDeArchivo(nombre = '', titulo = '') {
  const t = String(titulo || '').replace(/\s+/g, ' ').trim();
  if (t) return t.slice(0, 200);
  return String(nombre).replace(/\.docx$/i, '').replace(/[_]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 200) || 'Clase sin título';
}

/** Separa los archivos que sí se pueden convertir (.docx) de los que no. */
export function clasificarArchivos(lista = []) {
  const validos = [];
  const rechazados = [];
  for (const f of lista) {
    const nombre = f?.name || '';
    if (/\.docx$/i.test(nombre)) validos.push(f);
    else if (/\.doc$/i.test(nombre)) rechazados.push({ nombre, motivo: 'Es un .doc antiguo: ábrelo en Word y guárdalo como .docx.' });
    else rechazados.push({ nombre, motivo: 'No es un documento de Word (.docx).' });
  }
  return { validos, rechazados };
}

const porcentajeDe = (p) => {
  if (typeof p === 'number') return p <= 1 ? p * 100 : p;
  if (p && typeof p === 'object') {
    if (typeof p.porcentaje === 'number') return p.porcentaje;
    if (typeof p.progreso === 'number') return p.progreso <= 1 ? p.progreso * 100 : p.progreso;
    if (p.total) return ((p.hechos ?? p.actual ?? 0) / p.total) * 100;
  }
  return null;
};

/** Qué está haciendo la conversión, en palabras (onProgreso de importarWord.js). */
export function detalleDeProgreso(p) {
  if (!p || typeof p !== 'object') return null;
  if (p.fase === 'subiendo' && p.total) return `Subiendo imágenes: ${p.hechas ?? 0} de ${p.total}`;
  if (p.fase === 'convirtiendo') return 'Convirtiendo el formato';
  if (p.fase === 'leyendo') return 'Leyendo el documento';
  return null;
}

const textoDe = (x) => (typeof x === 'string' ? x : x?.mensaje || x?.message || '');

const FASE = {
  en_cola: 'En espera',
  convirtiendo: 'Leyendo el documento',
  creando: 'Creando la clase',
  guardando: 'Guardando el contenido',
  lista: 'Lista',
  vacia: 'Creada sin contenido',
  error: 'No se subió',
  omitida: 'Sin subir',
};

function Archivo({ a, courseId, onQuitar, bloqueado }) {
  const href = a.lessonId ? ruta(`/cursos/${courseId}/clases/${a.lessonId}`) : null;
  const Icono = a.estado === 'lista' ? CheckCircle2
    : a.estado === 'error' ? XCircle
      : a.estado === 'vacia' ? AlertTriangle
        : ['convirtiendo', 'creando', 'guardando'].includes(a.estado) ? Loader2 : FileText;
  const color = a.estado === 'lista' ? 'text-[var(--aula-success)]'
    : a.estado === 'error' ? 'text-[var(--aula-danger)]'
      : a.estado === 'vacia' ? 'text-[var(--aula-warning)]' : 'text-[var(--aula-muted)]';
  const trabajando = ['convirtiendo', 'creando', 'guardando'].includes(a.estado);
  return (
    <li className="flex flex-col gap-2 border-b border-[var(--aula-border)] px-3 py-3 last:border-0">
      <div className="flex items-center gap-3">
        <Icono className={`h-5 w-5 shrink-0 ${color} ${trabajando ? 'motion-safe:animate-spin' : ''}`} aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{a.titulo || a.nombre}</p>
          <p className="truncate text-xs text-[var(--aula-muted)]">
            {a.titulo && a.titulo !== a.nombre ? `${a.nombre} · ` : ''}{(a.estado === 'convirtiendo' && a.detalle) || FASE[a.estado]}{a.bloques ? ` · ${a.bloques} ${a.bloques === 1 ? 'bloque' : 'bloques'}` : ''}
          </p>
        </div>
        {href && <Button size="sm" variant={a.estado === 'lista' ? 'secondary' : 'ghost'} icon={PenLine} to={href}>Abrir</Button>}
        {a.estado === 'en_cola' && !bloqueado && <IconButton icon={X} size="sm" label={`Quitar ${a.nombre}`} onClick={onQuitar} />}
      </div>
      {a.estado === 'convirtiendo' && a.progreso != null && <ProgressBar size="sm" value={a.progreso} label={`Leyendo ${a.nombre}`} />}
      {a.error && <p className="pl-8 text-sm text-[var(--aula-danger)]">{a.error}</p>}
      {a.avisos?.length > 0 && (
        <ul className="flex list-disc flex-col gap-0.5 pl-12 text-xs text-[var(--aula-warning)]">
          {a.avisos.slice(0, 6).map((x, i) => <li key={i}>{textoDe(x)}</li>)}
          {a.avisos.length > 6 && <li>Y {a.avisos.length - 6} avisos más.</li>}
        </ul>
      )}
    </li>
  );
}

export default function SubirWord({
  open, onClose, courseId, unidades = [], unidadInicial = null, onCambios,
}) {
  const navigate = useNavigate();
  const [destino, setDestino] = useState('');
  const [nuevaUnidad, setNuevaUnidad] = useState('');
  const [archivos, setArchivos] = useState([]);
  const [rechazados, setRechazados] = useState([]);
  const [fase, setFase] = useState('elegir'); // elegir | subiendo | terminado
  const [error, setError] = useState(null);
  const [arrastrando, setArrastrando] = useState(false);
  const detener = useRef(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    setDestino(unidadInicial ? String(unidadInicial.id) : unidades.length ? String(unidades[unidades.length - 1].id) : NUEVA);
    setNuevaUnidad(`Unidad ${unidades.length + 1}`);
    setArchivos([]);
    setRechazados([]);
    setFase('elegir');
    setError(null);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const subiendo = fase === 'subiendo';
  const agregar = (lista) => {
    const { validos, rechazados: malos } = clasificarArchivos(Array.from(lista || []));
    setRechazados(malos);
    setArchivos((prev) => {
      const nuevos = validos
        .filter((f) => !prev.some((p) => p.nombre === f.name && p.file.size === f.size))
        .map((f, i) => ({ id: `${Date.now()}-${i}-${f.name}`, file: f, nombre: f.name, estado: 'en_cola', progreso: null, avisos: [] }));
      const todos = [...prev, ...nuevos];
      if (todos.length > MAX_ARCHIVOS_WORD) setError(new Error(`Puedes subir hasta ${MAX_ARCHIVOS_WORD} documentos a la vez; quedaron los primeros ${MAX_ARCHIVOS_WORD}.`));
      return todos.slice(0, MAX_ARCHIVOS_WORD);
    });
  };
  const cambiar = (id, cambios) => setArchivos((prev) => prev.map((a) => (a.id === id ? { ...a, ...cambios } : a)));

  const subir = async () => {
    setError(null);
    if (destino === NUEVA && !nuevaUnidad.trim()) { setError(new Error('Escribe el título de la unidad nueva.')); return; }
    let wordABloques;
    try {
      wordABloques = await cargarConversor();
    } catch (err) {
      setError(err);
      return;
    }
    detener.current = false;
    setFase('subiendo');
    let moduleId = destino === NUEVA ? null : Number(destino);
    let hubo = false;
    const resultados = [];
    try {
      if (!moduleId) {
        const unidad = await crearUnidad(courseId, { title: nuevaUnidad.trim() });
        moduleId = unidad?.id;
        if (!moduleId) throw new Error('No se pudo crear la unidad.');
        hubo = true;
        setDestino(String(moduleId));
      }
    } catch (err) {
      setError(err);
      setFase('elegir');
      return;
    }

    for (const a of archivos) {
      if (a.estado !== 'en_cola') continue;
      if (detener.current) { cambiar(a.id, { estado: 'omitida' }); continue; }
      let lessonId = null;
      try {
        cambiar(a.id, { estado: 'convirtiendo', progreso: 0 });
        // eslint-disable-next-line no-await-in-loop
        const res = await wordABloques(a.file, {
          onProgreso: (p) => {
            const v = porcentajeDe(p);
            cambiar(a.id, { ...(v != null ? { progreso: v } : {}), detalle: detalleDeProgreso(p) });
          },
        });
        const titulo = tituloDeArchivo(a.nombre, res?.titulo);
        const subtitulo = typeof res?.subtitulo === 'string' ? res.subtitulo.trim().slice(0, 300) : '';
        const bloques = Array.isArray(res?.bloques) ? res.bloques : [];
        const avisos = Array.isArray(res?.avisos) ? res.avisos : [];
        cambiar(a.id, { estado: 'creando', titulo, avisos, detalle: null });
        // eslint-disable-next-line no-await-in-loop
        const clase = await crearClase(moduleId, subtitulo ? { title: titulo, subtitle: subtitulo } : { title: titulo });
        lessonId = clase?.id;
        if (!lessonId) throw new Error('El servidor no devolvió la clase creada.');
        hubo = true;
        cambiar(a.id, { estado: 'guardando', lessonId });
        if (!bloques.length) {
          cambiar(a.id, { estado: 'vacia', error: 'El documento no tenía contenido que se pudiera convertir. La clase quedó creada, en blanco.' });
          resultados.push({ lessonId, ok: false });
          continue;
        }
        // eslint-disable-next-line no-await-in-loop
        const guardado = await guardarContenido(lessonId, { revision: 0, documento: null, bloques });
        if (guardado?.sincronizado === false) {
          const problemas = (guardado.problemas || []).map((p) => p.message).filter(Boolean);
          cambiar(a.id, {
            estado: 'vacia',
            error: `La clase quedó creada, pero el contenido no se pudo guardar${problemas.length ? `: ${problemas.slice(0, 3).join(' ')}` : '.'} Ábrela para revisarla o corrige el documento y vuelve a subirlo.`,
          });
          resultados.push({ lessonId, ok: false });
        } else {
          cambiar(a.id, { estado: 'lista', bloques: guardado?.bloques?.length ?? bloques.length });
          resultados.push({ lessonId, ok: true, avisos: avisos.length });
        }
      } catch (err) {
        cambiar(a.id, {
          estado: lessonId ? 'vacia' : 'error',
          lessonId,
          error: lessonId
            ? `La clase quedó creada, pero no pudimos guardar el contenido: ${err?.message || 'error sin detalle'}.`
            : err?.message || 'No pudimos leer este documento.',
        });
        resultados.push({ lessonId, ok: false });
      }
    }
    setFase('terminado');
    if (hubo) onCambios?.();
    // Un solo documento que salió bien y sin avisos: directo al editor.
    if (resultados.length === 1 && resultados[0].ok && !resultados[0].avisos) {
      onClose();
      navigate(ruta(`/cursos/${courseId}/clases/${resultados[0].lessonId}`));
    }
  };

  const enCola = archivos.filter((a) => a.estado === 'en_cola').length;
  const listas = archivos.filter((a) => a.estado === 'lista');
  const conProblemas = archivos.filter((a) => a.estado === 'error' || a.estado === 'vacia').length;
  const hechos = archivos.filter((a) => !['en_cola', 'convirtiendo', 'creando', 'guardando'].includes(a.estado)).length;
  const primera = archivos.find((a) => a.lessonId && a.estado === 'lista') || archivos.find((a) => a.lessonId);

  return (
    <Modal
      open={open}
      onClose={subiendo ? undefined : onClose}
      dismissable={!subiendo}
      size="lg"
      title="Subir clases desde Word"
      description="Cada documento .docx se vuelve una clase nueva, con su texto, tablas e imágenes. El título de la clase es el primer título del documento o, si no tiene, el nombre del archivo."
      footer={fase === 'terminado' ? (
        <>
          <Button variant="ghost" onClick={onClose}>Cerrar</Button>
          {primera && <Button icon={PenLine} onClick={() => { onClose(); navigate(ruta(`/cursos/${courseId}/clases/${primera.lessonId}`)); }}>Abrir {listas.length > 1 ? 'la primera clase' : 'la clase'}</Button>}
        </>
      ) : (
        <>
          {subiendo
            ? <Button variant="secondary" onClick={() => { detener.current = true; }}>Detener después de este</Button>
            : <Button variant="ghost" onClick={onClose}>Cancelar</Button>}
          <Button icon={FileUp} onClick={subir} loading={subiendo} loadingLabel={`Subiendo ${Math.min(hechos + 1, archivos.length)} de ${archivos.length}…`} disabled={!enCola || subiendo}>
            {enCola ? `Subir ${enCola} ${enCola === 1 ? 'documento' : 'documentos'}` : 'Subir'}
          </Button>
        </>
      )}
    >
      <div className="flex flex-col gap-4">
        {error && <Alert tone="danger">{error.message}</Alert>}
        <div className="grid gap-4 sm:grid-cols-2">
          <Select className={destino === NUEVA ? '' : 'sm:col-span-2'} label="En la unidad" value={destino} disabled={fase !== 'elegir'} onChange={(e) => setDestino(e.target.value)}
            options={[
              ...unidades.map((u, i) => ({ value: String(u.id), label: nombreDeUnidad(u, i) })),
              { value: NUEVA, label: 'Una unidad nueva…' },
            ]} hint="Las clases quedan al final de la unidad, en el orden de la lista." />
          {destino === NUEVA && (
            <TextInput label="Título de la unidad nueva" value={nuevaUnidad} maxLength={200} disabled={fase !== 'elegir'} onChange={(e) => setNuevaUnidad(e.target.value)} />
          )}
        </div>

        {fase === 'elegir' && (
          <label
            className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-[var(--aula-radius-lg)] border-2 border-dashed px-6 py-7 text-center transition-colors focus-within:ring-2 focus-within:ring-[#0F7480] focus-within:ring-offset-2 ${arrastrando ? 'border-[var(--aula-primary)] bg-[var(--aula-primary-soft)]' : 'border-[var(--aula-border-strong)] bg-[var(--aula-surface-muted)] hover:border-[var(--aula-primary)]'}`}
            onDragOver={(e) => { e.preventDefault(); setArrastrando(true); }}
            onDragLeave={() => setArrastrando(false)}
            onDrop={(e) => { e.preventDefault(); setArrastrando(false); agregar(e.dataTransfer.files); }}
          >
            <FileUp className="h-8 w-8 text-[var(--aula-primary)]" aria-hidden="true" />
            <span className="text-sm font-semibold text-[var(--aula-primary)]">{archivos.length ? 'Agregar más documentos' : 'Elige tus documentos de Word o arrástralos aquí'}</span>
            <span className="text-xs text-[var(--aula-muted)]">Archivos .docx, hasta {MAX_ARCHIVOS_WORD} a la vez</span>
            <input ref={inputRef} type="file" multiple className="sr-only"
              accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              onChange={(e) => { agregar(e.target.files); e.target.value = ''; }} />
          </label>
        )}

        {rechazados.length > 0 && (
          <Alert tone="warning" title={rechazados.length === 1 ? 'Un archivo no se puede subir' : `${rechazados.length} archivos no se pueden subir`}>
            <ul className="mt-1 list-disc pl-5">{rechazados.map((r) => <li key={r.nombre}>{r.nombre}: {r.motivo}</li>)}</ul>
          </Alert>
        )}

        {subiendo && archivos.length > 1 && (
          <div className="flex flex-col gap-1.5" role="status" aria-live="polite">
            <p className="text-sm">{hechos} de {archivos.length} documentos</p>
            <ProgressBar value={(hechos / archivos.length) * 100} label="Avance de la subida" tone="primary" />
          </div>
        )}
        {fase === 'terminado' && (
          <Alert tone={conProblemas ? 'warning' : 'success'} title="Subida terminada">
            {listas.length} {listas.length === 1 ? 'clase quedó lista' : 'clases quedaron listas'}{conProblemas ? `; ${conProblemas} con problemas (abajo te contamos qué pasó con cada una)` : ''}.
            {' '}Revísalas en el editor antes de enviarlas a revisión o publicarlas.
          </Alert>
        )}

        {archivos.length > 0 && (
          <ul className="max-h-[22rem] overflow-y-auto rounded-[var(--aula-radius)] border border-[var(--aula-border)]" aria-label="Documentos">
            {archivos.map((a) => (
              <Archivo key={a.id} a={a} courseId={courseId} bloqueado={fase !== 'elegir'} onQuitar={() => setArchivos((prev) => prev.filter((x) => x.id !== a.id))} />
            ))}
          </ul>
        )}
      </div>
    </Modal>
  );
}
