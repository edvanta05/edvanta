/**
 * Acciones sobre el documento de una clase: insertar bloques y archivos,
 * moverlos, duplicarlos y borrarlos. Las usan la cinta, el menú «/», el asa
 * de cada bloque, el pegado y el arrastre de archivos.
 */
import { NodeSelection, TextSelection } from '@tiptap/pm/state';
import {
  AppWindow, AudioLines, ClipboardList, Code2, FileDown, FileText, FileUp, GalleryHorizontalEnd, Heading2, Heading3,
  Heading4, Image, Info, LayoutTemplate, Link2, List, ListChecks, ListOrdered, ListCollapse, Minus, Pilcrow,
  Presentation, Quote, SquareCode, Table2, TriangleAlert, Video, Lightbulb, AlertOctagon,
} from 'lucide-react';
import { BLOCK_ACCEPT, emptyBlockData } from '../../aula/blocks/meta';
import { NODO_POR_TIPO } from './esquema/nodos';
import { buscarPorClave, nuevaClave } from './esquema/identidad';
import { claseDeArchivo, extensionDe, iniciarSubida } from './estado/subidas';

// ── Posiciones ──────────────────────────────────────────────

/** Nodo del primer nivel que contiene la posición (o el seleccionado). */
export function bloqueEn(state, pos = state.selection.from) {
  const sel = state.selection;
  if (sel instanceof NodeSelection && sel.$from.depth === 0 && pos === sel.from) {
    return { node: sel.node, pos: sel.from, index: sel.$from.index(0) };
  }
  const $pos = state.doc.resolve(Math.min(pos, state.doc.content.size));
  if ($pos.depth === 0) {
    const index = $pos.index(0);
    const node = state.doc.maybeChild(index);
    if (!node) return null;
    let p = 0;
    for (let i = 0; i < index; i += 1) p += state.doc.child(i).nodeSize;
    return { node, pos: p, index };
  }
  return { node: $pos.node(1), pos: $pos.before(1), index: $pos.index(0) };
}

/** Dónde se inserta un bloque nuevo: en lugar de un párrafo vacío o después del bloque actual. */
export function lugarParaInsertar(state, pos) {
  const actual = bloqueEn(state, pos ?? state.selection.from);
  if (!actual) return { desde: state.doc.content.size, hasta: state.doc.content.size };
  const { node } = actual;
  if (node.type.name === 'paragraph' && node.content.size === 0) {
    return { desde: actual.pos, hasta: actual.pos + node.nodeSize };
  }
  const fin = actual.pos + node.nodeSize;
  return { desde: fin, hasta: fin };
}

function asegurarParrafoDespues(tr, posDelNodo) {
  const node = tr.doc.nodeAt(posDelNodo);
  if (!node) return;
  const despues = posDelNodo + node.nodeSize;
  if (despues >= tr.doc.content.size) {
    tr.insert(despues, tr.doc.type.schema.nodes.paragraph.create());
  }
}

// ── Bloques de la clase ─────────────────────────────────────

/**
 * Inserta un nodo de bloque (imagen, video…) y lo deja seleccionado.
 * Devuelve la `clave` del nodo nuevo.
 */
export function insertarNodo(editor, nombre, attrs = {}, { pos, seleccionar = true } = {}) {
  const { state, view } = editor;
  const tipo = state.schema.nodes[nombre];
  if (!tipo) return null;
  const clave = attrs.clave || nuevaClave();
  const nodo = tipo.createAndFill({ ...attrs, clave, blockId: null });
  if (!nodo) return null;
  const { desde, hasta } = lugarParaInsertar(state, pos);
  const tr = state.tr.replaceWith(desde, hasta, nodo);
  asegurarParrafoDespues(tr, desde);
  if (seleccionar && nodo.isAtom) tr.setSelection(NodeSelection.create(tr.doc, desde));
  else if (seleccionar) tr.setSelection(TextSelection.near(tr.doc.resolve(desde + 1)));
  view.dispatch(tr.scrollIntoView());
  view.focus();
  return clave;
}

