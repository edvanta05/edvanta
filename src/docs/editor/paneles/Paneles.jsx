/**
 * Paneles laterales del editor: esquema, revisión de calidad, problemas
 * para la plataforma, vista en vivo, historial y comentarios.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle, AlertTriangle, ArrowRight, Check, CheckCircle2, Clock, CornerDownRight, Eye, History, Lightbulb,
  ListTree, MessageSquare, RotateCcw, Tag, Trash2, X,
} from 'lucide-react';
import { BlockList } from '../../../aula/blocks/BlockView';
import { Button } from '../../../aula/ui/Button';
import { Modal } from '../../../aula/ui/Dialog';
import { TextArea } from '../../../aula/ui/Form';
import { Alert, EmptyState, ErrorState, LoadingBlock, Spinner } from '../../../aula/ui/States';
import { Segmented } from '../../../aula/ui/Tabs';
import {
  actualizarComentario, borrarComentario, comentar, comentarios as leerComentarios, historial as leerHistorial, leerVersion,
} from '../../api';
import { hace } from '../../lib/estados';
import { Avatar } from '../../piezas';
import { analizarCalidad, esquemaDe } from '../calidad';
import { documentoABloques } from '../conversion';
import { seleccionarPorClave } from '../acciones';
import { anclaDeSeleccion, ubicarAncla } from '../extensiones/marcas';

export function MarcoDePanel({ titulo, icono: Icono, onCerrar, children, acciones, id }) {
  return (
    <section className="ed-panel" aria-labelledby={`${id}-titulo`} id={id}>
      <header className="ed-panel-cabeza">
        {Icono && <Icono className="h-4 w-4 text-[var(--aula-secondary)]" aria-hidden="true" />}
        <h2 id={`${id}-titulo`} className="min-w-0 flex-1 truncate text-sm font-extrabold">{titulo}</h2>
        {acciones}
        <button type="button" className="ed-boton-icono" aria-label={`Cerrar ${titulo.toLowerCase()}`} onClick={onCerrar}>
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </header>
      <div className="ed-panel-cuerpo">{children}</div>
    </section>
  );
}

/** Se vuelve a calcular con el documento, como mucho cada `ms`. */
function useDocumentoDiferido(editor, ms = 500) {
  const [doc, setDoc] = useState(() => editor?.state.doc);
  useEffect(() => {
    if (!editor) return undefined;
    let t = null;
    const alCambiar = () => {
      clearTimeout(t);
      t = setTimeout(() => setDoc(editor.state.doc), ms);
    };
    editor.on('update', alCambiar);
    return () => { clearTimeout(t); editor.off('update', alCambiar); };
  }, [editor, ms]);
  return doc;
}

// ── Esquema ─────────────────────────────────────────────────

export function PanelEsquema({ editor, onCerrar }) {
  const doc = useDocumentoDiferido(editor, 300);
  const lista = useMemo(() => (doc ? esquemaDe(doc) : []), [doc]);
  const ir = (pos) => {
    editor.chain().focus().setTextSelection(pos + 1).scrollIntoView().run();
  };
  return (
    <MarcoDePanel id="ed-panel-esquema" titulo="Esquema" icono={ListTree} onCerrar={onCerrar}>
      {lista.length === 0 ? (
        <p className="text-sm leading-relaxed text-[var(--aula-muted)]">
          Aquí aparecen los títulos de la clase. Usa «Título 1» (Ctrl+Alt+1) para las secciones y «Título 2» (Ctrl+Alt+2) para los apartados.
        </p>
      ) : (
        <ol className="flex flex-col gap-0.5">
          {lista.map((t) => (
            <li key={`${t.pos}-${t.texto}`}>
              <button
                type="button"
                className={`ed-esquema-item nivel-${t.nivel}`}
                onClick={() => ir(t.pos)}
              >
                {t.texto || <span className="italic text-[var(--aula-subtle)]">Título vacío</span>}
              </button>
            </li>
          ))}
        </ol>
      )}
    </MarcoDePanel>
  );
}

// ── Revisión de calidad ─────────────────────────────────────

const NIVELES = {
  error: { icon: AlertCircle, clase: 'text-[var(--aula-danger)]', nombre: 'Corregir' },
  aviso: { icon: AlertTriangle, clase: 'text-[var(--aula-warning)]', nombre: 'Revisar' },
  consejo: { icon: Lightbulb, clase: 'text-[var(--aula-secondary)]', nombre: 'Consejo' },
};

