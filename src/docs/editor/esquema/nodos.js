/**
 * Nodos propios del documento de una clase (CONTRATO.md, punto 3.1).
 *
 * Aquí solo está el esquema: atributos, cómo se leen y cómo se escriben
 * en HTML (para copiar y pegar entre clases). Las vistas de React que se
 * ven en la hoja se agregan en el editor (vistas/*), para que la
 * conversión y las pruebas no carguen la interfaz.
 *
 * Cada nodo de bloque guarda el `data` completo del bloque en `datos`:
 * lo que el editor no muestra se conserva igual.
 */
import { Node, mergeAttributes } from '@tiptap/core';
import { emptyBlockData } from '../../../aula/blocks/meta';

/** Nodo del documento → tipo de bloque del Aula. */
export const TIPO_POR_NODO = {
  imagenDeClase: 'imagen',
  galeriaDeClase: 'galeria',
  videoDeClase: 'video',
  audioDeClase: 'audio',
  pdfDeClase: 'pdf',
  presentacionDeClase: 'presentacion',
  archivosDeClase: 'archivos',
  infografiaDeClase: 'infografia',
  enlaceDeClase: 'enlace',
  htmlDeClase: 'html',
  insercion: 'embed',
};

/** Tipo de bloque → nodo del documento. */
export const NODO_POR_TIPO = Object.fromEntries(Object.entries(TIPO_POR_NODO).map(([n, t]) => [t, n]));

export const GRUPO_DE_BLOQUES = 'bloqueDeClase';

function leerJson(texto, porDefecto) {
  if (!texto) return porDefecto;
  try {
    const v = JSON.parse(texto);
    return v && typeof v === 'object' ? v : porDefecto;
  } catch { return porDefecto; }
}

const identidad = {
  blockId: { default: null, rendered: false, keepOnSplit: false },
  clave: { default: null, rendered: false, keepOnSplit: false },
};

/** Nodo atómico que representa un bloque de medios, archivos o inserción. */
function nodoDeBloque(name, tipo) {
  return Node.create({
    name,
    group: GRUPO_DE_BLOQUES,
    atom: true,
    selectable: true,
    draggable: true,
    isolating: true,

    addAttributes() {
      return {
        ...identidad,
        datos: {
          default: emptyBlockData(tipo),
          parseHTML: (el) => leerJson(el.getAttribute('data-datos'), emptyBlockData(tipo)),
          renderHTML: (a) => ({ 'data-datos': JSON.stringify(a.datos || {}) }),
        },
        descarga: {
          default: false,
          parseHTML: (el) => el.getAttribute('data-descarga') === 'true',
          renderHTML: (a) => (a.descarga ? { 'data-descarga': 'true' } : {}),
        },
        // Subida en curso (identificador local de la tarea). No se guarda
        // en el Aula: un bloque sin archivo todavía no viaja.
        subida: { default: null, rendered: false, keepOnSplit: false },
      };
    },

    parseHTML() {
      return [{ tag: `div[data-edvanta-bloque="${tipo}"]`, priority: 80 }];
    },

    renderHTML({ HTMLAttributes }) {
      return ['div', mergeAttributes(HTMLAttributes, { 'data-edvanta-bloque': tipo })];
    },

    renderText({ node }) {
      const d = node.attrs.datos || {};
      return d.caption || d.alt || d.title || d.url || '';
    },
  });
}

export const ImagenDeClase = nodoDeBloque('imagenDeClase', 'imagen');
export const GaleriaDeClase = nodoDeBloque('galeriaDeClase', 'galeria');
export const VideoDeClase = nodoDeBloque('videoDeClase', 'video');
export const AudioDeClase = nodoDeBloque('audioDeClase', 'audio');
export const PdfDeClase = nodoDeBloque('pdfDeClase', 'pdf');
export const PresentacionDeClase = nodoDeBloque('presentacionDeClase', 'presentacion');
export const ArchivosDeClase = nodoDeBloque('archivosDeClase', 'archivos');
export const InfografiaDeClase = nodoDeBloque('infografiaDeClase', 'infografia');
export const EnlaceDeClase = nodoDeBloque('enlaceDeClase', 'enlace');
export const HtmlDeClase = nodoDeBloque('htmlDeClase', 'html');
export const Insercion = nodoDeBloque('insercion', 'embed');

export const TONOS = ['info', 'importante', 'advertencia', 'consejo'];

/** Recuadro destacado: contenido editable dentro (bloque `destacado`). */
export const Recuadro = Node.create({
  name: 'recuadro',
  group: GRUPO_DE_BLOQUES,
  content: 'block+',
  defining: true,
  isolating: true,
  draggable: true,

  addAttributes() {
    return {
      ...identidad,
      tono: {
        default: 'info',
        parseHTML: (el) => (TONOS.includes(el.getAttribute('data-tono')) ? el.getAttribute('data-tono') : 'info'),
        renderHTML: (a) => ({ 'data-tono': a.tono }),
      },
      titulo: {
        default: '',
        parseHTML: (el) => el.getAttribute('data-titulo') || '',
        renderHTML: (a) => (a.titulo ? { 'data-titulo': a.titulo } : {}),
      },
    };
  },

  parseHTML() {
    return [{ tag: 'aside[data-edvanta-recuadro]', priority: 80 }];
  },

  renderHTML({ HTMLAttributes }) {
    return ['aside', mergeAttributes({ 'data-edvanta-recuadro': '' }, HTMLAttributes), 0];
  },
});

/**
 * Bloque que Docs no edita (`experiencia`, un tipo nuevo o un texto con
 * HTML que el editor no sabría conservar). Viaja intacto.
 */
export const BloqueConservado = Node.create({
  name: 'bloqueConservado',
  group: GRUPO_DE_BLOQUES,
  atom: true,
  selectable: true,
  draggable: true,
  isolating: true,

  addAttributes() {
    return {
      ...identidad,
      bloque: {
        default: null,
        parseHTML: (el) => leerJson(el.getAttribute('data-bloque'), null),
        renderHTML: (a) => ({ 'data-bloque': JSON.stringify(a.bloque || null) }),
      },
    };
  },

  parseHTML() {
    return [{ tag: 'div[data-edvanta-conservado]', priority: 80 }];
  },

  renderHTML({ HTMLAttributes }) {
    return ['div', mergeAttributes({ 'data-edvanta-conservado': '' }, HTMLAttributes)];
  },
});

/** Documento: bloques de texto y bloques de la clase en el primer nivel. */
export const DocumentoDeClase = Node.create({
  name: 'doc',
  topNode: true,
  content: `(block | ${GRUPO_DE_BLOQUES})+`,
});

export const NODOS_DE_BLOQUE = [
  ImagenDeClase, GaleriaDeClase, VideoDeClase, AudioDeClase, PdfDeClase, PresentacionDeClase,
  ArchivosDeClase, InfografiaDeClase, EnlaceDeClase, HtmlDeClase, Insercion, Recuadro, BloqueConservado,
];