/** Inserta un bloque de la clase por su tipo del Aula (imagen, embed…). */
export function insertarBloque(editor, tipo, datos = {}, opciones = {}) {
  const nombre = NODO_POR_TIPO[tipo];
  if (!nombre) return null;
  return insertarNodo(editor, nombre, { datos: { ...emptyBlockData(tipo), ...datos } }, opciones);
}

/** Cambia los atributos de un nodo por su clave (aunque el documento haya cambiado). */
export function actualizarPorClave(editor, clave, cambios, { historial = true } = {}) {
  if (!editor || editor.isDestroyed) return false;
  const hallado = buscarPorClave(editor.state.doc, clave);
  if (!hallado) return false;
  const attrs = typeof cambios === 'function' ? cambios(hallado.node.attrs) : cambios;
  const tr = editor.state.tr.setNodeMarkup(hallado.pos, undefined, { ...hallado.node.attrs, ...attrs });
  if (!historial) tr.setMeta('addToHistory', false);
  editor.view.dispatch(tr);
  return true;
}

export function borrarPorClave(editor, clave) {
  const hallado = buscarPorClave(editor.state.doc, clave);
  if (!hallado) return false;
  editor.view.dispatch(editor.state.tr.delete(hallado.pos, hallado.pos + hallado.node.nodeSize));
  editor.view.focus();
  return true;
}

export function seleccionarPorClave(editor, clave) {
  const hallado = buscarPorClave(editor.state.doc, clave);
  if (!hallado) return false;
  const tr = editor.state.tr;
  if (hallado.node.isAtom) tr.setSelection(NodeSelection.create(editor.state.doc, hallado.pos));
  else tr.setSelection(TextSelection.near(editor.state.doc.resolve(hallado.pos + 1)));
  editor.view.dispatch(tr.scrollIntoView());
  editor.view.focus();
  return true;
}

/** Mueve el bloque del primer nivel que está en `pos` una posición arriba (-1) o abajo (+1). */
export function moverBloque(editor, pos, direccion) {
  const { state } = editor;
  const actual = bloqueEn(state, pos);
  if (!actual) return false;
  const { node, index } = actual;
  const vecinoIndex = index + direccion;
  if (vecinoIndex < 0 || vecinoIndex >= state.doc.childCount) return false;
  const vecino = state.doc.child(vecinoIndex);
  const tr = state.tr;
  if (direccion < 0) {
    const inicioVecino = actual.pos - vecino.nodeSize;
    tr.delete(actual.pos, actual.pos + node.nodeSize);
    tr.insert(inicioVecino, node);
    tr.setSelection(node.isAtom ? NodeSelection.create(tr.doc, inicioVecino) : TextSelection.near(tr.doc.resolve(inicioVecino + 1)));
  } else {
    const finVecino = actual.pos + node.nodeSize + vecino.nodeSize;
    tr.insert(finVecino, node);
    tr.delete(actual.pos, actual.pos + node.nodeSize);
    const nuevo = actual.pos + vecino.nodeSize;
    tr.setSelection(node.isAtom ? NodeSelection.create(tr.doc, nuevo) : TextSelection.near(tr.doc.resolve(nuevo + 1)));
  }
  editor.view.dispatch(tr.scrollIntoView());
  editor.view.focus();
  return true;
}

/** Duplica el bloque del primer nivel en `pos` (la copia es un bloque nuevo). */
export function duplicarBloque(editor, pos) {
  const { state } = editor;
  const actual = bloqueEn(state, pos);
  if (!actual) return false;
  const copia = state.schema.nodeFromJSON(sinIdentidad(actual.node.toJSON()));
  const fin = actual.pos + actual.node.nodeSize;
  const tr = state.tr.insert(fin, copia);
  if (copia.isAtom) tr.setSelection(NodeSelection.create(tr.doc, fin));
  editor.view.dispatch(tr.scrollIntoView());
  editor.view.focus();
  return true;
}

