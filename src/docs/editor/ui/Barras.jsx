/**
 * Barra superior (volver, clase, guardado, presencia, estado, publicar),
 * barra de estado de abajo (palabras, lectura, problemas, zoom) y la
 * barra de Buscar y reemplazar.
 */
import { useEffect, useRef, useState } from 'react';
import { useEditorState } from '@tiptap/react';
import {
  AlertTriangle, ArrowLeft, Check, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, CloudOff, Eye, FileUp, History,
  Keyboard, Loader2, Rocket, RotateCcw, Send, ThumbsUp, Undo, X, ExternalLink, Save,
} from 'lucide-react';
import { Button } from '../../../aula/ui/Button';
import { ActionMenu } from '../../../aula/ui/Menu';
import { claveMarcas } from '../extensiones/marcas';
import { Avatar, EstadoDeClase } from '../../piezas';
import { contarPalabras } from '../conversion';
import { PALABRAS_POR_MINUTO } from '../calidad';

// ── Indicador de guardado ───────────────────────────────────

export function IndicadorDeGuardado({ estado, sincronizado, problemas, onReintentar, onVerProblemas }) {
  const [ahora, setAhora] = useState(Date.now());
  useEffect(() => {
    if (estado.fase !== 'sin_conexion') return undefined;
    const t = setInterval(() => setAhora(Date.now()), 1000);
    return () => clearInterval(t);
  }, [estado.fase]);

  let icono = Check;
  let texto = 'Guardado';
  let clase = 'is-ok';
  let detalle = estado.ultimoGuardado ? `Guardado a las ${new Date(estado.ultimoGuardado).toLocaleTimeString('es-CO', { hour: 'numeric', minute: '2-digit' })}` : 'Todo está guardado';
  let accion = null;
  if (estado.fase === 'guardando') { icono = Loader2; texto = 'Guardando…'; clase = 'is-guardando'; detalle = 'Guardando tus cambios'; }
  else if (estado.fase === 'pendiente') { icono = Save; texto = 'Sin guardar'; clase = 'is-pendiente'; detalle = 'Se guarda solo en unos segundos (Ctrl+S para guardar ya)'; }
  else if (estado.fase === 'sin_conexion') {
    const s = estado.proximoIntento ? Math.max(0, Math.ceil((estado.proximoIntento - ahora) / 1000)) : null;
    icono = CloudOff; texto = 'Sin conexión'; clase = 'is-error';
    detalle = `Tus cambios están en esta pestaña. Reintentamos${s !== null ? ` en ${s} s` : ' en un momento'}. No la cierres.`;
    accion = { label: 'Reintentar ahora', onClick: onReintentar };
  } else if (estado.fase === 'error') {
    icono = AlertTriangle; texto = 'No se guardó'; clase = 'is-error'; detalle = estado.error?.message || 'No se pudo guardar.';
    accion = { label: 'Reintentar', onClick: onReintentar };
  } else if (estado.fase === 'conflicto') {
    icono = AlertTriangle; texto = 'Conflicto'; clase = 'is-error'; detalle = 'Otra persona guardó esta clase.';
  } else if (sincronizado === false) {
    icono = AlertTriangle; texto = 'Pendiente para la plataforma'; clase = 'is-aviso';
    detalle = `Guardado en Docs. ${problemas ? `${problemas} ${problemas === 1 ? 'bloque necesita' : 'bloques necesitan'} corrección` : 'Falta corregir algo'} para pasar al Aula.`;
    accion = { label: 'Ver qué falta', onClick: onVerProblemas };
  }
  const Icono = icono;
  return (
    <div className={`ed-guardado ${clase}`} role="status" aria-live="polite" title={detalle}>
      <Icono className={`h-4 w-4 shrink-0 ${estado.fase === 'guardando' ? 'animate-spin' : ''}`} aria-hidden="true" />
      <span className="truncate">{texto}</span>
      <span className="sr-only">. {detalle}</span>
      {accion && (
        <button type="button" className="ed-guardado-accion" onClick={accion.onClick}>{accion.label}</button>
      )}
    </div>
  );
}

