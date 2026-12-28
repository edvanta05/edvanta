/**
 * Extensiones de TipTap del documento de una clase.
 *
 * `extensionesDeEsquema()` arma el esquema completo, sin interfaz: lo usan
 * la conversión bloques ↔ documento (también en las pruebas) y el editor,
 * que le agrega sus vistas, menús y atajos (EditorDeClase.jsx).
 *
 * Todo lo que el texto produce en HTML es lo del punto 3.2 del contrato:
 * si una extensión escribía algo más (clases, idiomas de código, nombres
 * internos), aquí se ajusta.
 */
import { getSchema, mergeAttributes } from '@tiptap/core';
import StarterKit from '@tiptap/starter-kit';
import Heading from '@tiptap/extension-heading';
import { TextStyle } from '@tiptap/extension-text-style';
import Highlight from '@tiptap/extension-highlight';
import Subscript from '@tiptap/extension-subscript';
import Superscript from '@tiptap/extension-superscript';
import TextAlign from '@tiptap/extension-text-align';
import { Table, TableCell, TableHeader, TableRow } from '@tiptap/extension-table';
import { TaskItem, TaskList } from '@tiptap/extension-list';
import { Details, DetailsContent, DetailsSummary } from '@tiptap/extension-details';
import { colorPermitido } from '../../../aula/ui/formatoPermitido';
import { FormatoDeTexto } from './formato';
import { IdentidadDeBloque } from './identidad';
import { DocumentoDeClase, NODOS_DE_BLOQUE } from './nodos';

/** Títulos 2, 3 y 4. Un h1 pegado o importado pasa a 2; h5 y h6 a 4. */
export const Titulo = Heading.extend({
  parseHTML() {
    return [1, 2, 3, 4, 5, 6].map((nivel) => ({ tag: `h${nivel}`, attrs: { level: Math.min(4, Math.max(2, nivel)) } }));
  },
}).configure({ levels: [2, 3, 4] });

// Color de fondo de una celda (punto 3.2: th/td con background-color).
const fondoDeCelda = {
  backgroundColor: {
    default: null,
    parseHTML: (el) => colorPermitido(el.style?.backgroundColor || ''),
    renderHTML: (a) => (a.backgroundColor ? { style: `background-color: ${a.backgroundColor}` } : {}),
  },
};

export const Celda = TableCell.extend({
  addAttributes() { return { ...this.parent?.(), ...fondoDeCelda }; },
});
export const CeldaDeEncabezado = TableHeader.extend({
  addAttributes() { return { ...this.parent?.(), ...fondoDeCelda }; },
});

// El contenido de un desplegable sale como div[data-type="details-content"]
// (nombre del contrato); se leen los dos nombres.
export const ContenidoDesplegable = DetailsContent.extend({
  parseHTML() {
    return [{ tag: 'div[data-type="details-content"]' }, { tag: 'div[data-type="detailsContent"]' }];
  },
  renderHTML({ HTMLAttributes }) {
    return ['div', mergeAttributes(HTMLAttributes, { 'data-type': 'details-content' }), 0];
  },
});

export const Desplegable = Details.configure({
  persist: true,
  HTMLAttributes: {},
  renderToggleButton: ({ element, isOpen }) => {
    element.setAttribute('aria-label', isOpen ? 'Contraer el desplegable' : 'Desplegar el contenido');
    element.setAttribute('title', isOpen ? 'Contraer' : 'Desplegar');
  },
});

/**
 * @param {object} [opciones]
 * @param {Record<string, Function>} [opciones.vistas] nombre de nodo → addNodeView (solo el editor)
 * @param {boolean} [opciones.redimensionar] columnas de tabla redimensionables (solo el editor)
 */
export function extensionesDeEsquema({ vistas = {}, redimensionar = false } = {}) {
  const conVista = (ext) => (vistas[ext.name] ? ext.extend({ addNodeView: vistas[ext.name] }) : ext);
  return [
    StarterKit.configure({
      document: false,
      heading: false,
      codeBlock: { defaultLanguage: null, languageClassPrefix: 'language-', HTMLAttributes: {} },
      link: {
        openOnClick: false,
        autolink: true,
        linkOnPaste: true,
        defaultProtocol: 'https',
        protocols: ['http', 'https', 'mailto', 'tel'],
        HTMLAttributes: { target: '_blank', rel: 'noopener noreferrer nofollow', class: null },
      },
      dropcursor: { color: '#0F7480', width: 3 },
      undoRedo: { depth: 300, newGroupDelay: 600 },
      trailingNode: { node: 'paragraph' },
    }),
    DocumentoDeClase,
    Titulo,
    TextStyle,
    FormatoDeTexto,
    Highlight.configure({ multicolor: true }),
    Subscript,
    Superscript,
    TextAlign.configure({
      types: ['heading', 'paragraph', 'listItem', 'tableCell', 'tableHeader'],
      alignments: ['left', 'center', 'right', 'justify'],
    }),
    Table.configure({ resizable: redimensionar, cellMinWidth: 60, lastColumnResizable: true, allowTableNodeSelection: true, HTMLAttributes: {} }),
    TableRow,
    CeldaDeEncabezado,
    Celda,
    TaskList,
    TaskItem.configure({ nested: true }),
    Desplegable,
    DetailsSummary,
    ContenidoDesplegable,
    IdentidadDeBloque,
    ...NODOS_DE_BLOQUE.map(conVista),
  ];
}

let esquemaBase = null;
/** Esquema de ProseMirror del documento de una clase (se arma una vez). */
export function esquemaDeClase() {
  if (!esquemaBase) esquemaBase = getSchema(extensionesDeEsquema());
  return esquemaBase;
}
