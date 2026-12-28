/**
 * El editor de una clase ya cargada: la hoja, la cinta, los menús, los
 * paneles, el guardado automático, la presencia y los cambios de estado.
 *
 * Lo monta EditorDeClase (que carga la clase y decide con qué documento
 * se abre). Se vuelve a montar al cambiar de clase.
 */
import {
  useCallback, useEffect, useMemo, useRef, useState,
} from 'react';
import { useNavigate } from 'react-router-dom';
import { EditorContent, useEditor } from '@tiptap/react';
import { Minimize2, Users } from 'lucide-react';
import { BLOCK_META } from '../../aula/blocks/meta';
import { ConfirmDialog } from '../../aula/ui/Dialog';
import { Alert } from '../../aula/ui/States';
import { useToast } from '../../aula/ui/Toast';
import {
  actualizarClase, cambiarEstado, dejarClase, guardarContenido, latido,
} from '../api';
import { ruta } from '../base';
import { urlDelSitio } from '../lib/estructura';
import { useDocsSession } from '../session';
import { bloquesADocumento, documentoABloques } from './conversion';
import { ContextoDelEditor } from './estado/contexto';
import { Guardador } from './estado/guardador';
import { subidasEnCurso } from './estado/subidas';
import { extensionesDelEditor } from './extensiones';
import { anclaDeSeleccion } from './extensiones/marcas';
import { crearAlmacenDeBarra } from './extensiones/menuBarra';
import { VISTAS } from './vistas';
import Cinta from './ui/Cinta';
import AsaDeBloque from './ui/AsaDeBloque';
import { BarraDeEstado, BarraSuperior, Buscador } from './ui/Barras';
import { MenuDeBarra, MenuFlotante } from './ui/Menus';
import DialogoDeBloque from './dialogos/DialogoDeBloque';
import {
  DialogoAtajos, DialogoConflicto, DialogoDevolver, DialogoPlantillas, DialogoPublicar, DialogoVersion, DialogoVinculo, DialogoWord,
} from './dialogos/Dialogos';
import {
  PanelCalidad, PanelComentarios, PanelEsquema, PanelHistorial, PanelProblemas, PanelVista,
} from './paneles/Paneles';
import { registrarFuenteDeLaHoja } from './fuente';

const AJUSTES = 'edvanta-docs-editor-ajustes';
const AJUSTES_INICIALES = { ancho: 'normal', zoom: 100, enfoque: false, marcas: false, ortografia: true, vivoAncho: false };
const EDITABLES = new Set(['imagen', 'galeria', 'video', 'audio', 'pdf', 'presentacion', 'archivos', 'infografia', 'enlace', 'html', 'embed']);

function leerAjustes() {
  try {
    const guardados = JSON.parse(localStorage.getItem(AJUSTES) || '{}');
    return { ...AJUSTES_INICIALES, ...guardados, enfoque: false };
  } catch { return AJUSTES_INICIALES; }
}

/** El documento sin lo que solo vive en esta pestaña (subidas en curso). */
function sinSubidas(json) {
  if (!json || typeof json !== 'object') return json;
  const copia = { ...json };
  if (copia.attrs && 'subida' in copia.attrs) copia.attrs = { ...copia.attrs, subida: null };
  if (Array.isArray(copia.content)) copia.content = copia.content.map(sinSubidas);
  return copia;
}

function documentoVacio(doc) {
  return doc.childCount === 0 || (doc.childCount === 1 && doc.firstChild.type.name === 'paragraph' && doc.firstChild.content.size === 0);
}

/** Textarea que crece con su contenido (título y subtítulo en la hoja). */
function CampoDeHoja({ value, onChange, className, placeholder, etiqueta, maxLength, soloLectura, onEnter }) {
  const ref = useRef(null);
  const ajustar = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  }, []);
  useEffect(() => { ajustar(); }, [value, ajustar]);
  // También cuando cambia el ancho (zoom, panel lateral, celular) o carga la letra.
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let ancho = el.clientWidth;
    const ro = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(() => { if (el.clientWidth !== ancho) { ancho = el.clientWidth; ajustar(); } })
      : null;
    ro?.observe(el);
    document.fonts?.ready?.then(ajustar).catch(() => {});
    return () => ro?.disconnect();
  }, [ajustar]);
  return (
    <textarea
      ref={ref}
      rows={1}
      className={className}
      value={value}
      placeholder={placeholder}
      aria-label={etiqueta}
      maxLength={maxLength}
      readOnly={soloLectura}
      spellCheck
      lang="es-CO"
      onChange={(e) => onChange(e.target.value.replace(/\n/g, ' '))}
      onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); onEnter?.(); } }}
    />
  );
}