// ── Barra superior ──────────────────────────────────────────

export function BarraSuperior({
  clase, titulo, estadoGuardado, sincronizado, problemas, presentes, navegacion, permisos, soloLectura,
  onVolver, onIrA, onReintentar, onVerProblemas, onEnviar, onAprobar, onDevolver, onPublicar, onBorrador, enviando,
  onAbrir, vistaPrevia, enClasico, compacto = false,
}) {
  const estado = clase.estado || 'pendiente';
  const puedeEnviar = permisos.enviar && ['pendiente', 'borrador', 'cambios'].includes(estado) && !soloLectura;
  const puedeRevisar = permisos.aprobar && estado === 'en_revision';
  const otros = presentes;
  const menu = [
    ...(compacto && permisos.publicar ? [{ label: 'Publicar cambios', icon: Rocket, onSelect: onPublicar }, 'separator'] : []),
    ...(soloLectura ? [] : [
      { label: 'Importar Word', icon: FileUp, onSelect: () => onAbrir('word') },
      { label: 'Guardar versión con nombre', icon: Save, onSelect: () => onAbrir('version') },
    ]),
    ...(compacto ? [] : [
      { label: 'Historial de versiones', icon: History, onSelect: () => onAbrir('historial') },
      { label: 'Atajos de teclado', icon: Keyboard, onSelect: () => onAbrir('atajos') },
    ]),
    ...(vistaPrevia ? ['separator', { label: 'Vista previa como participante', icon: Eye, onSelect: () => window.open(vistaPrevia, '_blank', 'noopener') }] : []),
    ...(enClasico ? [{ label: 'Abrir en el editor clásico', icon: ExternalLink, onSelect: () => window.open(enClasico, '_blank', 'noopener') }] : []),
    ...(permisos.publicar && estado !== 'borrador' && estado !== 'pendiente' ? ['separator', { label: 'Volver a borrador', icon: Undo, onSelect: onBorrador }] : []),
  ];
  return (
    <header className="ed-barra-superior">
      <button type="button" className="ed-volver" onClick={onVolver} aria-label={`Volver al curso ${clase.courseTitle || ''}`} title="Volver al curso">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      </button>
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs font-semibold text-[var(--aula-muted)]">
          {clase.courseTitle || 'Curso'}{clase.moduleTitle ? ` · ${clase.moduleTitle}` : ''}
        </p>
        <div className="flex min-w-0 items-center gap-2">
          <h1 className="truncate text-[15px] font-extrabold leading-tight">{titulo || 'Clase sin título'}</h1>
          <EstadoDeClase estado={estado} className="shrink-0" />
        </div>
      </div>

      {!soloLectura && (
        <IndicadorDeGuardado estado={estadoGuardado} sincronizado={sincronizado} problemas={problemas} onReintentar={onReintentar} onVerProblemas={onVerProblemas} />
      )}

      {otros.length > 0 && !compacto && (
        <div className="ed-presentes" title={`${otros.map((p) => p.nombre).join(', ')} ${otros.length === 1 ? 'tiene' : 'tienen'} esta clase abierta`}>
          <span className="flex -space-x-1.5">{otros.slice(0, 3).map((p) => <Avatar key={p.id} persona={p} size="sm" />)}</span>
          <span className="sr-only">{otros.map((p) => p.nombre).join(', ')} también {otros.length === 1 ? 'tiene' : 'tienen'} esta clase abierta.</span>
        </div>
      )}

      {!compacto && (
      <nav aria-label="Otras clases del curso" className="ed-navegacion">
        <button type="button" className="ed-boton-icono" disabled={!navegacion?.anterior} onClick={() => onIrA(navegacion.anterior)}
          aria-label={navegacion?.anterior ? `Clase anterior: ${navegacion.anterior.title}` : 'No hay clase anterior'} title={navegacion?.anterior?.title || 'No hay clase anterior'}>
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <button type="button" className="ed-boton-icono" disabled={!navegacion?.siguiente} onClick={() => onIrA(navegacion.siguiente)}
          aria-label={navegacion?.siguiente ? `Clase siguiente: ${navegacion.siguiente.title}` : 'No hay clase siguiente'} title={navegacion?.siguiente?.title || 'No hay clase siguiente'}>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </nav>
      )}

      {puedeEnviar && !compacto && (
        <Button size="sm" icon={Send} loading={enviando === 'en_revision'} onClick={onEnviar}>Enviar a revisión</Button>
      )}
      {puedeRevisar && !compacto && (
        <>
          <Button size="sm" variant="secondary" icon={RotateCcw} onClick={onDevolver}>Devolver</Button>
          <Button size="sm" icon={ThumbsUp} loading={enviando === 'aprobada'} onClick={onAprobar}>Aprobar</Button>
        </>
      )}
      {permisos.publicar && !compacto && (
        <Button size="sm" variant={puedeRevisar || puedeEnviar ? 'secondary' : 'primary'} icon={Rocket} onClick={onPublicar}>Publicar cambios</Button>
      )}
      <ActionMenu items={menu} label="Más opciones de la clase" size="sm" />
    </header>
  );
}