function sinIdentidad(json) {
  const limpio = { ...json };
  if (limpio.attrs) limpio.attrs = { ...limpio.attrs, blockId: null, clave: null, subida: undefined };
  if (limpio.attrs && limpio.attrs.subida === undefined) delete limpio.attrs.subida;
  if (Array.isArray(limpio.content)) limpio.content = limpio.content.map(sinIdentidad);
  return limpio;
}

export function borrarBloque(editor, pos) {
  const actual = bloqueEn(editor.state, pos);
  if (!actual) return false;
  const tr = editor.state.tr.delete(actual.pos, actual.pos + actual.node.nodeSize);
  editor.view.dispatch(tr);
  editor.view.focus();
  return true;
}

// ── Archivos ────────────────────────────────────────────────

const sinExtension = (nombre) => String(nombre || '').replace(/\.[^.]+$/, '');

const NODO_DE_ARCHIVO = {
  imagen: 'imagen',
  video: 'video',
  audio: 'audio',
  pdf: 'pdf',
  otro: 'archivos',
};

/** Datos del bloque cuando el archivo ya subió. */
function datosConArchivo(tipo, datos, archivo) {
  const titulo = sinExtension(archivo.name);
  switch (tipo) {
    case 'imagen': return { ...datos, fileId: archivo.id };
    case 'infografia': return { ...datos, fileId: archivo.id };
    case 'video': return { ...datos, source: 'archivo', fileId: archivo.id, title: datos.title || titulo };
    case 'audio': return { ...datos, fileId: archivo.id, title: datos.title || titulo };
    case 'pdf': return { ...datos, fileId: archivo.id, title: datos.title || titulo };
    case 'presentacion': return { ...datos, source: 'archivo', fileId: archivo.id, title: datos.title || titulo };
    case 'archivos': return { ...datos, items: [...(datos.items || []), { fileId: archivo.id, label: titulo, description: '' }] };
    case 'galeria': return { ...datos, items: [...(datos.items || []), { fileId: archivo.id, alt: '', decorative: false, caption: '' }] };
    default: return datos;
  }
}

/**
 * Sube un archivo y lo pone en el bloque con esa clave cuando termina.
 * Mientras sube, el nodo muestra el avance (attrs.subida).
 */
export function subirAlBloque(editor, clave, tipo, file, ctx) {
  const { id, promesa } = iniciarSubida(file, { accept: BLOCK_ACCEPT[tipo] });
  actualizarPorClave(editor, clave, { subida: id }, { historial: false });
  promesa.then((archivo) => {
    ctx?.agregarArchivos?.({ [archivo.id]: archivo });
    actualizarPorClave(editor, clave, (attrs) => ({ subida: null, datos: datosConArchivo(tipo, attrs.datos || emptyBlockData(tipo), archivo) }), { historial: false });
  }).catch(() => { /* el nodo muestra el error y ofrece reintentar */ });
  return id;
}

/**
 * Inserta archivos pegados, arrastrados o elegidos. Cada uno va a su bloque
 * (imagen, video, audio, PDF o archivo para descargar) y sube solo.
 * Un .docx abre «Importar Word».
 */
export function insertarArchivos(editor, archivos, { pos, ctx } = {}) {
  const lista = [...(archivos || [])].filter(Boolean);
  if (!lista.length) return 0;
  let lugar = pos;
  let hechos = 0;
  for (const file of lista) {
    const clase = claseDeArchivo(file);
    if (clase === 'docx') {
      ctx?.abrirDialogo?.('word', { file });
      continue;
    }
    const tipo = NODO_DE_ARCHIVO[clase] || 'archivos';
    const clave = insertarBloque(editor, tipo, {}, { pos: lugar, seleccionar: true });
    if (!clave) continue;
    subirAlBloque(editor, clave, tipo, file, ctx);
    hechos += 1;
    // El siguiente va después de este.
    const hallado = buscarPorClave(editor.state.doc, clave);
    lugar = hallado ? hallado.pos + hallado.node.nodeSize : undefined;
  }
  return hechos;
}