function Cifra({ valor, etiqueta }) {
  return (
    <div className="rounded-[var(--aula-radius-sm)] bg-[var(--aula-surface-muted)] px-3 py-2">
      <p className="text-lg font-extrabold tabular-nums leading-tight">{valor}</p>
      <p className="text-xs font-semibold text-[var(--aula-muted)]">{etiqueta}</p>
    </div>
  );
}

export function PanelCalidad({ editor, titulo, subtitulo, onCerrar }) {
  const doc = useDocumentoDiferido(editor, 600);
  const r = useMemo(() => (doc ? analizarCalidad(doc, { titulo, subtitulo }) : null), [doc, titulo, subtitulo]);
  if (!r) return null;
  return (
    <MarcoDePanel id="ed-panel-calidad" titulo="Revisión de calidad" icono={CheckCircle2} onCerrar={onCerrar}>
      <div className="grid grid-cols-3 gap-2">
        <Cifra valor={r.palabras.toLocaleString('es-CO')} etiqueta="palabras" />
        <Cifra valor={`${r.minutos} min`} etiqueta="de lectura" />
        <Cifra valor={r.imagenes} etiqueta={r.imagenes === 1 ? 'imagen' : 'imágenes'} />
      </div>
      <ul className="mt-3 flex flex-col gap-1 text-xs text-[var(--aula-muted)]">
        <li className="flex items-center gap-1.5">{r.sinAlt ? <AlertCircle className="h-3.5 w-3.5 text-[var(--aula-danger)]" aria-hidden="true" /> : <Check className="h-3.5 w-3.5 text-[var(--aula-success)]" aria-hidden="true" />}
          {r.sinAlt ? `${r.sinAlt} ${r.sinAlt === 1 ? 'imagen' : 'imágenes'} sin texto alternativo` : 'Todas las imágenes tienen texto alternativo'}</li>
        <li className="flex items-center gap-1.5">{r.titulos ? <Check className="h-3.5 w-3.5 text-[var(--aula-success)]" aria-hidden="true" /> : <AlertTriangle className="h-3.5 w-3.5 text-[var(--aula-warning)]" aria-hidden="true" />}
          {r.titulos ? `${r.titulos} ${r.titulos === 1 ? 'título' : 'títulos'} de sección` : 'Sin títulos de sección'}</li>
        <li className="flex items-center gap-1.5">{r.conReferencias ? <Check className="h-3.5 w-3.5 text-[var(--aula-success)]" aria-hidden="true" /> : <AlertTriangle className="h-3.5 w-3.5 text-[var(--aula-warning)]" aria-hidden="true" />}
          {r.conReferencias ? 'Tiene sección de referencias' : 'Sin sección de referencias'}</li>
        <li className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-[var(--aula-success)]" aria-hidden="true" />{r.vinculos ? `${r.vinculos} ${r.vinculos === 1 ? 'vínculo revisado' : 'vínculos revisados'}` : 'Sin vínculos en el texto'}</li>
      </ul>
      <div className="mt-4">
        {r.items.length === 0 ? (
          <Alert tone="success" title="Todo en orden">No encontramos nada para corregir. Revisa la vista en vivo antes de enviarla.</Alert>
        ) : (
          <ul className="flex flex-col gap-2" aria-label="Hallazgos">
            {r.items.map((it) => {
              const n = NIVELES[it.nivel];
              const Icono = n.icon;
              return (
                <li key={it.id} className="ed-hallazgo">
                  <Icono className={`mt-0.5 h-4 w-4 shrink-0 ${n.clase}`} aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold"><span className="sr-only">{n.nombre}: </span>{it.texto}</p>
                    {it.detalle && <p className="mt-0.5 text-xs leading-relaxed text-[var(--aula-muted)]">{it.detalle}</p>}
                  </div>
                  {it.clave && (
                    <button type="button" className="ed-boton-icono" aria-label={`Ir a: ${it.texto}`} title="Ir al bloque" onClick={() => seleccionarPorClave(editor, it.clave)}>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </MarcoDePanel>
  );
}

// ── Problemas para la plataforma ────────────────────────────

export function PanelProblemas({ editor, problemas, sincronizado, onCerrar, abrirEdicion }) {
  return (
    <MarcoDePanel id="ed-panel-problemas" titulo="Problemas para la plataforma" icono={AlertTriangle} onCerrar={onCerrar}>
      {sincronizado !== false && !problemas.length ? (
        <Alert tone="success" title="La plataforma tiene lo último">Lo que guardaste ya está en los bloques de la clase.</Alert>
      ) : (
        <>
          <p className="mb-3 text-sm leading-relaxed text-[var(--aula-muted)]">
            Tu trabajo está guardado en Docs, pero estos bloques no se pueden pasar a la plataforma hasta corregirlos. Mientras tanto, el Aula sigue mostrando la versión anterior.
          </p>
          <ul className="flex flex-col gap-2">
            {problemas.map((p) => (
              <li key={`${p.clave}-${p.field}-${p.message}`} className="ed-hallazgo">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--aula-danger)]" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">{p.etiqueta}</p>
                  <p className="text-xs leading-relaxed text-[var(--aula-muted)]">{p.message}</p>
                </div>
                {p.clave && (
                  <button type="button" className="ed-boton-sec" onClick={() => { seleccionarPorClave(editor, p.clave); if (p.editable) abrirEdicion(p.clave); }}>
                    Corregir
                  </button>
                )}
              </li>
            ))}
          </ul>
        </>
      )}
    </MarcoDePanel>
  );
}

// ── Vista en vivo ───────────────────────────────────────────

export function VistaDeClase({ bloques, archivos, titulo, subtitulo }) {
  const conId = useMemo(() => bloques.map((b, i) => ({ ...b, id: b.id ?? -(i + 1) })), [bloques]);
  return (
    <div className="aula-root c-raiz ed-vivo-raiz">
      <div className="c-w c-gr">
        <article className="c-ar">
          <header className="mb-6">
            <h1 className="ed-vivo-titulo">{titulo || 'Clase sin título'}</h1>
            {subtitulo && <p className="ed-vivo-subtitulo">{subtitulo}</p>}
          </header>
          {conId.length ? <BlockList blocks={conId} files={archivos} modoAutoria /> : <p className="text-sm text-[var(--aula-muted)]">La clase todavía no tiene contenido.</p>}
        </article>
      </div>
    </div>
  );
}

export function PanelVista({ editor, archivos, titulo, subtitulo, onCerrar, ancho, setAncho }) {
  const doc = useDocumentoDiferido(editor, 500);
  const bloques = useMemo(() => (doc ? documentoABloques(doc).bloques : []), [doc]);
  return (
    <MarcoDePanel
      id="ed-panel-vista"
      titulo="Vista en vivo"
      icono={Eye}
      onCerrar={onCerrar}
      acciones={(
        <button type="button" className="ed-boton-sec !h-7 !px-2 !text-xs" onClick={() => setAncho(!ancho)} aria-pressed={ancho}>
          {ancho ? 'Más angosta' : 'Más ancha'}
        </button>
      )}
    >
      <p className="mb-2 text-xs text-[var(--aula-muted)]">Así se ve en el Aula. Se actualiza mientras escribes; los archivos que todavía suben aparecen al terminar.</p>
      <div className="ed-vivo">
        <VistaDeClase bloques={bloques} archivos={archivos} titulo={titulo} subtitulo={subtitulo} />
      </div>
    </MarcoDePanel>
  );
}

// ── Historial ───────────────────────────────────────────────

export function PanelHistorial({ lessonId, archivos, onCerrar, onRestaurar, revision, soloLectura }) {
  const [estado, setEstado] = useState({ cargando: true, error: null, lista: [] });
  const [viendo, setViendo] = useState(null);
  const [version, setVersion] = useState({ cargando: false, datos: null, error: null });

  const cargar = useCallback(() => {
    setEstado((e) => ({ ...e, cargando: true, error: null }));
    leerHistorial(lessonId)
      .then((lista) => setEstado({ cargando: false, error: null, lista: Array.isArray(lista) ? lista : (lista?.historial || []) }))
      .catch((error) => setEstado({ cargando: false, error, lista: [] }));
  }, [lessonId]);
  useEffect(() => { cargar(); }, [cargar, revision]);

  const abrir = (item) => {
    setViendo(item);
    setVersion({ cargando: true, datos: null, error: null });
    leerVersion(item.id)
      .then((datos) => setVersion({ cargando: false, datos, error: null }))
      .catch((error) => setVersion({ cargando: false, datos: null, error }));
  };

  return (
    <MarcoDePanel id="ed-panel-historial" titulo="Historial de versiones" icono={History} onCerrar={onCerrar}>
      {estado.error && <ErrorState error={estado.error} onRetry={cargar} />}
      {estado.cargando && !estado.lista.length && <LoadingBlock rows={4} label="Cargando el historial" />}
      {!estado.cargando && !estado.error && !estado.lista.length && (
        <EmptyState icon={History} title="Todavía no hay versiones" description="Se anota una versión al guardar tras un rato de trabajo, al cambiar de estado y cuando guardas una versión con nombre." />
      )}
      <ol className="flex flex-col gap-1.5">
        {estado.lista.map((h) => (
          <li key={h.id}>
            <button type="button" className="ed-version" onClick={() => abrir(h)}>
              <span className="flex min-w-0 flex-1 flex-col text-left">
                <span className="flex items-center gap-1.5 text-sm font-semibold">
                  {h.etiqueta && <Tag className="h-3.5 w-3.5 text-[var(--aula-accent)]" aria-hidden="true" />}
                  <span className="truncate">{h.etiqueta || new Date(h.creadoEn).toLocaleString('es-CO', { dateStyle: 'medium', timeStyle: 'short' })}</span>
                </span>
                <span className="truncate text-xs text-[var(--aula-muted)]">
                  {h.autor?.nombre || 'Alguien'} · {hace(h.creadoEn)}{typeof h.palabras === 'number' ? ` · ${h.palabras.toLocaleString('es-CO')} palabras` : ''}{h.motivo ? ` · ${h.motivo}` : ''}
                </span>
              </span>
              <Clock className="h-4 w-4 shrink-0 text-[var(--aula-subtle)]" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ol>
      {viendo && (
        <Modal
          open
          size="xl"
          onClose={() => setViendo(null)}
          title={viendo.etiqueta || 'Versión anterior'}
          description={`${viendo.autor?.nombre || 'Alguien'} · ${new Date(viendo.creadoEn).toLocaleString('es-CO', { dateStyle: 'long', timeStyle: 'short' })}`}
          footer={(
            <>
              <Button variant="secondary" onClick={() => setViendo(null)}>Cerrar</Button>
              {!soloLectura && (
                <Button icon={RotateCcw} disabled={!version.datos} onClick={() => { onRestaurar(version.datos); setViendo(null); }}>
                  Restaurar esta versión
                </Button>
              )}
            </>
          )}
        >
          {version.cargando && <Spinner label="Cargando la versión" />}
          {version.error && <ErrorState error={version.error} onRetry={() => abrir(viendo)} />}
          {version.datos && (
            <>
              <Alert tone="info" className="mb-4">Al restaurarla, lo que tienes ahora queda guardado en el historial: no se pierde nada.</Alert>
              <div className="rounded-[var(--aula-radius)] border border-[var(--aula-border)]">
                <VistaDeClase bloques={version.datos.bloques || []} archivos={archivos} titulo={version.datos.titulo || ''} />
              </div>
            </>
          )}
        </Modal>
      )}
    </MarcoDePanel>
  );
}

// ── Comentarios ─────────────────────────────────────────────

function Comentario({ c, respuestas, yoId, esAdmin, onResponder, onResolver, onBorrar, onIr, activo }) {
  const [respondiendo, setRespondiendo] = useState(false);
  const [texto, setTexto] = useState('');
  const [enviando, setEnviando] = useState(false);
  const responder = async () => {
    if (!texto.trim()) return;
    setEnviando(true);
    try {
      await onResponder(c, texto.trim());
      setTexto('');
      setRespondiendo(false);
    } finally {
      setEnviando(false);
    }
  };
  return (
    <li className={`ed-comentario ${c.resuelto ? 'is-resuelto' : ''} ${activo ? 'is-activo' : ''}`} data-id={c.id}>
      <div className="flex items-start gap-2">
        <Avatar persona={c.autor} size="sm" />
        <div className="min-w-0 flex-1">
          <p className="text-xs"><strong className="text-sm">{c.autor?.nombre || 'Alguien'}</strong> <span className="text-[var(--aula-subtle)]">· {hace(c.creadoEn)}</span></p>
          {c.tipo === 'revision' && <p className="mt-0.5 inline-block rounded bg-[var(--aula-warning-soft)] px-1.5 text-xs font-bold text-[var(--aula-warning)]">Nota de revisión</p>}
        </div>
      </div>
      {c.cita && (
        <button type="button" className="ed-cita" onClick={() => onIr(c)} title="Ir al fragmento">
          «{c.cita.length > 140 ? `${c.cita.slice(0, 140)}…` : c.cita}»
        </button>
      )}
      <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed">{c.texto}</p>
      {respuestas.length > 0 && (
        <ul className="mt-2 flex flex-col gap-2 border-l-2 border-[var(--aula-border)] pl-3">
          {respuestas.map((r) => (
            <li key={r.id}>
              <p className="text-xs"><strong>{r.autor?.nombre || 'Alguien'}</strong> <span className="text-[var(--aula-subtle)]">· {hace(r.creadoEn)}</span></p>
              <p className="whitespace-pre-wrap text-sm leading-relaxed">{r.texto}</p>
              {(r.autor?.id === yoId || esAdmin) && (
                <button type="button" className="text-xs font-semibold text-[var(--aula-muted)] hover:text-[var(--aula-danger)]" onClick={() => onBorrar(r)}>Borrar</button>
              )}
            </li>
          ))}
        </ul>
      )}
      {respondiendo ? (
        <div className="mt-2 flex flex-col gap-2">
          <TextArea label="Respuesta" rows={2} value={texto} onChange={(e) => setTexto(e.target.value)} maxLength={2000} data-autofocus />
          <div className="flex justify-end gap-2">
            <Button size="sm" variant="ghost" onClick={() => setRespondiendo(false)}>Cancelar</Button>
            <Button size="sm" loading={enviando} disabled={!texto.trim()} onClick={responder}>Responder</Button>
          </div>
        </div>
      ) : (
        <div className="mt-2 flex flex-wrap gap-1">
          <button type="button" className="ed-boton-sec !h-7 !px-2 !text-xs" onClick={() => setRespondiendo(true)}><CornerDownRight className="h-3.5 w-3.5" aria-hidden="true" />Responder</button>
          <button type="button" className="ed-boton-sec !h-7 !px-2 !text-xs" onClick={() => onResolver(c)}>
            {c.resuelto ? <><RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />Reabrir</> : <><Check className="h-3.5 w-3.5" aria-hidden="true" />Resolver</>}
          </button>
          {(c.autor?.id === yoId || esAdmin) && (
            <button type="button" className="ed-boton-icono !h-7 !w-7" aria-label="Borrar el comentario" title="Borrar" onClick={() => onBorrar(c)}><Trash2 className="h-3.5 w-3.5" aria-hidden="true" /></button>
          )}
        </div>
      )}
    </li>
  );
}

export function PanelComentarios({
  editor, lessonId, yo, esAdmin, nuevo, setNuevo, activo, setActivo, onCerrar, toast, alContar,
}) {
  const [estado, setEstado] = useState({ cargando: true, error: null, lista: [] });
  const [filtro, setFiltro] = useState('abiertos');
  const [texto, setTexto] = useState('');
  const [enviando, setEnviando] = useState(false);
  const lista = useRef(null);

  const cargar = useCallback(() => {
    leerComentarios(lessonId)
      .then((l) => setEstado({ cargando: false, error: null, lista: Array.isArray(l) ? l : (l?.comentarios || []) }))
      .catch((error) => setEstado((e) => ({ ...e, cargando: false, error })));
  }, [lessonId]);
  useEffect(() => { cargar(); }, [cargar]);

  // Marcas en la hoja: cada comentario abierto con su fragmento.
  useEffect(() => {
    if (!editor) return undefined;
    const marcar = () => {
      const marcas = estado.lista
        .filter((c) => !c.padreId && !c.resuelto)
        .map((c) => {
          const lugar = ubicarAncla(editor.state.doc, c.ancla, c.cita);
          return lugar ? { id: c.id, ...lugar, activo: c.id === activo } : null;
        })
        .filter(Boolean);
      editor.commands.marcarComentarios(marcas);
    };
    marcar();
    return () => { if (!editor.isDestroyed) editor.commands.marcarComentarios([]); };
  }, [editor, estado.lista, activo]);

  useEffect(() => { alContar?.(estado.lista.filter((c) => !c.padreId && !c.resuelto).length); }, [estado.lista, alContar]);

  useEffect(() => {
    if (activo) lista.current?.querySelector(`[data-id="${activo}"]`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [activo]);

  const raiz = estado.lista.filter((c) => !c.padreId);
  const visibles = raiz.filter((c) => (filtro === 'todos' ? true : filtro === 'resueltos' ? c.resuelto : !c.resuelto));
  const respuestasDe = (id) => estado.lista.filter((c) => c.padreId === id);

  const publicar = async () => {
    if (!texto.trim()) return;
    setEnviando(true);
    try {
      const c = await comentar(lessonId, { texto: texto.trim(), cita: nuevo?.cita || undefined, ancla: nuevo?.ancla || undefined });
      setEstado((e) => ({ ...e, lista: [...e.lista, c] }));
      setTexto('');
      setNuevo(null);
      setActivo(c?.id || null);
    } catch (err) {
      toast.error(err?.message || 'No se pudo publicar el comentario.');
    } finally {
      setEnviando(false);
    }
  };

  const onResponder = async (padre, t) => {
    try {
      const c = await comentar(lessonId, { texto: t, padreId: padre.id });
      setEstado((e) => ({ ...e, lista: [...e.lista, c] }));
    } catch (err) {
      toast.error(err?.message || 'No se pudo responder.');
      throw err;
    }
  };
  const onResolver = async (c) => {
    try {
      const actualizado = await actualizarComentario(c.id, { resuelto: !c.resuelto });
      setEstado((e) => ({ ...e, lista: e.lista.map((x) => (x.id === c.id ? { ...x, ...(actualizado || {}), resuelto: !c.resuelto } : x)) }));
    } catch (err) {
      toast.error(err?.message || 'No se pudo cambiar el comentario.');
    }
  };
  const onBorrar = async (c) => {
    try {
      await borrarComentario(c.id);
      setEstado((e) => ({ ...e, lista: e.lista.filter((x) => x.id !== c.id && x.padreId !== c.id) }));
    } catch (err) {
      toast.error(err?.message || 'No se pudo borrar el comentario.');
    }
  };
  const onIr = (c) => {
    setActivo(c.id);
    const lugar = ubicarAncla(editor.state.doc, c.ancla, c.cita);
    if (lugar) editor.chain().focus().setTextSelection({ from: lugar.desde, to: lugar.hasta }).scrollIntoView().run();
    else toast.info('Ese fragmento ya no está en la clase (se editó o se borró).');
  };

  return (
    <MarcoDePanel id="ed-panel-comentarios" titulo="Comentarios" icono={MessageSquare} onCerrar={onCerrar}>
      {nuevo !== null && nuevo !== undefined && (
        <div className="ed-comentario-nuevo">
          {nuevo.cita
            ? <p className="ed-cita">«{nuevo.cita.length > 160 ? `${nuevo.cita.slice(0, 160)}…` : nuevo.cita}»</p>
            : <p className="text-xs text-[var(--aula-muted)]">Comentario sobre toda la clase.</p>}
          <TextArea label="Tu comentario" rows={3} value={texto} onChange={(e) => setTexto(e.target.value)} maxLength={2000} data-autofocus
            onKeyDown={(e) => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') publicar(); }} />
          <div className="flex justify-end gap-2">
            <Button size="sm" variant="ghost" onClick={() => { setNuevo(null); setTexto(''); }}>Cancelar</Button>
            <Button size="sm" loading={enviando} disabled={!texto.trim()} onClick={publicar}>Comentar</Button>
          </div>
        </div>
      )}
      {nuevo == null && (
        <Button size="sm" variant="secondary" className="mb-3 w-full" onClick={() => setNuevo(anclaDeSeleccion(editor.state) || { cita: '', ancla: null })}>
          Nuevo comentario
        </Button>
      )}
      <div className="mb-3">
        <Segmented label="Mostrar" value={filtro} onChange={setFiltro}
          options={[{ value: 'abiertos', label: 'Abiertos' }, { value: 'resueltos', label: 'Resueltos' }, { value: 'todos', label: 'Todos' }]} />
      </div>
      {estado.error && <ErrorState error={estado.error} onRetry={cargar} />}
      {estado.cargando && <LoadingBlock rows={3} label="Cargando los comentarios" />}
      {!estado.cargando && !estado.error && visibles.length === 0 && (
        <p className="text-sm leading-relaxed text-[var(--aula-muted)]">
          {filtro === 'resueltos' ? 'No hay comentarios resueltos.' : 'No hay comentarios abiertos. Selecciona un fragmento y pulsa Ctrl+Alt+M para comentar.'}
        </p>
      )}
      <ul ref={lista} className="flex flex-col gap-2">
        {visibles.map((c) => (
          <Comentario key={c.id} c={c} respuestas={respuestasDe(c.id)} yoId={yo?.id} esAdmin={esAdmin} activo={c.id === activo}
            onResponder={onResponder} onResolver={onResolver} onBorrar={onBorrar} onIr={onIr} />
        ))}
      </ul>
    </MarcoDePanel>
  );
}