// ── Barra de estado ─────────────────────────────────────────

export function BarraDeEstado({ editor, zoom, setZoom, problemas, onVerProblemas, comentariosAbiertos, onVerComentarios }) {
  const s = useEditorState({
    editor,
    selector: ({ editor: e }) => {
      const { from, to, empty } = e.state.selection;
      const total = contarPalabras(e.state.doc.textBetween(0, e.state.doc.content.size, ' ', ' '));
      const sel = empty ? 0 : contarPalabras(e.state.doc.textBetween(from, to, ' ', ' '));
      return { total, sel };
    },
  }) || { total: 0, sel: 0 };
  const minutos = Math.max(s.total ? 1 : 0, Math.ceil(s.total / PALABRAS_POR_MINUTO));
  return (
    <footer className="ed-barra-estado" aria-label="Barra de estado">
      <span aria-live="polite">{s.sel ? `${s.sel.toLocaleString('es-CO')} de ` : ''}{s.total.toLocaleString('es-CO')} palabras</span>
      <span>{minutos} min de lectura</span>
      {problemas > 0 && (
        <button type="button" className="ed-estado-boton is-error" onClick={onVerProblemas}>
          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />{problemas} {problemas === 1 ? 'problema' : 'problemas'} para la plataforma
        </button>
      )}
      {comentariosAbiertos > 0 && (
        <button type="button" className="ed-estado-boton" onClick={onVerComentarios}>{comentariosAbiertos} {comentariosAbiertos === 1 ? 'comentario abierto' : 'comentarios abiertos'}</button>
      )}
      <span className="hidden md:inline">Español (Colombia)</span>
      <span className="flex-1" />
      <label className="flex items-center gap-2">
        <span className="sr-only">Zoom</span>
        <button type="button" className="ed-estado-boton" aria-label="Alejar" onClick={() => setZoom(Math.max(70, zoom - 10))}>−</button>
        <input type="range" min={70} max={160} step={10} value={zoom} onChange={(e) => setZoom(Number(e.target.value))} className="ed-zoom" aria-label="Zoom de la hoja" aria-valuetext={`${zoom} %`} />
        <button type="button" className="ed-estado-boton" aria-label="Acercar" onClick={() => setZoom(Math.min(160, zoom + 10))}>+</button>
        <span className="w-10 text-right tabular-nums">{zoom} %</span>
      </label>
    </footer>
  );
}

// ── Buscar y reemplazar ─────────────────────────────────────