/** Abre el selector de archivos del sistema. */
export function elegirArchivos({ accept, multiple = false } = {}) {
  return new Promise((resolve) => {
    const input = document.createElement('input');
    input.type = 'file';
    if (accept) input.accept = accept;
    input.multiple = multiple;
    input.style.position = 'fixed';
    input.style.left = '-9999px';
    input.addEventListener('change', () => {
      resolve([...(input.files || [])]);
      input.remove();
    }, { once: true });
    input.addEventListener('cancel', () => { resolve([]); input.remove(); }, { once: true });
    document.body.appendChild(input);
    input.click();
  });
}

export const aceptarDe = (tipo) => (BLOCK_ACCEPT[tipo] || []).map((e) => `.${e}`).join(',');

/** Inserta un bloque de archivo pidiendo el archivo de una vez. */
export async function insertarConArchivo(editor, tipo, ctx, { multiple = false } = {}) {
  const files = await elegirArchivos({ accept: aceptarDe(tipo) || undefined, multiple });
  if (!files.length) return null;
  const valido = files.filter((f) => !BLOCK_ACCEPT[tipo] || BLOCK_ACCEPT[tipo].includes(extensionDe(f.name)));
  if (!valido.length) {
    ctx?.toast?.error(`Ese formato no sirve para este bloque. Usa: ${(BLOCK_ACCEPT[tipo] || []).map((e) => e.toUpperCase()).join(', ')}.`);
    return null;
  }
  const clave = insertarBloque(editor, tipo);
  if (!clave) return null;
  for (const f of valido) subirAlBloque(editor, clave, tipo, f, ctx);
  return clave;
}

// ── Catálogo de lo que se puede insertar ────────────────────

const recuadro = (tono) => (editor) => {
  const { desde, hasta } = lugarParaInsertar(editor.state);
  editor.chain().focus().insertContentAt({ from: desde, to: hasta }, {
    type: 'recuadro', attrs: { tono, titulo: '' }, content: [{ type: 'paragraph' }],
  }).run();
};

/**
 * Elementos del menú «/» y del botón Insertar.
 * ejecutar(editor, ctx) hace la inserción.
 */
