/**
 * Diálogos del editor: vínculo, importar Word, plantillas, conflicto al
 * guardar, versión con nombre, devolver con nota, publicar y atajos.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle, CheckCircle2, ExternalLink, FileUp, LayoutTemplate, Rocket, XCircle,
} from 'lucide-react';
import { Button } from '../../../aula/ui/Button';
import { Modal } from '../../../aula/ui/Dialog';
import { Checkbox, TextArea, TextInput } from '../../../aula/ui/Form';
import { Alert, ErrorState, LoadingBlock, Spinner } from '../../../aula/ui/States';
import { leerCurso, listarPlantillas, publicarCurso, revisarPublicacion } from '../../api';
import { urlDelSitio } from '../../lib/estructura';
import { hace } from '../../lib/estados';
import { ATAJOS } from '../extensiones/atajos';
import { elegirArchivos } from '../acciones';

// ── Vínculo ─────────────────────────────────────────────────

const PROTOCOLO = /^(https?:\/\/|mailto:|tel:)/i;

export function normalizarUrl(valor) {
  const v = String(valor || '').trim();
  if (!v) return '';
  if (PROTOCOLO.test(v)) return v;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return `mailto:${v}`;
  if (/^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(v)) return `https://${v}`;
  return v;
}

export function DialogoVinculo({ editor, onClose }) {
  const inicial = useMemo(() => {
    const { from, to, empty } = editor.state.selection;
    const href = editor.getAttributes('link').href || '';
    return { href, texto: empty ? '' : editor.state.doc.textBetween(from, to, ' '), vacio: empty };
  }, [editor]);
  const [href, setHref] = useState(inicial.href);
  const [texto, setTexto] = useState(inicial.texto);
  const [error, setError] = useState(null);

  const aplicar = () => {
    const url = normalizarUrl(href);
    if (!PROTOCOLO.test(url)) { setError('Escribe una dirección completa (https://…), un correo o un teléfono.'); return; }
    const c = editor.chain().focus();
    if (inicial.vacio && !editor.isActive('link')) {
      const t = texto.trim() || url.replace(/^mailto:|^tel:/, '');
      c.insertContent({ type: 'text', text: t, marks: [{ type: 'link', attrs: { href: url } }] }).run();
    } else {
      c.extendMarkRange('link').setLink({ href: url }).run();
    }
    onClose();
  };
  const quitar = () => { editor.chain().focus().extendMarkRange('link').unsetLink().run(); onClose(); };

  return (
    <Modal
      open
      size="sm"
      onClose={onClose}
      title={inicial.href ? 'Editar vínculo' : 'Insertar vínculo'}
      footer={(
        <>
          {inicial.href && <Button variant="ghost" onClick={quitar}>Quitar vínculo</Button>}
          <Button variant="secondary" onClick={onClose}>Cancelar</Button>
          <Button onClick={aplicar}>Aplicar</Button>
        </>
      )}
    >
      <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); aplicar(); }}>
        {inicial.vacio && !inicial.href && (
          <TextInput label="Texto que se muestra" value={texto} onChange={(e) => setTexto(e.target.value)} maxLength={300}
            hint="Di a dónde lleva: «Guía de práctica clínica 2024», no «clic aquí»." />
        )}
        <TextInput label="Dirección" value={href} onChange={(e) => { setHref(e.target.value); setError(null); }} error={error}
          placeholder="https://" inputMode="url" data-autofocus hint="Se abre en una pestaña nueva." />
        <button type="submit" className="hidden" aria-hidden="true" tabIndex={-1}>Aplicar</button>
      </form>
    </Modal>
  );
}

// ── Importar Word ───────────────────────────────────────────

export function DialogoWord({ archivoInicial, onClose, onImportar, tieneContenido, tituloActual }) {
  const [archivo, setArchivo] = useState(archivoInicial || null);
  const [fase, setFase] = useState(archivoInicial ? 'convirtiendo' : 'elegir');
  const [progreso, setProgreso] = useState(null);
  const [resultado, setResultado] = useState(null);
  const [error, setError] = useState(null);
  const [usarTitulo, setUsarTitulo] = useState(!String(tituloActual || '').trim());
  const vivo = useRef(true);
  const iniciado = useRef(false);
  useEffect(() => {
    vivo.current = true;
    return () => { vivo.current = false; };
  }, []);

  const convertir = async (file) => {
    setArchivo(file);
    setFase('convirtiendo');
    setError(null);
    try {
      const { wordABloques } = await import('../importarWord');
      const r = await wordABloques(file, { onProgreso: (p) => vivo.current && setProgreso(p) });
      if (!vivo.current) return;
      setResultado(r);
      setUsarTitulo(!String(tituloActual || '').trim() || /^clase( nueva| sin título)?\s*\d*$/i.test(String(tituloActual).trim()));
      setFase('listo');
    } catch (err) {
      if (!vivo.current) return;
      setError(err);
      setFase('elegir');
    }
  };

  // Una sola vez aunque React monte dos veces en desarrollo (no subir las imágenes dos veces).
  useEffect(() => {
    if (archivoInicial && !iniciado.current) { iniciado.current = true; convertir(archivoInicial); }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const elegir = async () => {
    const [f] = await elegirArchivos({ accept: '.docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
    if (f) convertir(f);
  };

  const importar = (modo) => { onImportar(resultado, { modo, usarTitulo }); onClose(); };
  const texto = progreso?.fase === 'subiendo' && progreso.total
    ? `Subiendo imágenes: ${progreso.hechas} de ${progreso.total}`
    : progreso?.fase === 'leyendo' ? 'Leyendo el documento…' : 'Convirtiendo el documento…';

  return (
    <Modal
      open
      onClose={onClose}
      dismissable={fase !== 'convirtiendo'}
      title="Importar un documento de Word"
      description="Trae el texto, los títulos, las listas, las tablas y las imágenes de un archivo .docx."
      footer={fase === 'listo' ? (
        <>
          <Button variant="secondary" onClick={onClose}>Cancelar</Button>
          {tieneContenido && <Button variant="secondary" onClick={() => importar('agregar')}>Agregar al final</Button>}
          <Button onClick={() => importar(tieneContenido ? 'reemplazar' : 'agregar')}>{tieneContenido ? 'Reemplazar el contenido' : 'Importar'}</Button>
        </>
      ) : <Button variant="secondary" onClick={onClose} disabled={fase === 'convirtiendo'}>Cancelar</Button>}
    >
      {fase === 'elegir' && (
        <div className="flex flex-col gap-4">
          {error && <Alert tone="danger" title="No se pudo importar">{error.message}</Alert>}
          <button type="button" className="ed-zona-word" onClick={elegir}>
            <FileUp className="h-8 w-8 text-[var(--aula-secondary)]" aria-hidden="true" />
            <span className="text-sm font-bold">Elegir un documento de Word</span>
            <span className="text-xs text-[var(--aula-muted)]">Archivo .docx. Las imágenes se suben solas.</span>
          </button>
          <ul className="list-disc pl-5 text-xs leading-relaxed text-[var(--aula-muted)]">
            <li>«Título» de Word pasa a ser el título de la clase; «Título 1» y «Título 2», sus secciones.</li>
            <li>Se conservan negrita, cursiva, subrayado, listas, tablas (con celdas combinadas), vínculos y notas al pie.</li>
            <li>La letra, los colores y los tamaños del documento se cambian por los de la clase.</li>
          </ul>
        </div>
      )}
      {fase === 'convirtiendo' && (
        <div className="flex flex-col items-center gap-3 py-8 text-center" role="status" aria-live="polite">
          <Spinner label={texto} />
          {archivo && <p className="text-xs text-[var(--aula-muted)]">{archivo.name}</p>}
          {progreso && (
            <div className="ed-progreso-barra w-64" aria-hidden="true"><span style={{ width: `${Math.round((progreso.progreso || 0) * 100)}%` }} /></div>
          )}
        </div>
      )}
      {fase === 'listo' && resultado && (
        <div className="flex flex-col gap-4">
          <Alert tone="success" title={`«${resultado.titulo}» está listo`}>
            {resultado.bloques.length} {resultado.bloques.length === 1 ? 'bloque' : 'bloques'}
            {resultado.archivos.length ? ` y ${resultado.archivos.length} ${resultado.archivos.length === 1 ? 'imagen subida' : 'imágenes subidas'}` : ''}.
          </Alert>
          {resultado.avisos.length > 0 && (
            <Alert tone="warning" title="Revisa esto después de importar">
              <ul className="list-disc pl-4">{resultado.avisos.map((a) => <li key={a}>{a}</li>)}</ul>
            </Alert>
          )}
          <Checkbox checked={usarTitulo} onChange={(e) => setUsarTitulo(e.target.checked)}
            label={`Usar «${resultado.titulo}» como título de la clase`}
            description={resultado.subtitulo ? `Y «${resultado.subtitulo}» como subtítulo.` : undefined} />
          {tieneContenido && (
            <p className="text-sm leading-relaxed text-[var(--aula-muted)]">
              La clase ya tiene contenido. Puedes <strong>reemplazarlo</strong> (queda en el historial) o <strong>agregar</strong> el documento al final.
            </p>
          )}
        </div>
      )}
    </Modal>
  );
}

// ── Plantillas ──────────────────────────────────────────────

const reemplazos = (texto, { clase, curso }, html = false) => {
  const esc = (s) => (html ? String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]) : String(s));
  return String(texto ?? '').replace(/\{\{\s*clase\s*\}\}/g, esc(clase)).replace(/\{\{\s*curso\s*\}\}/g, esc(curso));
};

export function aplicarPlantilla(bloques = [], datos) {
  return bloques.map((b) => {
    const d = { ...(b.data || {}) };
    if (typeof d.text === 'string') d.text = reemplazos(d.text, datos).slice(0, 200);
    if (typeof d.title === 'string') d.title = reemplazos(d.title, datos).slice(0, 200);
    if (typeof d.html === 'string') d.html = reemplazos(d.html, datos, true);
    return { type: b.type, data: d, allowDownload: false };
  });
}

export function DialogoPlantillas({ onClose, onAplicar, tieneContenido, clase }) {
  const [estado, setEstado] = useState({ cargando: true, error: null, lista: [] });
  const [elegida, setElegida] = useState(null);
  const cargar = () => {
    setEstado((e) => ({ ...e, cargando: true, error: null }));
    listarPlantillas()
      .then((l) => setEstado({ cargando: false, error: null, lista: Array.isArray(l) ? l : (l?.plantillas || []) }))
      .catch((error) => setEstado({ cargando: false, error, lista: [] }));
  };
  useEffect(cargar, []);
  const aplicar = (modo) => {
    const p = estado.lista.find((x) => x.id === elegida);
    if (!p) return;
    onAplicar(aplicarPlantilla(p.bloques, { clase: clase?.title || '', curso: clase?.courseTitle || '' }), modo);
    onClose();
  };
  return (
    <Modal
      open
      size="lg"
      onClose={onClose}
      title="Plantillas de clase"
      description="Una estructura lista para empezar. Después la completas y la ajustas."
      footer={(
        <>
          <Button variant="secondary" onClick={onClose}>Cancelar</Button>
          {tieneContenido && <Button variant="secondary" disabled={!elegida} onClick={() => aplicar('agregar')}>Agregar al final</Button>}
          <Button disabled={!elegida} onClick={() => aplicar(tieneContenido ? 'reemplazar' : 'agregar')}>{tieneContenido ? 'Reemplazar el contenido' : 'Usar esta plantilla'}</Button>
        </>
      )}
    >
      {estado.error && <ErrorState error={estado.error} onRetry={cargar} />}
      {estado.cargando && <LoadingBlock rows={3} label="Cargando las plantillas" />}
      {!estado.cargando && !estado.error && (
        <div role="radiogroup" aria-label="Plantillas" className="grid gap-3 sm:grid-cols-2">
          {estado.lista.map((p) => (
            <button
              key={p.id}
              type="button"
              role="radio"
              aria-checked={elegida === p.id}
              onClick={() => setElegida(p.id)}
              className={`ed-plantilla ${elegida === p.id ? 'is-elegida' : ''}`}
            >
              <LayoutTemplate className="h-5 w-5 text-[var(--aula-secondary)]" aria-hidden="true" />
              <span className="text-sm font-bold">{p.nombre}</span>
              {p.descripcion && <span className="text-xs leading-relaxed text-[var(--aula-muted)]">{p.descripcion}</span>}
              <span className="text-xs text-[var(--aula-subtle)]">{(p.bloques || []).length} bloques{p.integrada ? ' · de Edvanta' : ''}</span>
            </button>
          ))}
          {estado.lista.length === 0 && <p className="text-sm text-[var(--aula-muted)]">Todavía no hay plantillas.</p>}
        </div>
      )}
    </Modal>
  );
}

// ── Conflicto al guardar (409) ──────────────────────────────

export function DialogoConflicto({ error, onForzar, onRecargar, onCopiar }) {
  const detalle = error?.details || error?.data?.error || error?.body?.error || {};
  const quien = detalle.actualizadoPor?.nombre || 'Otra persona';
  const cuando = detalle.actualizadoEn ? hace(detalle.actualizadoEn) : 'hace un momento';
  return (
    <Modal open size="md" dismissable={false} onClose={() => {}} title="Esta clase cambió mientras la editabas"
      description={`${quien} guardó una versión ${cuando}. Para no perder trabajo de nadie, elige qué hacer.`}
      footer={(
        <>
          <Button variant="ghost" onClick={onCopiar}>Copiar mi texto</Button>
          <Button variant="secondary" onClick={onRecargar}>Cargar la versión de {quien.split(' ')[0]}</Button>
          <Button onClick={onForzar}>Guardar la mía encima</Button>
        </>
      )}
    >
      <ul className="flex flex-col gap-3 text-sm leading-relaxed">
        <li><strong>Cargar la versión de {quien.split(' ')[0]}:</strong> ves lo último guardado. Tus cambios de los últimos segundos se pierden (cópialos antes si los necesitas).</li>
        <li><strong>Guardar la mía encima:</strong> tu versión queda como la actual. La otra no se borra: queda en el historial y se puede restaurar.</li>
      </ul>
    </Modal>
  );
}

// ── Versión con nombre ──────────────────────────────────────

export function DialogoVersion({ onClose, onGuardar }) {
  const [etiqueta, setEtiqueta] = useState('');
  const [guardando, setGuardando] = useState(false);
  const guardar = async () => {
    setGuardando(true);
    try { await onGuardar(etiqueta.trim()); onClose(); } finally { setGuardando(false); }
  };
  return (
    <Modal open size="sm" onClose={onClose} title="Guardar una versión con nombre"
      description="Las versiones con nombre no se borran nunca del historial."
      footer={<><Button variant="secondary" onClick={onClose}>Cancelar</Button><Button loading={guardando} disabled={etiqueta.trim().length < 2} onClick={guardar}>Guardar versión</Button></>}>
      <form onSubmit={(e) => { e.preventDefault(); if (etiqueta.trim().length >= 2) guardar(); }}>
        <TextInput label="Nombre" value={etiqueta} onChange={(e) => setEtiqueta(e.target.value)} maxLength={80} placeholder="Por ejemplo: Revisada por la doctora" data-autofocus />
      </form>
    </Modal>
  );
}

// ── Devolver con nota ───────────────────────────────────────

export function DialogoDevolver({ onClose, onDevolver }) {
  const [nota, setNota] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState(null);
  const devolver = async () => {
    setEnviando(true);
    setError(null);
    try { await onDevolver(nota.trim()); onClose(); } catch (err) { setError(err); setEnviando(false); }
  };
  return (
    <Modal open size="md" onClose={onClose} title="Devolver la clase con cambios"
      description="Quien redacta ve tu nota en los comentarios de la clase."
      footer={<><Button variant="secondary" onClick={onClose}>Cancelar</Button><Button loading={enviando} disabled={nota.trim().length < 5} onClick={devolver}>Devolver</Button></>}>
      {error && <Alert tone="danger" className="mb-3">{error.message}</Alert>}
      <TextArea label="Qué hay que cambiar" required rows={5} value={nota} onChange={(e) => setNota(e.target.value)} maxLength={2000}
        hint="Sé concreta: qué sección, qué falta y por qué. Mínimo 5 caracteres." data-autofocus />
    </Modal>
  );
}

// ── Publicar en vivo ────────────────────────────────────────

function ListaDeChequeo({ items, tono }) {
  const Icono = tono === 'danger' ? XCircle : AlertTriangle;
  return (
    <ul className="flex flex-col gap-1.5">
      {items.map((e, i) => (
        // eslint-disable-next-line react/no-array-index-key
        <li key={`${e.code}-${i}`} className="flex items-start gap-2 text-sm leading-relaxed">
          <Icono className={`mt-0.5 h-4 w-4 shrink-0 ${tono === 'danger' ? 'text-[var(--aula-danger)]' : 'text-[var(--aula-warning)]'}`} aria-hidden="true" />
          <span>{e.message}</span>
        </li>
      ))}
    </ul>
  );
}

export function DialogoPublicar({ courseId, onClose, guardarAntes, toast }) {
  const [chequeo, setChequeo] = useState({ cargando: true, error: null, datos: null });
  const [curso, setCurso] = useState(null);
  const [resumen, setResumen] = useState('');
  const [obligatoria, setObligatoria] = useState(false);
  const [publicando, setPublicando] = useState(false);
  const [publicada, setPublicada] = useState(null);
  const [error, setError] = useState(null);

  const cargar = async () => {
    setChequeo({ cargando: true, error: null, datos: null });
    try {
      await guardarAntes?.();
      const [datos, c] = await Promise.all([revisarPublicacion(courseId), leerCurso(courseId).catch(() => null)]);
      setChequeo({ cargando: false, error: null, datos });
      setCurso(c?.curso || null);
    } catch (err) {
      setChequeo({ cargando: false, error: err, datos: null });
    }
  };
  useEffect(() => { cargar(); }, [courseId]); // eslint-disable-line react-hooks/exhaustive-deps

  const c = chequeo.datos || {};
  const primera = Boolean(c.diff?.first);
  const faltaResumen = !primera && resumen.trim().length < 5;
  const enVivo = curso?.urlAula ? (curso.urlAula.startsWith('http') ? curso.urlAula : urlDelSitio(curso.urlAula)) : null;

  const publicar = async () => {
    setPublicando(true);
    setError(null);
    try {
      const res = await publicarCurso(courseId, { resumen: resumen.trim(), obligatoria: !primera && obligatoria });
      const numero = res?.version?.number ?? c.nextVersion;
      setPublicada({ numero });
      toast?.success(`Versión ${numero} publicada. Ya está en vivo en el Aula.`);
      try {
        const nuevo = await leerCurso(courseId);
        setCurso(nuevo?.curso || curso);
      } catch { /* el enlace de antes sirve igual */ }
    } catch (err) {
      setError(err);
    } finally {
      setPublicando(false);
    }
  };

  return (
    <Modal
      open
      size="lg"
      onClose={onClose}
      dismissable={!publicando}
      title={publicada ? `Versión ${publicada.numero} publicada` : 'Publicar los cambios en el Aula'}
      description={curso?.title ? `«${curso.title}»` : undefined}
      footer={publicada ? (
        <>
          <Button variant="secondary" onClick={onClose}>Seguir editando</Button>
          {enVivo && <Button icon={ExternalLink} href={enVivo} target="_blank" rel="noopener noreferrer">Ver en el Aula</Button>}
        </>
      ) : (
        <>
          <Button variant="secondary" onClick={onClose} disabled={publicando}>Cancelar</Button>
          <Button icon={Rocket} loading={publicando} disabled={chequeo.cargando || !c.canPublish || faltaResumen} onClick={publicar}>
            {primera ? 'Publicar por primera vez' : `Publicar cambios${c.nextVersion ? ` (versión ${c.nextVersion})` : ''}`}
          </Button>
        </>
      )}
    >
      {chequeo.cargando && <LoadingBlock rows={3} label="Guardando y revisando el curso" />}
      {chequeo.error && <ErrorState error={chequeo.error} onRetry={cargar} />}
      {publicada && (
        <Alert tone="success" title="Ya está en vivo">
          Quienes entren al curso ven esta versión según las reglas de actualización. La versión anterior queda en el historial del curso.
        </Alert>
      )}
      {!chequeo.cargando && !chequeo.error && !publicada && (
        <div className="flex flex-col gap-4">
          {error && <Alert tone="danger" title="No se pudo publicar">{error.message}</Alert>}
          {c.unchanged && <Alert tone="success" title="El Aula ya muestra lo último">No hay cambios desde la última versión publicada.</Alert>}
          {c.diff && !c.unchanged && (
            <p className="text-sm leading-relaxed">
              {primera
                ? <>Es la <strong>primera publicación</strong> del curso.</>
                : <>Cambios desde la versión publicada: {[
                  c.diff.lessonsAdded && `${c.diff.lessonsAdded} ${c.diff.lessonsAdded === 1 ? 'clase nueva' : 'clases nuevas'}`,
                  c.diff.lessonsChanged && `${c.diff.lessonsChanged} ${c.diff.lessonsChanged === 1 ? 'clase con cambios' : 'clases con cambios'}`,
                  c.diff.lessonsRemoved && `${c.diff.lessonsRemoved} ${c.diff.lessonsRemoved === 1 ? 'clase retirada' : 'clases retiradas'}`,
                ].filter(Boolean).join(', ') || 'ajustes de unidades o reglas'}.</>}
            </p>
          )}
          {c.errors?.length > 0 && (
            <div>
              <p className="mb-1.5 text-sm font-bold text-[var(--aula-danger)]">Esto impide publicar</p>
              <ListaDeChequeo items={c.errors} tono="danger" />
            </div>
          )}
          {c.warnings?.length > 0 && (
            <div>
              <p className="mb-1.5 text-sm font-bold text-[var(--aula-warning)]">Conviene revisar</p>
              <ListaDeChequeo items={c.warnings} tono="warning" />
            </div>
          )}
          {!c.errors?.length && !c.unchanged && (
            <p className="inline-flex items-center gap-1.5 text-sm text-[var(--aula-success)]"><CheckCircle2 className="h-4 w-4" aria-hidden="true" />El curso cumple lo necesario para publicarse.</p>
          )}
          {!primera && !c.unchanged && (
            <TextArea label="Qué cambió en esta versión" required rows={3} maxLength={500} value={resumen} onChange={(e) => setResumen(e.target.value)}
              hint="Lo lee el equipo en el historial de versiones. Mínimo 5 caracteres." data-autofocus />
          )}
          {!primera && c.impact?.inProgress > 0 && (
            <Checkbox checked={obligatoria} onChange={(e) => setObligatoria(e.target.checked)} label="Actualización obligatoria"
              description="Quienes van a mitad del curso pasan a esta versión al volver a entrar." />
          )}
        </div>
      )}
    </Modal>
  );
}

// ── Atajos ──────────────────────────────────────────────────

export function DialogoAtajos({ onClose }) {
  const grupos = [...new Set(ATAJOS.map((a) => a.grupo))];
  const mac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || '');
  return (
    <Modal open size="lg" onClose={onClose} title="Atajos de teclado"
      description={mac ? 'En Mac, Ctrl es la tecla Cmd (⌘) y Alt es Opción (⌥).' : 'Los mismos de Word.'}
      footer={<Button onClick={onClose}>Entendido</Button>}>
      <div className="grid gap-6 sm:grid-cols-2">
        {grupos.map((g) => (
          <section key={g}>
            <h3 className="mb-2 text-xs font-extrabold uppercase tracking-wide text-[var(--aula-muted)]">{g}</h3>
            <dl className="flex flex-col gap-1.5">
              {ATAJOS.filter((a) => a.grupo === g).map((a) => (
                <div key={a.teclas + a.accion} className="flex items-baseline justify-between gap-3 text-sm">
                  <dt>{a.accion}</dt>
                  <dd><kbd className="ed-kbd whitespace-nowrap">{a.teclas}</kbd></dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </Modal>
  );
}