export default function Editor({
  datos, documentoInicial, soloLectura = false, avisoMovil = false, courseId, lessonId, recargar,
}) {
  const sesion = useDocsSession();
  const toast = useToast();
  const navigate = useNavigate();

  const [clase, setClase] = useState(datos.clase || {});
  const [titulo, setTitulo] = useState(datos.clase?.title || '');
  const [subtitulo, setSubtitulo] = useState(datos.clase?.subtitle || '');
  const [archivos, setArchivos] = useState(datos.archivos || {});
  const permisos = datos.permisos || {};
  const [estadoGuardado, setEstadoGuardado] = useState({ fase: 'guardado', error: null, ultimoGuardado: null });
  const [sincronizado, setSincronizado] = useState(datos.documentoSincronizado !== false);
  const [problemas, setProblemas] = useState([]);
  const [presentes, setPresentes] = useState(datos.presentes || []);
  const [paneles, setPaneles] = useState({ esquema: false, derecho: null });
  const [dialogo, setDialogo] = useState(null);
  const [edicion, setEdicion] = useState(null);
  const [ajustes, setAjustesState] = useState(leerAjustes);
  const [buscador, setBuscador] = useState(null);
  const [comentarioNuevo, setComentarioNuevo] = useState(null);
  const [comentarioActivo, setComentarioActivo] = useState(null);
  const [comentariosAbiertos, setComentariosAbiertos] = useState(0);
  const [cambiandoEstado, setCambiandoEstado] = useState(null);
  const [salida, setSalida] = useState(null);
  const hojaRef = useRef(null);

  const revisionRef = useRef(datos.clase?.revision ?? 0);
  const tituloRef = useRef(titulo);
  const subtituloRef = useRef(subtitulo);
  const sincronizadoRef = useRef(sincronizado);
  tituloRef.current = titulo;
  subtituloRef.current = subtitulo;
  sincronizadoRef.current = sincronizado;

  const ctxRef = useRef(null);
  const accionesRef = useRef({});
  const alTocarComentario = useRef(null);
  const guardadorRef = useRef(null);
  const almacenBarra = useMemo(() => crearAlmacenDeBarra(), []);

  useEffect(() => { registrarFuenteDeLaHoja(); }, []);

  const setAjustes = useCallback((cambios) => {
    setAjustesState((a) => {
      const nuevo = { ...a, ...cambios };
      try { localStorage.setItem(AJUSTES, JSON.stringify({ ...nuevo, enfoque: false })); } catch { /* sin almacenamiento */ }
      return nuevo;
    });
  }, []);

  const extensiones = useMemo(() => extensionesDelEditor({
    vistas: VISTAS, acciones: accionesRef, almacenBarra, contexto: ctxRef, alTocarComentario,
  }), [almacenBarra]);

  const editor = useEditor({
    extensions: extensiones,
    content: documentoInicial,
    editable: !soloLectura,
    immediatelyRender: true,
    shouldRerenderOnTransaction: false,
    editorProps: {
      attributes: {
        class: 'ed-prosa',
        lang: 'es-CO',
        'aria-label': 'Contenido de la clase',
        'aria-describedby': 'ed-ayuda-hoja',
      },
    },
    onCreate: ({ editor: e }) => {
      // Da una clave a cada bloque al abrir; no es un cambio de la clase.
      e.view.dispatch(e.state.tr.setMeta('edvantaClaves', true).setMeta('addToHistory', false).setMeta('edvantaSinCambios', true));
    },
    onUpdate: ({ transaction }) => {
      if (soloLectura || transaction.getMeta('edvantaSinCambios')) return;
      guardadorRef.current?.marcar();
    },
  }, []);

  // Una clase vacía (recién creada) abre con el cursor en la hoja, lista para
  // escribir. Mover el cursor no es un cambio: no dispara guardado.
  useEffect(() => {
    if (!editor || soloLectura || !editor.isEmpty) return undefined;
    const t = setTimeout(() => { if (!editor.isDestroyed) editor.commands.focus('start'); }, 0);
    return () => clearTimeout(t);
  }, [editor, soloLectura]);

  // ── Guardado automático ──────────────────────────────────
  const editorRef = useRef(null);
  editorRef.current = editor;
  const ed = () => editorRef.current;
  if (!guardadorRef.current && editor) {
    guardadorRef.current = new Guardador({
      armar: (extra) => {
        const doc = ed().state.doc;
        const { bloques, claves } = documentoABloques(doc);
        const t = tituloRef.current.trim();
        return {
          claves,
          tipos: bloques.map((b) => b.type),
          cuerpo: {
            revision: revisionRef.current,
            documento: sinSubidas(doc.toJSON()),
            bloques,
            ...(t ? { title: t } : {}),
            subtitle: subtituloRef.current.trim(),
            guardarVersion: Boolean(extra.guardarVersion),
            etiqueta: extra.etiqueta || null,
            forzar: Boolean(extra.forzar),
            ...(extra.restaurado ? { restaurado: extra.restaurado } : {}),
          },
        };
      },
      enviar: (p) => guardarContenido(lessonId, p.cuerpo),
      alCambiar: (e) => setEstadoGuardado({ ...e }),
      alGuardar: (resp, p) => {
        if (!resp) return;
        revisionRef.current = resp.revision ?? revisionRef.current;
        setClase((c) => ({
          ...c,
          revision: resp.revision ?? c.revision,
          estado: resp.estado ?? c.estado,
          palabras: resp.palabras ?? c.palabras,
          actualizadoEn: resp.actualizadoEn ?? c.actualizadoEn,
          title: p.cuerpo.title ?? c.title,
          subtitle: p.cuerpo.subtitle,
        }));
        const ok = resp.sincronizado !== false;
        setSincronizado(ok);
        const lista = (resp.problemas || []).map((pr) => {
          if (pr.indice === null || pr.indice === undefined) {
            return { ...pr, clave: null, etiqueta: pr.field === 'subtitle' ? 'Subtítulo de la clase' : 'Título de la clase', editable: false };
          }
          const tipo = p.tipos[pr.indice];
          return {
            ...pr,
            clave: p.claves[pr.indice] || null,
            etiqueta: BLOCK_META[tipo]?.label || 'Bloque',
            editable: EDITABLES.has(tipo),
          };
        });
        setProblemas(lista);
        if (!ed().isDestroyed) ed().commands.marcarProblemas(lista.map((x) => x.clave).filter(Boolean));
        // Los bloques nuevos reciben su id definitivo: el próximo guardado actualiza el mismo bloque.
        if (ok && Array.isArray(resp.bloques) && !ed().isDestroyed) {
          const tr = ed().state.tr;
          let cambio = false;
          resp.bloques.forEach((b, i) => {
            const clave = p.claves[i];
            if (!clave || !b?.id) return;
            ed().state.doc.forEach((node, pos) => {
              if (node.attrs?.clave === clave && node.attrs.blockId !== b.id) {
                tr.setNodeAttribute(pos, 'blockId', b.id);
                cambio = true;
              }
            });
          });
          if (cambio) ed().view.dispatch(tr.setMeta('addToHistory', false).setMeta('edvantaSinCambios', true));
        }
      },
    });
  }
  const guardador = guardadorRef.current;
  useEffect(() => {
    const g = guardadorRef.current;
    g?.reanudar();
    return () => g?.detener();
  }, []);

  // El título y el subtítulo también se guardan solos.
  const ultimosTitulos = useRef({ titulo, subtitulo });
  useEffect(() => {
    const antes = ultimosTitulos.current;
    if (antes.titulo === titulo && antes.subtitulo === subtitulo) return;
    ultimosTitulos.current = { titulo, subtitulo };
    if (!soloLectura) guardador?.marcar();
  }, [titulo, subtitulo]); // eslint-disable-line react-hooks/exhaustive-deps

  // Conflicto: se pide decidir.
  useEffect(() => {
    if (estadoGuardado.fase === 'conflicto') setDialogo({ tipo: 'conflicto', error: estadoGuardado.error });
  }, [estadoGuardado.fase]); // eslint-disable-line react-hooks/exhaustive-deps

  // Aviso al cerrar con cambios sin guardar o archivos subiendo.
  useEffect(() => {
    const antes = (e) => {
      if (guardadorRef.current?.pendiente || subidasEnCurso() > 0) {
        guardadorRef.current?.ahora();
        e.preventDefault();
        e.returnValue = '';
      }
    };
    const oculta = () => { if (document.visibilityState === 'hidden') guardadorRef.current?.ahora(); };
    window.addEventListener('beforeunload', antes);
    document.addEventListener('visibilitychange', oculta);
    return () => {
      window.removeEventListener('beforeunload', antes);
      document.removeEventListener('visibilitychange', oculta);
    };
  }, []);

  // Atajos que funcionan aunque el foco no esté en la hoja (título, cinta, paneles).
  useEffect(() => {
    const alPulsar = (e) => {
      if (e.defaultPrevented || !(e.ctrlKey || e.metaKey) || e.altKey) return;
      const tecla = e.key.toLowerCase();
      const a = accionesRef.current;
      if (tecla === 's') { e.preventDefault(); if (!soloLectura) a.guardar?.(); return; }
      if (tecla === '/') { e.preventDefault(); a.atajos?.(); return; }
      if (tecla === 'f' && !e.shiftKey) { e.preventDefault(); a.buscar?.(); return; }
      if (tecla === 'h' && !e.shiftKey && !soloLectura) { e.preventDefault(); a.reemplazar?.(); }
    };
    window.addEventListener('keydown', alPulsar);
    return () => window.removeEventListener('keydown', alPulsar);
  }, [soloLectura]);

  // Presencia: cada 20 s se avisa que la clase está abierta.
  useEffect(() => {
    let vivo = true;
    const avisar = () => latido(lessonId, { editando: !soloLectura })
      .then((r) => { if (vivo && r?.presentes) setPresentes(r.presentes); })
      .catch(() => {});
    avisar();
    const t = setInterval(avisar, 20000);
    return () => {
      vivo = false;
      clearInterval(t);
      dejarClase(lessonId).catch(() => {});
    };
  }, [lessonId, soloLectura]);

  // ── Contexto para vistas, menús y extensiones ────────────
  const agregarArchivos = useCallback((mapa) => setArchivos((a) => ({ ...a, ...mapa })), []);
  const problemasPorClave = useMemo(() => {
    const m = new Map();
    problemas.forEach((p) => { if (p.clave) m.set(p.clave, [...(m.get(p.clave) || []), p]); });
    return m;
  }, [problemas]);
  const abrirPanel = useCallback((cual) => setPaneles((p) => ({ ...p, derecho: p.derecho === cual ? null : cual })), []);

  const ctx = useMemo(() => ({
    archivos,
    agregarArchivos,
    permisos,
    soloLectura,
    courseId,
    lessonId,
    toast,
    problemasDe: (clave) => problemasPorClave.get(clave) || [],
    abrirEdicion: (clave) => { if (clave && !soloLectura) setEdicion(clave); },
    abrirDialogo: (tipo, props = {}) => setDialogo({ tipo, ...props }),
    abrirPanel,
  }), [archivos, agregarArchivos, permisos, soloLectura, courseId, lessonId, toast, problemasPorClave, abrirPanel]);
  ctxRef.current = ctx;

  // ── Acciones (atajos, cinta, menús) ──────────────────────
  const guardarAhora = useCallback(async (extra) => {
    const ok = await guardador.ahora(extra);
    return ok;
  }, [guardador]);

  const pantallaCompleta = () => {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else document.documentElement.requestFullscreen?.().catch(() => toast.info('Tu navegador no permitió la pantalla completa.'));
  };

  accionesRef.current = {
    guardar: async () => { const ok = await guardarAhora(); if (ok) toast.success('Guardado.'); },
    vinculo: () => !soloLectura && setDialogo({ tipo: 'vinculo' }),
    comentar: () => {
      const a = anclaDeSeleccion(editor.state);
      if (!a) { toast.info('Selecciona el fragmento que quieres comentar.'); return; }
      setComentarioNuevo(a);
      setPaneles((p) => ({ ...p, derecho: 'comentarios' }));
    },
    buscar: () => setBuscador('buscar'),
    reemplazar: () => !soloLectura && setBuscador('reemplazar'),
    atajos: () => setDialogo({ tipo: 'atajos' }),
    abrir: (tipo) => (tipo === 'historial' ? setPaneles((p) => ({ ...p, derecho: 'historial' })) : setDialogo({ tipo })),
    pantallaCompleta,
    duracion: soloLectura ? null : async (min) => {
      if (!Number.isFinite(min) || min < 1) { toast.error('Escribe una duración en minutos.'); return; }
      try {
        await actualizarClase(lessonId, { durationMinutes: min });
        setClase((c) => ({ ...c, durationMinutes: min }));
        toast.success('Duración guardada.');
      } catch (err) { toast.error(err?.message || 'No se pudo guardar la duración.'); }
    },
  };
  alTocarComentario.current = (id) => {
    setComentarioActivo(id);
    setPaneles((p) => ({ ...p, derecho: 'comentarios' }));
  };

  // ── Traer contenido (Word, plantilla, versión) ───────────
  const ponerContenido = useCallback(async (bloquesOJson, modo, { versionAntes = true } = {}) => {
    const json = Array.isArray(bloquesOJson) ? bloquesADocumento(bloquesOJson) : bloquesOJson;
    if (modo === 'reemplazar') {
      if (versionAntes) await guardador.ahora({ guardarVersion: true });
      editor.chain().focus().setContent(json, { emitUpdate: true }).run();
      editor.view.dispatch(editor.state.tr.setMeta('edvantaClaves', true).setMeta('addToHistory', false));
    } else {
      const doc = editor.state.doc;
      const ultimo = doc.lastChild;
      const vacio = ultimo?.type.name === 'paragraph' && ultimo.content.size === 0;
      const desde = vacio ? doc.content.size - ultimo.nodeSize : doc.content.size;
      editor.chain().focus().insertContentAt({ from: desde, to: doc.content.size }, json.content || []).run();
    }
    guardador.marcar();
  }, [editor, guardador]);

  const importarWord = useCallback(async (r, { modo, usarTitulo }) => {
    agregarArchivos(Object.fromEntries((r.archivos || []).map((a) => [a.id, a])));
    if (usarTitulo && r.titulo) setTitulo(r.titulo.slice(0, 160));
    if (usarTitulo && r.subtitulo && !subtituloRef.current.trim()) setSubtitulo(r.subtitulo.slice(0, 300));
    await ponerContenido(r.bloques, modo);
    toast.success(modo === 'reemplazar' ? 'Documento importado. Lo anterior quedó en el historial.' : 'Documento agregado al final de la clase.');
  }, [agregarArchivos, ponerContenido, toast]);

  const restaurar = useCallback(async (version) => {
    let json = null;
    if (version?.documento) {
      try { json = editor.schema.nodeFromJSON(version.documento).toJSON(); } catch { json = null; }
    }
    await ponerContenido(json || bloquesADocumento(version?.bloques || []), 'reemplazar', { versionAntes: false });
    // El servidor anota antes la versión actual («antes de restaurar») y después la restaurada.
    await guardador.ahora({ restaurado: version.id });
    toast.success('Versión restaurada. Lo que tenías quedó en el historial.');
  }, [editor, guardador, ponerContenido, toast]);

  // ── Navegación ───────────────────────────────────────────
  const irA = useCallback(async (destino) => {
    const ok = await guardador.ahora();
    if (!ok || subidasEnCurso() > 0) { setSalida(destino); return; }
    navigate(destino);
  }, [guardador, navigate]);
  const volver = () => irA(ruta(`/cursos/${courseId}`));
  const irAClase = (c) => c && irA(ruta(`/cursos/${courseId}/clases/${c.id}`));

  // ── Estados de la clase ──────────────────────────────────
  const cambiar = async (estado, nota) => {
    setCambiandoEstado(estado);
    try {
      const ok = await guardador.ahora();
      if (!ok) { toast.error('Primero hay que guardar la clase. Revisa la conexión.'); return; }
      if (estado === 'en_revision' && !sincronizadoRef.current) {
        toast.error('Corrige los problemas para la plataforma antes de enviarla a revisión.');
        setPaneles((p) => ({ ...p, derecho: 'problemas' }));
        return;
      }
      const r = await cambiarEstado(lessonId, { estado, nota });
      setClase((c) => ({ ...c, estado: r?.estado || estado }));
      const textos = {
        en_revision: 'Enviada a revisión. Te avisamos si hay cambios.',
        aprobada: 'Clase aprobada.',
        cambios: 'Clase devuelta con tu nota.',
        borrador: 'La clase volvió a borrador.',
      };
      toast.success(textos[estado] || 'Estado actualizado.');
    } catch (err) {
      toast.error(err?.message || 'No se pudo cambiar el estado.');
      if (estado === 'cambios') throw err;
    } finally {
      setCambiandoEstado(null);
    }
  };

  if (!editor) return null;

  const problemasVisibles = problemas.length;
  const otrosEditando = presentes.filter((p) => p.editando && p.id !== sesion.user?.id);
  const vistaPrevia = permisos.publicar ? urlDelSitio(`/aula/admin/cursos/${courseId}/vista-previa/${lessonId}`) : null;
  const enClasico = permisos.publicar ? urlDelSitio(`/aula/admin/cursos/${courseId}/clases/${lessonId}`) : null;

  const panelDerecho = (() => {
    const cerrar = () => setPaneles((p) => ({ ...p, derecho: null }));
    switch (paneles.derecho) {
      case 'calidad': return <PanelCalidad editor={editor} titulo={titulo} subtitulo={subtitulo} onCerrar={cerrar} />;
      case 'problemas': return <PanelProblemas editor={editor} problemas={problemas} sincronizado={sincronizado} onCerrar={cerrar} abrirEdicion={(c) => setEdicion(c)} />;
      case 'vista': return <PanelVista editor={editor} archivos={archivos} titulo={titulo} subtitulo={subtitulo} onCerrar={cerrar} ancho={ajustes.vivoAncho} setAncho={(v) => setAjustes({ vivoAncho: v })} />;
      case 'historial': return <PanelHistorial lessonId={lessonId} archivos={archivos} onCerrar={cerrar} onRestaurar={restaurar} revision={clase.revision} soloLectura={soloLectura} />;
      case 'comentarios': return (
        <PanelComentarios editor={editor} lessonId={lessonId} yo={sesion.user} esAdmin={sesion.esAdmin} nuevo={comentarioNuevo} setNuevo={setComentarioNuevo}
          activo={comentarioActivo} setActivo={setComentarioActivo} onCerrar={cerrar} toast={toast} alContar={setComentariosAbiertos} />
      );
      default: return null;
    }
  })();

  const zoom = ajustes.zoom / 100;
  const enfoque = ajustes.enfoque;

  return (
    <ContextoDelEditor.Provider value={ctx}>
      <div
        className={`ed-raiz ${enfoque ? 'is-enfoque' : ''} ${ajustes.marcas ? 'con-marcas' : ''} ${soloLectura ? 'is-lectura' : ''}`}
        data-ancho={ajustes.ancho}
      >
        {!enfoque && (
          <BarraSuperior
            clase={clase}
            titulo={titulo}
            estadoGuardado={estadoGuardado}
            sincronizado={sincronizado}
            problemas={problemasVisibles}
            presentes={presentes.filter((p) => p.id !== sesion.user?.id)}
            navegacion={datos.navegacion}
            permisos={permisos}
            soloLectura={soloLectura}
            onVolver={volver}
            onIrA={irAClase}
            onReintentar={() => guardador.resolver()}
            onVerProblemas={() => setPaneles((p) => ({ ...p, derecho: 'problemas' }))}
            onEnviar={() => cambiar('en_revision')}
            onAprobar={() => cambiar('aprobada')}
            onDevolver={() => setDialogo({ tipo: 'devolver' })}
            onBorrador={() => cambiar('borrador')}
            onPublicar={() => setDialogo({ tipo: 'publicar' })}
            enviando={cambiandoEstado}
            onAbrir={(tipo) => accionesRef.current.abrir(tipo)}
            vistaPrevia={vistaPrevia}
            enClasico={enClasico}
            compacto={avisoMovil}
          />
        )}
        {!soloLectura && !enfoque && (
          <Cinta
            editor={editor}
            ctx={ctx}
            acciones={accionesRef.current}
            permisos={permisos}
            paneles={paneles}
            abrirPanel={abrirPanel}
            alternarEsquema={() => setPaneles((p) => ({ ...p, esquema: !p.esquema }))}
            ajustes={ajustes}
            setAjustes={setAjustes}
            clase={clase}
            problemas={problemasVisibles}
          />
        )}
        {avisoMovil && (
          <Alert tone="info" className="mx-3 mt-2" title="Solo lectura en el celular">
            El editor es para computador o tableta. Aquí puedes leer la clase; para escribir, ábrela en una pantalla más grande.
          </Alert>
        )}
        {!avisoMovil && soloLectura && (
          <Alert tone="info" className="mx-3 mt-2">Puedes leer esta clase y comentarla, pero no editarla.</Alert>
        )}
        {otrosEditando.length > 0 && !soloLectura && (
          <div className="ed-aviso-otros" role="status">
            <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              <strong>{otrosEditando.map((p) => p.nombre).join(', ')}</strong> {otrosEditando.length === 1 ? 'también está editando' : 'también están editando'} esta clase.
              {' '}Si los dos guardan, el segundo verá un aviso para no perder nada.
            </span>
          </div>
        )}

        <div className="ed-cuerpo">
          {paneles.esquema && !enfoque && (
            <aside className="ed-lado ed-lado-izq" aria-label="Esquema">
              <PanelEsquema editor={editor} onCerrar={() => setPaneles((p) => ({ ...p, esquema: false }))} />
            </aside>
          )}
          <main className="ed-escritorio" id="ed-escritorio">
            {buscador && <Buscador editor={editor} modo={buscador} onCerrar={() => setBuscador(null)} />}
            <div className="ed-hoja-zoom" style={zoom !== 1 ? { zoom } : undefined}>
              <article className="ed-hoja" ref={hojaRef} spellCheck={ajustes.ortografia}>
                {!soloLectura && <AsaDeBloque editor={editor} hojaRef={hojaRef} zoom={zoom} />}
                <CampoDeHoja
                  className="ed-titulo"
                  value={titulo}
                  onChange={setTitulo}
                  placeholder="Título de la clase"
                  etiqueta="Título de la clase"
                  maxLength={160}
                  soloLectura={soloLectura}
                  onEnter={() => document.querySelector('.ed-subtitulo')?.focus()}
                />
                <CampoDeHoja
                  className="ed-subtitulo"
                  value={subtitulo}
                  onChange={setSubtitulo}
                  placeholder={soloLectura ? '' : 'Subtítulo: qué va a aprender quien estudia (opcional)'}
                  etiqueta="Subtítulo de la clase"
                  maxLength={300}
                  soloLectura={soloLectura}
                  onEnter={() => editor.commands.focus('start')}
                />
                <p id="ed-ayuda-hoja" className="sr-only">Escribe con el teclado. Pulsa barra inclinada para insertar bloques, Control más barra inclinada para ver los atajos.</p>
                <EditorContent editor={editor} className="ed-contenido" />
              </article>
            </div>
          </main>
          {panelDerecho && !enfoque && (
            <aside className={`ed-lado ed-lado-der ${paneles.derecho === 'vista' ? `is-vista ${ajustes.vivoAncho ? 'is-ancho' : ''}` : ''}`} aria-label="Panel lateral">
              {panelDerecho}
            </aside>
          )}
        </div>

        {!enfoque && (
          <BarraDeEstado
            editor={editor}
            zoom={ajustes.zoom}
            setZoom={(z) => setAjustes({ zoom: z })}
            problemas={problemasVisibles}
            onVerProblemas={() => setPaneles((p) => ({ ...p, derecho: 'problemas' }))}
            comentariosAbiertos={comentariosAbiertos}
            onVerComentarios={() => setPaneles((p) => ({ ...p, derecho: 'comentarios' }))}
          />
        )}
        {enfoque && (
          <button type="button" className="ed-salir-enfoque" onClick={() => setAjustes({ enfoque: false })}>
            <Minimize2 className="h-4 w-4" aria-hidden="true" />Salir del modo enfoque
          </button>
        )}

        {!soloLectura && <MenuFlotante editor={editor} acciones={accionesRef.current} />}
        {!soloLectura && <MenuDeBarra almacen={almacenBarra} />}

        {edicion && (
          <DialogoDeBloque
            editor={editor}
            clave={edicion}
            onClose={() => setEdicion(null)}
            archivos={archivos}
            agregarArchivos={agregarArchivos}
            problemas={problemasPorClave.get(edicion) || []}
            permisos={permisos}
          />
        )}
        {dialogo?.tipo === 'vinculo' && <DialogoVinculo editor={editor} onClose={() => setDialogo(null)} />}
        {dialogo?.tipo === 'word' && (
          <DialogoWord
            archivoInicial={dialogo.file}
            onClose={() => setDialogo(null)}
            onImportar={importarWord}
            tieneContenido={!documentoVacio(editor.state.doc)}
            tituloActual={titulo}
          />
        )}
        {dialogo?.tipo === 'plantillas' && (
          <DialogoPlantillas
            onClose={() => setDialogo(null)}
            tieneContenido={!documentoVacio(editor.state.doc)}
            clase={{ ...clase, title: titulo }}
            onAplicar={(bloques, modo) => ponerContenido(bloques, modo).then(() => toast.success('Plantilla aplicada.'))}
          />
        )}
        {dialogo?.tipo === 'version' && (
          <DialogoVersion onClose={() => setDialogo(null)} onGuardar={async (etiqueta) => {
            const ok = await guardador.ahora({ guardarVersion: true, etiqueta });
            if (ok) toast.success(`Versión «${etiqueta}» guardada.`);
            else throw new Error('No se pudo guardar la versión.');
          }} />
        )}
        {dialogo?.tipo === 'devolver' && <DialogoDevolver onClose={() => setDialogo(null)} onDevolver={(nota) => cambiar('cambios', nota)} />}
        {dialogo?.tipo === 'publicar' && (
          <DialogoPublicar courseId={courseId} onClose={() => setDialogo(null)} toast={toast}
            guardarAntes={async () => { const ok = await guardador.ahora(); if (!ok) throw new Error('Primero hay que guardar la clase. Revisa la conexión y vuelve a intentarlo.'); }} />
        )}
        {dialogo?.tipo === 'atajos' && <DialogoAtajos onClose={() => setDialogo(null)} />}
        {dialogo?.tipo === 'conflicto' && (
          <DialogoConflicto
            error={dialogo.error}
            onForzar={() => { setDialogo(null); guardador.resolver({ forzar: true }); }}
            onRecargar={() => { guardador.detener(); setDialogo(null); recargar(); }}
            onCopiar={async () => {
              try {
                await navigator.clipboard.writeText([titulo, subtitulo, editor.getText({ blockSeparator: '\n\n' })].filter(Boolean).join('\n\n'));
                toast.success('Tu texto quedó copiado. Puedes pegarlo después de cargar la otra versión.');
              } catch { toast.error('No se pudo copiar. Selecciona el texto con Ctrl+A y cópialo con Ctrl+C.'); }
            }}
          />
        )}
        <ConfirmDialog
          open={Boolean(salida)}
          onClose={() => setSalida(null)}
          onConfirm={async () => { const d = salida; guardador.detener(); setSalida(null); navigate(d); }}
          title="Hay cambios sin guardar"
          tone="danger"
          confirmLabel="Salir sin guardar"
        >
          <p className="text-sm leading-relaxed text-[var(--aula-muted)]">
            {subidasEnCurso() > 0 ? 'Todavía hay archivos subiendo. ' : ''}No pudimos guardar los últimos cambios (revisa la conexión). Si sales ahora, se pierden.
          </p>
        </ConfirmDialog>
      </div>
    </ContextoDelEditor.Provider>
  );
}