export const CATALOGO = [
  { id: 'parrafo', grupo: 'Texto', etiqueta: 'Texto', descripcion: 'Un párrafo normal.', icono: Pilcrow, palabras: 'parrafo normal texto',
    ejecutar: (e) => e.chain().focus().setParagraph().run() },
  { id: 'titulo2', grupo: 'Texto', etiqueta: 'Título de sección', descripcion: 'Divide la clase en partes (Título 1).', icono: Heading2, palabras: 'titulo encabezado h1 h2 seccion', atajo: 'Ctrl+Alt+1',
    ejecutar: (e) => e.chain().focus().setHeading({ level: 2 }).run() },
  { id: 'titulo3', grupo: 'Texto', etiqueta: 'Subtítulo', descripcion: 'Un apartado dentro de una sección (Título 2).', icono: Heading3, palabras: 'subtitulo encabezado h3 apartado', atajo: 'Ctrl+Alt+2',
    ejecutar: (e) => e.chain().focus().setHeading({ level: 3 }).run() },
  { id: 'titulo4', grupo: 'Texto', etiqueta: 'Título pequeño', descripcion: 'Dentro del texto (Título 3).', icono: Heading4, palabras: 'titulo pequeño h4', atajo: 'Ctrl+Alt+3',
    ejecutar: (e) => e.chain().focus().setHeading({ level: 4 }).run() },
  { id: 'vinetas', grupo: 'Texto', etiqueta: 'Lista con viñetas', descripcion: 'Puntos sin orden.', icono: List, palabras: 'lista viñetas bullets puntos',
    ejecutar: (e) => e.chain().focus().toggleBulletList().run() },
  { id: 'numerada', grupo: 'Texto', etiqueta: 'Lista numerada', descripcion: 'Pasos en orden.', icono: ListOrdered, palabras: 'lista numerada pasos numeros',
    ejecutar: (e) => e.chain().focus().toggleOrderedList().run() },
  { id: 'tareas', grupo: 'Texto', etiqueta: 'Lista de verificación', descripcion: 'Casillas para marcar.', icono: ListChecks, palabras: 'tareas checklist casillas verificacion',
    ejecutar: (e) => e.chain().focus().toggleTaskList().run() },
  { id: 'cita', grupo: 'Texto', etiqueta: 'Cita', descripcion: 'Una cita textual o testimonio.', icono: Quote, palabras: 'cita blockquote testimonio',
    ejecutar: (e) => e.chain().focus().toggleBlockquote().run() },
  { id: 'tabla', grupo: 'Texto', etiqueta: 'Tabla', descripcion: 'Tres columnas con fila de títulos.', icono: Table2, palabras: 'tabla cuadro columnas filas',
    ejecutar: (e) => e.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run() },
  { id: 'desplegable', grupo: 'Texto', etiqueta: 'Desplegable', descripcion: 'Contenido que se abre al tocar el título.', icono: ListCollapse, palabras: 'desplegable acordeon details mostrar ocultar',
    ejecutar: (e) => e.chain().focus().setDetails().run() },
  { id: 'codigo', grupo: 'Texto', etiqueta: 'Código', descripcion: 'Texto en letra de máquina, tal cual.', icono: SquareCode, palabras: 'codigo code pre programacion',
    ejecutar: (e) => e.chain().focus().toggleCodeBlock().run() },
  { id: 'linea', grupo: 'Texto', etiqueta: 'Línea separadora', descripcion: 'Separa dos partes.', icono: Minus, palabras: 'linea separador hr divisor',
    ejecutar: (e) => e.chain().focus().setHorizontalRule().run() },

  { id: 'recuadro-info', grupo: 'Recuadros', etiqueta: 'Recuadro de información', descripcion: 'Un dato para tener presente.', icono: Info, palabras: 'recuadro destacado nota informacion',
    ejecutar: recuadro('info') },
  { id: 'recuadro-importante', grupo: 'Recuadros', etiqueta: 'Recuadro importante', descripcion: 'Lo que no se puede olvidar.', icono: AlertOctagon, palabras: 'recuadro destacado importante clave',
    ejecutar: recuadro('importante') },
  { id: 'recuadro-advertencia', grupo: 'Recuadros', etiqueta: 'Recuadro de advertencia', descripcion: 'Un riesgo o precaución.', icono: TriangleAlert, palabras: 'recuadro advertencia precaucion alerta',
    ejecutar: recuadro('advertencia') },
  { id: 'recuadro-consejo', grupo: 'Recuadros', etiqueta: 'Recuadro de consejo', descripcion: 'Una recomendación práctica.', icono: Lightbulb, palabras: 'recuadro consejo tip recomendacion',
    ejecutar: recuadro('consejo') },

  { id: 'imagen', grupo: 'Medios', etiqueta: 'Imagen', descripcion: 'Foto o ilustración con texto alternativo.', icono: Image, palabras: 'imagen foto ilustracion png jpg',
    ejecutar: (e, ctx) => insertarConArchivo(e, 'imagen', ctx) },
  { id: 'galeria', grupo: 'Medios', etiqueta: 'Galería', descripcion: 'Varias imágenes en cuadrícula o carrusel.', icono: GalleryHorizontalEnd, palabras: 'galeria fotos imagenes carrusel',
    ejecutar: (e, ctx) => insertarConArchivo(e, 'galeria', ctx, { multiple: true }) },
  { id: 'video', grupo: 'Medios', etiqueta: 'Video', descripcion: 'Archivo de video o enlace de YouTube o Vimeo.', icono: Video, palabras: 'video youtube vimeo mp4',
    ejecutar: (e, ctx) => { const clave = insertarBloque(e, 'video', { source: 'youtube' }); ctx?.abrirEdicion?.(clave); } },
  { id: 'audio', grupo: 'Medios', etiqueta: 'Audio', descripcion: 'Podcast o grabación, con transcripción.', icono: AudioLines, palabras: 'audio podcast mp3 grabacion',
    ejecutar: (e, ctx) => insertarConArchivo(e, 'audio', ctx) },
  { id: 'pdf', grupo: 'Medios', etiqueta: 'Documento PDF', descripcion: 'Se lee dentro de la clase.', icono: FileText, palabras: 'pdf documento lectura',
    ejecutar: (e, ctx) => insertarConArchivo(e, 'pdf', ctx) },
  { id: 'presentacion', grupo: 'Medios', etiqueta: 'Presentación', descripcion: 'PDF o Google Slides / Canva.', icono: Presentation, palabras: 'presentacion diapositivas slides canva powerpoint',
    ejecutar: (e, ctx) => { const clave = insertarBloque(e, 'presentacion'); ctx?.abrirEdicion?.(clave); } },
  { id: 'infografia', grupo: 'Medios', etiqueta: 'Infografía', descripcion: 'Imagen grande con descripción larga.', icono: ClipboardList, palabras: 'infografia esquema diagrama',
    ejecutar: (e, ctx) => insertarConArchivo(e, 'infografia', ctx) },
  { id: 'archivos', grupo: 'Medios', etiqueta: 'Archivos para descargar', descripcion: 'Plantillas, guías, hojas de cálculo.', icono: FileDown, palabras: 'archivos descargar material adjunto excel word',
    ejecutar: (e, ctx) => insertarConArchivo(e, 'archivos', ctx, { multiple: true }) },

  { id: 'enlace', grupo: 'Interactivo', etiqueta: 'Tarjeta de enlace', descripcion: 'Un recurso externo con descripción.', icono: Link2, palabras: 'enlace link recurso web url',
    ejecutar: (e, ctx) => { const clave = insertarBloque(e, 'enlace'); ctx?.abrirEdicion?.(clave); } },
  { id: 'embed', grupo: 'Interactivo', etiqueta: 'Inserción de un servicio', descripcion: 'Genially, Canva, H5P, Forms, Padlet, Miro…', icono: AppWindow, palabras: 'insertar embed genially canva h5p padlet miro forms quiz iframe',
    ejecutar: (e, ctx) => { const clave = insertarBloque(e, 'embed'); ctx?.abrirEdicion?.(clave); } },
  { id: 'html', grupo: 'Interactivo', etiqueta: 'HTML propio', descripcion: 'Una actividad o widget con tu código.', icono: Code2, palabras: 'html codigo widget actividad iframe javascript', permiso: 'html',
    ejecutar: (e, ctx) => { const clave = insertarBloque(e, 'html'); ctx?.abrirEdicion?.(clave); } },

  { id: 'word', grupo: 'Traer contenido', etiqueta: 'Importar Word', descripcion: 'Trae el texto, tablas e imágenes de un .docx.', icono: FileUp, palabras: 'word docx importar documento',
    ejecutar: (e, ctx) => ctx?.abrirDialogo?.('word') },
  { id: 'plantilla', grupo: 'Traer contenido', etiqueta: 'Plantilla', descripcion: 'Empieza con una estructura lista.', icono: LayoutTemplate, palabras: 'plantilla estructura modelo',
    ejecutar: (e, ctx) => ctx?.abrirDialogo?.('plantillas') },
];

const sinTildes = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/** Filtra el catálogo por lo que se escribió después de «/». */
export function filtrarCatalogo(consulta, { permisos } = {}) {
  const q = sinTildes(consulta).trim();
  const visibles = CATALOGO.filter((i) => !i.permiso || permisos?.[i.permiso]);
  if (!q) return visibles;
  return visibles
    .map((i) => {
      const nombre = sinTildes(i.etiqueta);
      const puntos = nombre.startsWith(q) ? 3 : nombre.includes(q) ? 2 : sinTildes(i.palabras).includes(q) ? 1 : 0;
      return { i, puntos };
    })
    .filter((x) => x.puntos > 0)
    .sort((a, b) => b.puntos - a.puntos)
    .map((x) => x.i);
}