export function Buscador({ editor, modo, onCerrar }) {
  const [termino, setTermino] = useState(() => {
    const { from, to, empty } = editor.state.selection;
    return empty ? '' : editor.state.doc.textBetween(from, to, ' ').slice(0, 100);
  });
  const [reemplazo, setReemplazo] = useState('');
  const [mayusculas, setMayusculas] = useState(false);
  const [conReemplazo, setConReemplazo] = useState(modo === 'reemplazar');
  const entrada = useRef(null);
  const b = useEditorState({ editor, selector: ({ editor: e }) => claveMarcas.getState(e.state)?.busqueda }) || { coincidencias: [], actual: -1 };

  useEffect(() => { setConReemplazo(modo === 'reemplazar'); entrada.current?.focus(); entrada.current?.select(); }, [modo]);
  useEffect(() => { editor.commands.buscarTexto(termino, { mayusculas }); }, [editor, termino, mayusculas]);
  useEffect(() => () => { if (!editor.isDestroyed) editor.commands.buscarTexto(''); }, [editor]);

  const total = b.coincidencias?.length || 0;
  const cerrar = () => { onCerrar(); editor.commands.focus(); };
  return (
    <div className="ed-buscador" role="search" aria-label="Buscar en la clase">
      <div className="flex items-center gap-1.5">
        <input
          ref={entrada}
          type="search"
          value={termino}
          onChange={(e) => setTermino(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') { e.preventDefault(); editor.commands.irACoincidencia(e.shiftKey ? -1 : 1); }
            if (e.key === 'Escape') cerrar();
          }}
          placeholder="Buscar en la clase"
          aria-label="Buscar"
          className="ed-buscador-entrada"
        />
        <span className="w-16 text-center text-xs tabular-nums text-[var(--aula-muted)]" aria-live="polite">
          {termino ? (total ? `${b.actual + 1} de ${total}` : 'Sin resultados') : ''}
        </span>
        <button type="button" className="ed-boton-icono" aria-label="Anterior (Mayús+Enter)" title="Anterior" disabled={!total} onClick={() => editor.commands.irACoincidencia(-1)}><ChevronUp className="h-4 w-4" aria-hidden="true" /></button>
        <button type="button" className="ed-boton-icono" aria-label="Siguiente (Enter)" title="Siguiente" disabled={!total} onClick={() => editor.commands.irACoincidencia(1)}><ChevronDown className="h-4 w-4" aria-hidden="true" /></button>
        <label className="ml-1 flex items-center gap-1 text-xs font-semibold text-[var(--aula-muted)]">
          <input type="checkbox" checked={mayusculas} onChange={(e) => setMayusculas(e.target.checked)} /> Mayúsculas
        </label>
        <button type="button" className="ed-boton-sec !h-7 !px-2 !text-xs" aria-expanded={conReemplazo} onClick={() => setConReemplazo((v) => !v)}>Reemplazar</button>
        <button type="button" className="ed-boton-icono" aria-label="Cerrar la búsqueda (Esc)" onClick={cerrar}><X className="h-4 w-4" aria-hidden="true" /></button>
      </div>
      {conReemplazo && (
        <div className="mt-1.5 flex items-center gap-1.5">
          <input type="text" value={reemplazo} onChange={(e) => setReemplazo(e.target.value)} placeholder="Reemplazar por" aria-label="Reemplazar por" className="ed-buscador-entrada"
            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); editor.commands.reemplazarCoincidencia(reemplazo); } if (e.key === 'Escape') cerrar(); }} />
          <button type="button" className="ed-boton-sec !h-7 !px-2 !text-xs" disabled={!total} onClick={() => editor.commands.reemplazarCoincidencia(reemplazo)}>Reemplazar</button>
          <button type="button" className="ed-boton-sec !h-7 !px-2 !text-xs" disabled={!total} onClick={() => editor.commands.reemplazarTodo(reemplazo)}>Reemplazar todo</button>
        </div>
      )}
    </div>
  );
}
